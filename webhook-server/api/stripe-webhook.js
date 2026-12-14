// Stripe → Firebase: Automatisch Nutzer anlegen + Passwort generieren + E-Mail senden

import Stripe from "stripe";
import { initializeApp, cert, getApps } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

export const config = { api: { bodyParser: false } };

// Nur diese Price-IDs berechtigen zu einem Kompass-App-Zugang.
// Bücher, Meta-Intelligenz & alle anderen Produkte lösen bewusst KEINEN Zugang aus.
const KOMPASS_PRICE_IDS = new Set([
  "price_1TuSAqHPQz587pegzlNXBxIF", // App DE
  "price_1Ty9u1HPQz587pegOiWLEECk", // App EN
  "price_1TrkeLHPQz587pegIhPuS95m", // Akademie-Sonderpreis 49,00 €
  "price_1Tu9hvHPQz587pegYTeLUuJs", // 0,00 €-Zugang
  "price_1UmB7FHPQz587pegQOintIZS", // Enneagramm-Paket 249 € (Verlags-Pakete, Dez 2026)
  "price_1UmBtUHPQz587pegkxp8wGuC", // Alles-Paket 379 €
  "price_1UmB7fHPQz587pegVPdUYHbR", // Alles-Paket 359 € (alter Preis, inaktiv)
]);

async function getRawBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", chunk => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

if (!getApps().length) {
  const sa = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
  initializeApp({ credential: cert(sa) });
}

function generatePassword() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  let p1 = "", p2 = "";
  for (let i = 0; i < 4; i++) p1 += chars[Math.floor(Math.random() * chars.length)];
  for (let i = 0; i < 4; i++) p2 += chars[Math.floor(Math.random() * chars.length)];
  return `Kompass-${p1}-${p2}`;
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).send("Method Not Allowed");

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const sig = req.headers["stripe-signature"];
  const rawBody = await getRawBody(req);

  let event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error("Webhook signature error:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type !== "checkout.session.completed") {
    return res.status(200).json({ received: true });
  }

  const session = event.data.object;
  const email = session.customer_details?.email;
  const name = session.customer_details?.name || "";
  const isEnglish = session.currency === "usd";
  if (!email) return res.status(200).json({ received: true, note: "no email" });

  const lineItems = await stripe.checkout.sessions.listLineItems(session.id);
  const isKompassPurchase = lineItems.data.some(
    item => item.price && KOMPASS_PRICE_IDS.has(item.price.id)
  );
  if (!isKompassPurchase) {
    console.log(`ℹ️ Kein Kompass-Produkt (Session ${session.id}) – kein Zugang erstellt.`);
    return res.status(200).json({ received: true, note: "not a kompass product" });
  }

  const auth = getAuth();
  const password = generatePassword();

  try {
    try {
      const existing = await auth.getUserByEmail(email);
      await auth.updateUser(existing.uid, { password });
    } catch {
      await auth.createUser({ email, password, displayName: name, emailVerified: true });
    }

    await sendWelcomeMail(email, name, password, isEnglish);

    console.log(`✅ Zugang erstellt für: ${email}`);
    return res.status(200).json({ success: true, email });
  } catch (err) {
    console.error("Firebase error:", err);
    return res.status(500).json({ error: err.message });
  }
}

async function sendWelcomeMail(email, name, password, isEnglish) {
  const appUrl = isEnglish
    ? "https://kompass.verlagshausrathmer.com/en/"
    : "https://kompass.verlagshausrathmer.com/";

  const html = isEnglish ? renderEnglishMail(email, name, password, appUrl) : renderGermanMail(email, name, password, appUrl);
  const subject = isEnglish
    ? "Your Enneagram Healing Compass access – login details & instructions"
    : "Ihr Zugang zum Enneagramm-Heilungskompass – Zugangsdaten & Anleitung";

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Enneagramm-Heilungskompass <noreply@verlagshausrathmer.com>",
      to: email,
      subject,
      html,
    }),
  });
  if (!response.ok) {
    throw new Error(`Email error: ${await response.text()}`);
  }
}

