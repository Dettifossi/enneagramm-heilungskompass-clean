// Anmeldung per Code (ohne Passwort): E-Mail eingeben -> 8-stelliger Code per Mail -> Firebase-Anmeldung.
// Ohne Datenbank: Der Code wird aus E-Mail, Ablaufzeit und Zufallswert mit einem Geheimschlüssel berechnet (HMAC).
// Aufruf: POST /api/code-login  { action: "request", email }  ->  { ok, ticket }
//         POST /api/code-login  { action: "verify", email, ticket, code }  ->  { customToken }
// Nur Konten, die es schon gibt (vom Kauf-Webhook angelegt), bekommen Mail und Token. Die Antwort auf "request"
// ist immer gleich, damit niemand erfahren kann, wer Kunde ist.
// Geheimschlüssel: LOGIN_CODE_SECRET, ersatzweise ADMIN_SECRET (beide liegen schon bei Vercel).
import crypto from "node:crypto";

const TTL_MS = 10 * 60 * 1000;
const b64 = s => Buffer.from(s, "utf8").toString("base64url");
const unb64 = s => Buffer.from(s, "base64url").toString("utf8");
const norm = e => String(e || "").trim().toLowerCase();
const validMail = e => e.length < 200 && /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(e);

export function codeFor(secret, payload) {
  const h = crypto.createHmac("sha256", secret).update("code|" + payload).digest();
  return String(h.readUInt32BE(0) % 100000000).padStart(8, "0");
}
const same = (a, b) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && crypto.timingSafeEqual(x, y); };

async function resendMail(to, code, lang) {
  const en = lang === "en";
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Enneagramm-Heilungskompass <noreply@verlagshausrathmer.com>",
      to, subject: en ? "Your sign-in code for the Enneagram Healing Compass" : "Ihr Anmeldecode für den Enneagramm-Heilungskompass",
      html: `<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;padding:1.5rem;background:#faf8f4;">
<p>${en ? "Your code for the Enneagram Healing Compass (valid for 10 minutes):" : "Ihr Code für den Enneagramm-Heilungskompass (10 Minuten gültig):"}</p>
<p style="font-size:2rem;font-weight:700;letter-spacing:.2em;color:#8a6a1a">${code.slice(0, 4)} ${code.slice(4)}</p>
<p style="color:#666;font-size:.9rem">${en ? "If you did not request this code, you can delete this email." : "Wenn Sie den Code nicht angefordert haben, können Sie diese Mail löschen."}</p></div>`,
    }),
  });
  if (!r.ok) throw new Error("Resend " + r.status);
}

