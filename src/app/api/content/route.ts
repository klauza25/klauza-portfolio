import { NextResponse } from "next/server";
import { ADMIN_PASSWORD, readContent, writeContent, type SiteContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export async function GET() {
  const content = await readContent();
  return NextResponse.json(content, { headers: { "Cache-Control": "no-store" } });
}

export async function PUT(request: Request) {
  const password = request.headers.get("x-admin-password");
  if (password !== ADMIN_PASSWORD) {
    return NextResponse.json({ error: "Mot de passe administrateur incorrect." }, { status: 401 });
  }

  let payload: Partial<SiteContent>;
  try {
    payload = (await request.json()) as Partial<SiteContent>;
  } catch {
    return NextResponse.json({ error: "JSON invalide." }, { status: 400 });
  }

  const current = await readContent();
  const next: SiteContent = {
    projects: Array.isArray(payload.projects) ? payload.projects : current.projects,
    skillCategories: Array.isArray(payload.skillCategories) ? payload.skillCategories : current.skillCategories,
    experiences: Array.isArray(payload.experiences) ? payload.experiences : current.experiences,
  };

  if (next.projects.some((p) => !p.slug || !p.title)) {
    return NextResponse.json({ error: "Chaque projet doit avoir un slug et un titre." }, { status: 400 });
  }

  try {
    await writeContent(next);
  } catch (error) {
    return NextResponse.json(
      { error: `Impossible d'enregistrer le contenu : ${error instanceof Error ? error.message : "erreur inconnue"}` },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true, savedAt: new Date().toISOString() });
}