function renderGermanMail(email, name, password, appUrl) {
  const anrede = name ? `Hallo ${name.split(" ")[0]},` : "Hallo,";
  return `
<div style="font-family:Georgia,serif;max-width:580px;margin:0 auto;padding:2rem 1.5rem;background:#faf8f4;">

  <h1 style="color:#8a6a1a;font-size:1.4rem;margin:0 0 1rem;">
    Herzlich willkommen im Enneagramm-Heilungskompass!
  </h1>

  <p style="color:#333;line-height:1.7;margin-bottom:1.5rem;">
    ${anrede}<br><br>
    vielen Dank für Ihren Kauf. Hier sind Ihre persönlichen Zugangsdaten:
  </p>

  <!-- Zugangsdaten -->
  <div style="background:#fff;border:2px solid #c9a84c;border-radius:10px;padding:1.2rem 1.5rem;margin-bottom:1.5rem;">
    <p style="margin:0 0 0.5rem;color:#555;font-size:.9rem;">Ihre Zugangsdaten:</p>
    <p style="margin:0 0 0.4rem;font-size:1rem;color:#333;"><strong>E-Mail:</strong> ${email}</p>
    <p style="margin:0;font-size:1.15rem;color:#8a6a1a;"><strong>Passwort:</strong> ${password}</p>
  </div>

  <!-- App öffnen -->
  <a href="${appUrl}"
     style="display:inline-block;background:#8a6a1a;color:#fff;padding:.85rem 2rem;border-radius:8px;text-decoration:none;font-size:1rem;font-weight:bold;margin-bottom:2rem;">
    Jetzt zur App →
  </a>

  <!-- Login-Anleitung -->
  <h2 style="color:#8a6a1a;font-size:1.05rem;margin:1.5rem 0 .5rem;">So melden Sie sich an:</h2>
  <ol style="color:#444;line-height:1.8;padding-left:1.3rem;margin:0 0 2rem;">
    <li>App öffnen (Link oben)</li>
    <li>Auf <strong>„Freischalten"</strong> tippen</li>
    <li>Tab <strong>„E-Mail-Login"</strong> wählen</li>
    <li>Ihre E-Mail-Adresse und das Passwort oben eingeben</li>
    <li>Auf <strong>„Anmelden"</strong> tippen — fertig!</li>
  </ol>

  <!-- Homescreen iPhone -->
  <div style="background:#fff;border:1px solid #e0d8c8;border-radius:10px;padding:1.2rem 1.5rem;margin-bottom:1rem;">
    <h2 style="color:#8a6a1a;font-size:1rem;margin:0 0 .6rem;">
      📱 App auf dem iPhone-Startbildschirm speichern
    </h2>
    <ol style="color:#444;line-height:1.9;padding-left:1.3rem;margin:0;font-size:.95rem;">
      <li>App in <strong>Safari</strong> öffnen (nicht Chrome!)</li>
      <li>Unten auf das <strong>Teilen-Symbol</strong> tippen (Quadrat mit Pfeil nach oben)</li>
      <li><strong>„Zum Home-Bildschirm"</strong> antippen</li>
      <li>Auf <strong>„Hinzufügen"</strong> tippen</li>
    </ol>
    <p style="color:#888;font-size:.85rem;margin:.8rem 0 0;">
      Die App erscheint dann wie eine normale App auf Ihrem Startbildschirm.
    </p>
  </div>

  <!-- Homescreen Android -->
  <div style="background:#fff;border:1px solid #e0d8c8;border-radius:10px;padding:1.2rem 1.5rem;margin-bottom:2rem;">
    <h2 style="color:#8a6a1a;font-size:1rem;margin:0 0 .6rem;">
      🤖 App auf Android speichern
    </h2>
    <ol style="color:#444;line-height:1.9;padding-left:1.3rem;margin:0;font-size:.95rem;">
      <li>App in <strong>Chrome</strong> öffnen</li>
      <li>Oben rechts auf die <strong>drei Punkte</strong> (⋮) tippen</li>
      <li><strong>„Zum Startbildschirm hinzufügen"</strong> antippen</li>
      <li>Auf <strong>„Hinzufügen"</strong> tippen</li>
    </ol>
    <p style="color:#888;font-size:.85rem;margin:.8rem 0 0;">
      Die App öffnet sich dann direkt vom Startbildschirm ohne Browser-Leiste.
    </p>
  </div>

  <p style="color:#555;font-size:.92rem;line-height:1.6;background:#faf6ec;border:1px solid #e0d8c8;border-radius:8px;padding:.8rem 1rem;margin:0 0 1.2rem;">
    Als Dankeschön: <strong>10 % Rabatt</strong> auf <em>Rathmer’s Repertorium</em>, die Repertorisations-Software für Homöopathen, mit dem Code <strong>REPERT10</strong> (an der Kasse eingeben, gültig bis 31. Dezember 2027).
    <a href="https://www.verlagshausrathmer.com/repertorium.html" style="color:#8a6a1a;">Mehr erfahren</a>
  </p>

  <p style="color:#888;font-size:.85rem;line-height:1.6;border-top:1px solid #e0d8c8;padding-top:1rem;margin:0;">
    Bei Fragen oder Problemen schreiben Sie uns gerne:<br>
    <a href="mailto:detlefrathmer@t-online.de" style="color:#8a6a1a;">detlefrathmer@t-online.de</a>
  </p>

</div>
`;
}

