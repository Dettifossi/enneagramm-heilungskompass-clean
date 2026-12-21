// Prüft einen StoreKit-2-Kaufbeleg (signedTransaction, JWS) ohne Zusatzpakete:
// Zertifikatskette x5c = [Blatt, Zwischen-CA, Apple Root CA - G3] wird bis zur fest
// hinterlegten Apple-Wurzel geprüft (SHA-256-Fingerabdruck), danach die JWS-Signatur.
// Gibt die Nutzdaten (Transaktion) zurück oder wirft einen Fehler.

// Apple Root CA - G3, https://www.apple.com/certificateauthority/AppleRootCA-G3.cer
const APPLE_ROOT_G3_SHA256 = "63343abfb89a6a03ebb57e9b3f5fa7be7c4f5c756f3017b3a8c488c3653e9179";
// Markierungen nach Apples Vorgaben: Blatt 1.2.840.113635.100.6.11.1, Zwischen-CA 1.2.840.113635.100.6.2.1
const OID_LEAF = [0x06, 0x0a, 0x2a, 0x86, 0x48, 0x86, 0xf7, 0x63, 0x64, 0x06, 0x0b, 0x01];
const OID_INTERMEDIATE = [0x06, 0x0a, 0x2a, 0x86, 0x48, 0x86, 0xf7, 0x63, 0x64, 0x06, 0x02, 0x01];

function b64ToBytes(s) {
  const t = s.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(t + "===".slice((t.length + 3) % 4));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function hex(buf) { return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join(""); }
function contains(hay, needle) {
  outer: for (let i = 0; i + needle.length <= hay.length; i++) {
    for (let j = 0; j < needle.length; j++) if (hay[i + j] !== needle[j]) continue outer;
    return true;
  }
  return false;
}

// Minimaler DER-Leser
function tlv(b, off) {
  const tag = b[off];
  let len = b[off + 1], p = off + 2;
  if (len & 0x80) {
    const n = len & 0x7f; len = 0;
    for (let i = 0; i < n; i++) len = (len << 8) | b[p + i];
    p += n;
  }
  return { tag, start: off, body: p, end: p + len };
}
function children(b, node) {
  const out = []; let p = node.body;
  while (p < node.end) { const c = tlv(b, p); out.push(c); p = c.end; }
  return out;
}

function parseCert(der) {
  const top = tlv(der, 0);
  const [tbs, alg, sig] = children(der, top);
  const tbsKids = children(der, tbs);
  const i = tbsKids[0].tag === 0xa0 ? 1 : 0; // Version vorhanden
  const spki = tbsKids[i + 5];
  const validity = children(der, tbsKids[i + 3]);
  const algOid = der.slice(children(der, alg)[0].body, children(der, alg)[0].end);
  // Kurve aus dem SPKI (1.2.840.10045.3.1.7 = P-256, 1.3.132.0.34 = P-384)
  const spkiBytes = der.slice(spki.start, spki.end);
  const curve = contains(spkiBytes, [0x2b, 0x81, 0x04, 0x00, 0x22]) ? "P-384" : "P-256";
  // ecdsa-with-SHA256 = ...04 03 02, ecdsa-with-SHA384 = ...04 03 03
  const hash = algOid[algOid.length - 1] === 0x03 ? "SHA-384" : "SHA-256";
  return {
    tbs: der.slice(tbs.start, tbs.end),
    spki: spkiBytes,
    curve,
    hash,
    sigDer: der.slice(sig.body + 1, sig.end), // BIT STRING ohne "unused bits"-Byte
    notBefore: validity[0], notAfter: validity[1],
  };
}

// ECDSA-Signatur DER -> r||s (WebCrypto erwartet die Rohform)
function derSigToRaw(der, size) {
  const seq = tlv(der, 0);
  const [r, s] = children(der, seq);
  const fix = (n) => {
    let v = der.slice(n.body, n.end);
    while (v.length > size && v[0] === 0) v = v.slice(1);
    const o = new Uint8Array(size); o.set(v, size - v.length); return o;
  };
  const out = new Uint8Array(size * 2); out.set(fix(r), 0); out.set(fix(s), size); return out;
}

async function importKey(cert) {
  return crypto.subtle.importKey("spki", cert.spki, { name: "ECDSA", namedCurve: cert.curve }, false, ["verify"]);
}
async function signedBy(child, parent) {
  const key = await importKey(parent);
  const size = parent.curve === "P-384" ? 48 : 32;
  return crypto.subtle.verify({ name: "ECDSA", hash: child.hash }, key, derSigToRaw(child.sigDer, size), child.tbs);
}

// rootSha256 nur für Tests mit eigener Testkette; im Server immer der Apple-Wert.
export async function verifyAppleJws(jws, rootSha256 = APPLE_ROOT_G3_SHA256) {
  if (typeof jws !== "string" || jws.length > 20000) throw new Error("Beleg fehlt");
  const parts = jws.split(".");
  if (parts.length !== 3) throw new Error("Beleg ungültig");
  const header = JSON.parse(new TextDecoder().decode(b64ToBytes(parts[0])));
  if (header.alg !== "ES256" || !Array.isArray(header.x5c) || header.x5c.length !== 3) throw new Error("Beleg ungültig");
  const ders = header.x5c.map(b64ToBytes);

  const rootFp = hex(await crypto.subtle.digest("SHA-256", ders[2]));
  if (rootFp !== rootSha256) throw new Error("Fremde Wurzel");
  const [leaf, inter, root] = ders.map(parseCert);
  if (!contains(leaf.tbs, OID_LEAF) || !contains(inter.tbs, OID_INTERMEDIATE)) throw new Error("Kette ohne Apple-Kennzeichen");
  if (!(await signedBy(inter, root)) || !(await signedBy(leaf, inter))) throw new Error("Kette nicht gültig");

  const key = await importKey(leaf);
  const ok = await crypto.subtle.verify(
    { name: "ECDSA", hash: "SHA-256" }, key, b64ToBytes(parts[2]),
    new TextEncoder().encode(parts[0] + "." + parts[1])
  );
  if (!ok) throw new Error("Signatur ungültig");
  return JSON.parse(new TextDecoder().decode(b64ToBytes(parts[1])));
}
