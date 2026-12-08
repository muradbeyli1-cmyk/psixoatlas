import { desc } from "drizzle-orm";
import { db } from "@/db";
import { cases } from "@/db/schema";
import { disorderMap } from "@/lib/disorders";
import { symptomMap } from "@/lib/symptoms";

export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await db.select().from(cases).orderBy(desc(cases.createdAt)).limit(200);
  return Response.json({ cases: rows });
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Yanlış sorğu" }, { status: 400 });
  }

  const code = String(body.code ?? "").trim().slice(0, 60);
  if (!code) return Response.json({ error: "Klient kodu tələb olunur" }, { status: 400 });

  const symptoms = Array.isArray(body.symptoms)
    ? (body.symptoms as unknown[]).filter((s): s is string => typeof s === "string" && !!symptomMap[s])
    : [];

  const candidates = Array.isArray(body.candidates)
    ? (body.candidates as { slug?: string; score?: number }[])
        .filter((c) => c && typeof c.slug === "string" && disorderMap[c.slug])
        .slice(0, 5)
        .map((c) => ({ slug: c.slug as string, name: disorderMap[c.slug as string].name, score: Number(c.score) || 0 }))
    : [];

  const chosen = typeof body.chosenDiagnosis === "string" && disorderMap[body.chosenDiagnosis] ? body.chosenDiagnosis : null;
  const age = Number.isFinite(Number(body.age)) && Number(body.age) > 0 && Number(body.age) < 120 ? Math.round(Number(body.age)) : null;
  const durationDays = Number.isFinite(Number(body.durationDays)) && body.durationDays !== null ? Math.round(Number(body.durationDays)) : null;

  const [row] = await db
    .insert(cases)
    .values({
      code,
      age,
      gender: typeof body.gender === "string" ? body.gender.slice(0, 20) : null,
      complaints: String(body.complaints ?? "").slice(0, 4000),
      symptoms,
      durationDays,
      candidates,
      chosenDiagnosis: chosen,
      notes: String(body.notes ?? "").slice(0, 4000),
    })
    .returning();

  return Response.json({ case: row }, { status: 201 });
}
