import type { Metadata } from "next";
import Link from "next/link";
import { desc } from "drizzle-orm";
import { db } from "@/db";
import { cases, type CaseRow } from "@/db/schema";
import { DeleteCase } from "@/components/DeleteCase";
import { PageHeader } from "@/components/PageHeader";
import { disorderMap } from "@/lib/disorders";
import { symptomMap } from "@/lib/symptoms";
import { humanDays } from "@/lib/diagnose";

export const metadata: Metadata = { title: "Klinik qeydlər — Psixoatlas" };
export const dynamic = "force-dynamic";

async function load(): Promise<CaseRow[]> {
  try {
    return await db.select().from(cases).orderBy(desc(cases.createdAt)).limit(100);
  } catch {
    return [];
  }
}

export default async function QeydlerPage() {
  const rows = await load();

  return (
    <>
      <PageHeader eyebrow="Klinik qeydlər" title={<>Analiz etdiyiniz <em className="text-teal">hallar</em></>}>
        Diaqnostik köməkçidə saxlanılan qeydlər. Məxfilik üçün real ad əvəzinə kod və ya inisiallardan istifadə edin.
      </PageHeader>
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        {rows.length === 0 ? (
          <div className="card mx-auto max-w-xl p-12 text-center">
            <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-sand font-display text-3xl text-gold">∅</div>
            <h2 className="font-display text-2xl">Hələ qeyd yoxdur</h2>
            <p className="mt-2 text-ink-soft">İlk analizinizi aparın və nəticəni klinik qeydə əlavə edin.</p>
            <Link href="/diagnostika" className="btn btn-primary mt-6">Diaqnostik köməkçiyə keç</Link>
          </div>
        ) : (
          <div className="grid gap-5 lg:grid-cols-2">
            {rows.map((c) => {
              const chosen = c.chosenDiagnosis ? disorderMap[c.chosenDiagnosis] : null;
              return (
                <article key={c.id} className="card p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-mute">
                        #{c.id} · {new Date(c.createdAt).toLocaleDateString("az-AZ", { day: "numeric", month: "long", year: "numeric" })}
                      </p>
                      <h2 className="font-display mt-1 text-2xl">{c.code}</h2>
                      <p className="text-sm text-mute">
                        {[c.age ? `${c.age} yaş` : null, c.gender, c.durationDays ? `müddət: ${humanDays(c.durationDays)}` : null].filter(Boolean).join(" · ") || "—"}
                      </p>
                    </div>
                    <DeleteCase id={c.id} />
                  </div>

                  {chosen ? (
                    <Link href={`/diaqnozlar/${chosen.slug}`} className="mt-4 block rounded-xl bg-teal-soft p-4 transition hover:bg-teal-soft/70">
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-teal">Seçilmiş diaqnoz</p>
                      <p className="font-display text-lg">{chosen.name}</p>
                      <p className="text-xs text-ink-soft">{chosen.therapy.name} · {chosen.therapy.sessions} seans</p>
                    </Link>
                  ) : (
                    <p className="mt-4 rounded-xl bg-gold-soft px-4 py-3 text-sm text-gold">İş hipotezi mərhələsi — yekun diaqnoz seçilməyib.</p>
                  )}

                  {c.complaints && <p className="mt-4 text-sm italic leading-relaxed text-ink-soft">“{c.complaints}”</p>}

                  {c.candidates.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {c.candidates.slice(0, 3).map((x) => (
                        <div key={x.slug} className="flex items-center gap-3 text-xs">
                          <span className="w-40 shrink-0 truncate text-ink-soft sm:w-56">{x.name}</span>
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-sand"><div className="h-full rounded-full bg-teal" style={{ width: `${x.score}%` }} /></div>
                          <span className="w-8 text-right font-semibold">{x.score}%</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {c.symptoms.slice(0, 8).map((s) => (
                      <span key={s} className="rounded-full border border-line px-2.5 py-1 text-[11px] text-ink-soft">{(symptomMap[s]?.label ?? s).split(/[,(:]/)[0]}</span>
                    ))}
                    {c.symptoms.length > 8 && <span className="px-1 py-1 text-[11px] text-mute">+{c.symptoms.length - 8}</span>}
                  </div>

                  {c.notes && <p className="mt-4 border-t border-line pt-4 text-sm leading-relaxed text-ink-soft">{c.notes}</p>}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