async function realAuth() {
  const { initializeApp, cert, getApps } = await import("firebase-admin/app");
  const { getAuth } = await import("firebase-admin/auth");
  if (!getApps().length) initializeApp({ credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
  return getAuth();
}

// deps austauschbar für Tests
export function makeHandler(deps = {}) {
  const getAuthFn = deps.getAuth || realAuth;
  const sendMail = deps.sendMail || resendMail;
  const now = deps.now || Date.now;
  const secretOf = () => deps.secret || process.env.LOGIN_CODE_SECRET || process.env.ADMIN_SECRET;
  const sent = new Set(), tries = new Map();   // nur je Serverinstanz, zusätzlicher Schutz

  return async function handler(req, res) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.setHeader("Cache-Control", "no-store");
    if (req.method === "OPTIONS") return res.status(200).end();
    if (req.method !== "POST") return res.status(405).send("Method Not Allowed");
    const secret = secretOf();
    if (!secret) return res.status(500).json({ error: "Nicht eingerichtet." });
    let b = {};
    try { b = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {}); } catch { return res.status(400).json({ error: "Ungültig." }); }
    const email = norm(b.email);
    if (!validMail(email)) return res.status(400).json({ error: "Bitte geben Sie eine gültige E-Mail-Adresse ein." });

    if (b.action === "request") {
      // Innerhalb derselben Minute gleicher Code und gleiches Ticket: Mehrfachklicks erzeugen keine Mail-Flut
      // und das Ticket passt immer zur zuletzt gesendeten Mail.
      const win = Math.floor(now() / 60000);
      const nonce = crypto.createHmac("sha256", secret).update("nonce|" + email + "|" + win).digest("hex").slice(0, 16);
      const payload = `${email}|${(win + 1) * 60000 + TTL_MS}|${nonce}`;
      const ticket = b64(payload);
      const key = email + "|" + win;
      if (sent.has(key)) return res.status(200).json({ ok: true, ticket });
      sent.add(key); if (sent.size > 2000) sent.clear();
      try {
        const auth = await getAuthFn();
        let exists = true;
        try { await auth.getUserByEmail(email); } catch (e) { if (e && e.code === "auth/user-not-found") exists = false; else throw e; }
        if (exists) await sendMail(email, codeFor(secret, payload), b.lang === "en" ? "en" : "de");
      } catch (e) {
        sent.delete(key);
        console.error("code-login request:", e && e.message);
        return res.status(502).json({ error: "Die Mail konnte nicht gesendet werden. Bitte versuchen Sie es später noch einmal." });
      }
      return res.status(200).json({ ok: true, ticket });
    }

    // Vom App-Regal aus: Das Regal hat die E-Mail schon per Code bestätigt und beweist das mit einer Signatur
    // (HMAC mit dem gemeinsamen Schlüssel REGAL_SECRET, 2 Minuten gültig). Antwort: Firebase-Token oder "kein Konto".
    if (b.action === "regal") {
      const rs = deps.regalSecret || process.env.REGAL_SECRET;
      const ts = Number(b.ts);
      if (!rs || !(Math.abs(now() - ts) < 120000)) return res.status(401).json({ error: "Nicht erlaubt." });
      const want = crypto.createHmac("sha256", rs).update(`regal|${email}|${ts}`).digest("hex");
      if (!same(String(b.sig || ""), want)) return res.status(401).json({ error: "Nicht erlaubt." });
      try {
        const auth = await getAuthFn();
        const user = await auth.getUserByEmail(email);
        if (b.probe) return res.status(200).json({ konto: true, edition: (user.customClaims && user.customClaims.edition) || null });
        return res.status(200).json({ konto: true, customToken: await auth.createCustomToken(user.uid, user.customClaims || {}) });
      } catch (e) {
        if (e && e.code === "auth/user-not-found") return res.status(200).json({ konto: false });
        console.error("code-login regal:", e && e.message);
        return res.status(502).json({ error: "Fehler." });
      }
    }

    if (b.action === "verify") {
      let payload;
      try { payload = unb64(String(b.ticket || "")); } catch { payload = ""; }
      const [pe, exp] = payload.split("|");
      const bad = () => res.status(400).json({ error: "Code ungültig oder abgelaufen." });
      if (pe !== email || !(Number(exp) > now())) return bad();
      const n = (tries.get(payload) || 0) + 1; tries.set(payload, n);
      if (n > 8) return res.status(429).json({ error: "Zu viele Versuche. Bitte fordern Sie einen neuen Code an." });
      const code = String(b.code || "").replace(/[\s-]/g, "");
      if (!/^\d{8}$/.test(code) || !same(code, codeFor(secret, payload))) return bad();
      try {
        const auth = await getAuthFn();
        const user = await auth.getUserByEmail(email);
        // gespeicherte Rechte (z. B. Porträt-Edition) mitgeben, damit die Stufe wie beim Passwort-Login stimmt
        const customToken = await auth.createCustomToken(user.uid, user.customClaims || {});
        return res.status(200).json({ customToken });
      } catch (e) { return bad(); }
    }
    return res.status(400).json({ error: "Ungültig." });
  };
}
export default makeHandler();
