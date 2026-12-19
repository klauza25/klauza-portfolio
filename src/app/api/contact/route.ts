import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string;
};

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  // Honeypot : les bots remplissent souvent ce champ caché.
  if (payload.website) {
    return NextResponse.json({ ok: true });
  }

  const name = payload.name?.trim();
  const email = payload.email?.trim();
  const subject = payload.subject?.trim();
  const message = payload.message?.trim();

  if (!name || !email || !subject || !message) {
    return NextResponse.json({ error: "Veuillez remplir tous les champs obligatoires." }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Adresse email invalide." }, { status: 400 });
  }

  // Point d'intégration : brancher ici Resend, SendGrid, Formspree, Netlify Forms, etc.
  // Exemple : await resend.emails.send({ from, to: "klauzabusiness@gmail.com", subject, text });
  console.info("[contact] Nouveau message reçu", { name, email, subject });

  return NextResponse.json({
    ok: true,
    message: "Message reçu avec succès.",
  });
}