function renderEnglishMail(email, name, password, appUrl) {
  const greeting = name ? `Hi ${name.split(" ")[0]},` : "Hi,";
  return `
<div style="font-family:Georgia,serif;max-width:580px;margin:0 auto;padding:2rem 1.5rem;background:#faf8f4;">

  <h1 style="color:#8a6a1a;font-size:1.4rem;margin:0 0 1rem;">
    Welcome to the Enneagram Healing Compass!
  </h1>

  <p style="color:#333;line-height:1.7;margin-bottom:1.5rem;">
    ${greeting}<br><br>
    thank you for your purchase. Here are your personal login details:
  </p>

  <!-- Login details -->
  <div style="background:#fff;border:2px solid #c9a84c;border-radius:10px;padding:1.2rem 1.5rem;margin-bottom:1.5rem;">
    <p style="margin:0 0 0.5rem;color:#555;font-size:.9rem;">Your login details:</p>
    <p style="margin:0 0 0.4rem;font-size:1rem;color:#333;"><strong>Email:</strong> ${email}</p>
    <p style="margin:0;font-size:1.15rem;color:#8a6a1a;"><strong>Password:</strong> ${password}</p>
  </div>

  <!-- Open app -->
  <a href="${appUrl}"
     style="display:inline-block;background:#8a6a1a;color:#fff;padding:.85rem 2rem;border-radius:8px;text-decoration:none;font-size:1rem;font-weight:bold;margin-bottom:2rem;">
    Open the app →
  </a>

  <!-- Login instructions -->
  <h2 style="color:#8a6a1a;font-size:1.05rem;margin:1.5rem 0 .5rem;">How to sign in:</h2>
  <ol style="color:#444;line-height:1.8;padding-left:1.3rem;margin:0 0 2rem;">
    <li>Open the app (link above)</li>
    <li>Tap <strong>"Unlock access"</strong></li>
    <li>Choose the <strong>"Email sign-in"</strong> tab</li>
    <li>Enter your email address and the password above</li>
    <li>Tap <strong>"Sign in"</strong> — done!</li>
  </ol>

  <!-- Homescreen iPhone -->
  <div style="background:#fff;border:1px solid #e0d8c8;border-radius:10px;padding:1.2rem 1.5rem;margin-bottom:1rem;">
    <h2 style="color:#8a6a1a;font-size:1rem;margin:0 0 .6rem;">
      📱 Save the app to your iPhone home screen
    </h2>
    <ol style="color:#444;line-height:1.9;padding-left:1.3rem;margin:0;font-size:.95rem;">
      <li>Open the app in <strong>Safari</strong> (not Chrome!)</li>
      <li>Tap the <strong>Share icon</strong> at the bottom (square with an arrow pointing up)</li>
      <li>Tap <strong>"Add to Home Screen"</strong></li>
      <li>Tap <strong>"Add"</strong></li>
    </ol>
    <p style="color:#888;font-size:.85rem;margin:.8rem 0 0;">
      The app will then appear like a normal app on your home screen.
    </p>
  </div>

  <!-- Homescreen Android -->
  <div style="background:#fff;border:1px solid #e0d8c8;border-radius:10px;padding:1.2rem 1.5rem;margin-bottom:2rem;">
    <h2 style="color:#8a6a1a;font-size:1rem;margin:0 0 .6rem;">
      🤖 Save the app on Android
    </h2>
    <ol style="color:#444;line-height:1.9;padding-left:1.3rem;margin:0;font-size:.95rem;">
      <li>Open the app in <strong>Chrome</strong></li>
      <li>Tap the <strong>three dots</strong> (⋮) in the top right</li>
      <li>Tap <strong>"Add to Home screen"</strong></li>
      <li>Tap <strong>"Add"</strong></li>
    </ol>
    <p style="color:#888;font-size:.85rem;margin:.8rem 0 0;">
      The app will then open directly from your home screen, without a browser bar.
    </p>
  </div>

  <p style="color:#555;font-size:.92rem;line-height:1.6;background:#faf6ec;border:1px solid #e0d8c8;border-radius:8px;padding:.8rem 1rem;margin:0 0 1.2rem;">
    As a thank-you: <strong>10% off</strong> <em>Rathmer’s Repertory</em>, the repertorization software for homeopaths, with the code <strong>REPERT10</strong> (enter it at checkout, valid until 31 December 2027).
    <a href="https://www.verlagshausrathmer.com/repertory.html" style="color:#8a6a1a;">Learn more</a>
  </p>

  <p style="color:#888;font-size:.85rem;line-height:1.6;border-top:1px solid #e0d8c8;padding-top:1rem;margin:0;">
    Questions or issues? Just email us:<br>
    <a href="mailto:detlefrathmer@t-online.de" style="color:#8a6a1a;">detlefrathmer@t-online.de</a>
  </p>

</div>
`;
}
