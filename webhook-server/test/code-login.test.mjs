import assert from "node:assert/strict";
import { makeHandler } from "../api/code-login.js";
const users = { "kunde@example.com": { uid: "u1", customClaims: { edition: "portraits" } } };
const mails = []; let tokenArgs = null; let t = 1000000;
const auth = { getUserByEmail: async e => { if (!users[e]) { const x = new Error("x"); x.code = "auth/user-not-found"; throw x; } return users[e]; }, createCustomToken: async (uid, c) => { tokenArgs = [uid, c]; return "TOKEN"; } };
const h = makeHandler({ getAuth: async () => auth, sendMail: async (to, code) => mails.push([to, code]), now: () => t, secret: "geheim" });
const call = body => new Promise(r => { const res = { h: {}, setHeader() {}, status(s) { this.s = s; return this; }, json(o) { r([this.s, o]); }, send(o) { r([this.s, o]); }, end() { r([this.s]); } }; h({ method: "POST", body }, res); });
let [s, o] = await call({ action: "request", email: "Kunde@Example.com" });
assert.equal(s, 200); assert.ok(o.ticket); assert.equal(mails.length, 1); assert.match(mails[0][1], /^\d{8}$/);
const code = mails[0][1], ticket = o.ticket;
[s, o] = await call({ action: "request", email: "fremd@example.com" });
assert.equal(s, 200); assert.ok(o.ticket); assert.equal(mails.length, 1, "kein Konto: keine Mail");
[s] = await call({ action: "verify", email: "kunde@example.com", ticket, code: "00000000" }); assert.equal(s, 400);
[s] = await call({ action: "verify", email: "fremd@example.com", ticket, code }); assert.equal(s, 400, "Ticket gehört zu anderer Adresse");
[s, o] = await call({ action: "verify", email: "kunde@example.com", ticket, code: code.slice(0, 4) + " " + code.slice(4) });
assert.equal(s, 200); assert.equal(o.customToken, "TOKEN"); assert.deepEqual(tokenArgs, ["u1", { edition: "portraits" }]);
t += 11 * 60 * 1000;
[s] = await call({ action: "verify", email: "kunde@example.com", ticket, code }); assert.equal(s, 400, "abgelaufen");
t += 1000;
for (let i = 0; i < 10; i++) { t = 1000000; [s] = await call({ action: "verify", email: "kunde@example.com", ticket, code: "11111111" }); }
assert.equal(s, 429, "zu viele Versuche");
[s] = await call({ action: "request", email: "kaputt" }); assert.equal(s, 400);
console.log("alle Tests ok");
// Zweimal fordern in derselben Minute: gleiches Ticket, nur eine Mail, Code passt
t = 5000000; mails.length = 0;
let a = await call({ action: "request", email: "kunde@example.com" }), c2 = await call({ action: "request", email: "kunde@example.com" });
assert.equal(a[1].ticket, c2[1].ticket); assert.equal(mails.length, 1);
[s] = await call({ action: "verify", email: "kunde@example.com", ticket: c2[1].ticket, code: mails[0][1] }); assert.equal(s, 200);
console.log("Mehrfachklick ok");

// Regal-Weg
import crypto from "node:crypto";
const h2 = makeHandler({ getAuth: async () => auth, sendMail: async () => {}, now: () => t, secret: "geheim", regalSecret: "regal-geheim" });
const call2 = body => new Promise(r => { const res = { setHeader() {}, status(s) { this.s = s; return this; }, json(o) { r([this.s, o]); }, send(o) { r([this.s, o]); }, end() { r([this.s]); } }; h2({ method: "POST", body }, res); });
const sig = (e, ts, k = "regal-geheim") => crypto.createHmac("sha256", k).update(`regal|${e}|${ts}`).digest("hex");
t = 9000000;
[s, o] = await call2({ action: "regal", email: "kunde@example.com", ts: t, sig: sig("kunde@example.com", t) });
assert.equal(s, 200); assert.equal(o.customToken, "TOKEN");
[s] = await call2({ action: "regal", email: "kunde@example.com", ts: t, sig: sig("kunde@example.com", t, "falsch") }); assert.equal(s, 401);
[s] = await call2({ action: "regal", email: "kunde@example.com", ts: t - 200000, sig: sig("kunde@example.com", t - 200000) }); assert.equal(s, 401, "zu alt");
[s] = await call2({ action: "regal", email: "kunde@example.com", ts: t, sig: sig("andere@example.com", t) }); assert.equal(s, 401);
[s, o] = await call2({ action: "regal", email: "fremd@example.com", ts: t, sig: sig("fremd@example.com", t) }); assert.equal(o.konto, false);
console.log("Regal-Weg ok");
