import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { therapies } from "@/lib/therapies";

export const metadata: Metadata = { title: "Terapiya üsulları — Psixoatlas" };

export default function TerapiyalarPage() {
  return (
    <>
      <PageHeader eyebrow="Terapiya kitabxanası" title={<>Sübuta əsaslanan <em className="text-teal">{therapies.length} psixoterapiya</em> modeli</>}>
        Hər metodun mənşəyi, təsir mexanizmi, təxmini seans sayı, əsas texnikaları və hansı diaqnozlarda tövsiyə olunduğu.
      </PageHeader>
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {therapies.map((t, i) => (
            <article key={t.id} className="card hover-lift relative flex flex-col overflow-hidden p-7">
              <span className="font-display pointer-events-none absolute -right-2 -top-6 text-[8rem] leading-none text-sand">{String(i + 1).padStart(2, "0")}</span>
              <div className="relative">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-ivory">{t.abbr}</span>
                  <span className={`rounded-full px-3 py-1 text-[11px] font-semibold ${t.evidence === "A" ? "bg-teal-soft text-teal" : "bg-gold-soft text-gold"}`}>Sübut {t.evidence}</span>
                </div>
                <h2 className="font-display mt-4 text-2xl leading-tight">{t.name}</h2>
                <p className="text-sm italic text-mute">{t.nameEn} · {t.founder}, {t.year}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">{t.summary}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft"><span className="font-semibold text-ink">Mexanizm: </span>{t.mechanism}</p>

                <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-xl bg-ivory p-3"><p className="text-[10px] uppercase tracking-widest text-mute">Seans</p><p className="font-display text-lg">{t.sessions}</p></div>
                  <div className="rounded-xl bg-ivory p-3"><p className="text-[10px] uppercase tracking-widest text-mute">Format</p><p className="text-xs leading-snug">{t.format}</p></div>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {t.techniques.map((x) => <span key={x} className="rounded-full border border-line bg-white px-3 py-1 text-xs">{x}</span>)}
                </div>

                <div className="mt-5 border-t border-line pt-4">
                  <p className="text-[10px] uppercase tracking-widest text-mute">Göstərişlər</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {t.indications.map((s, idx) => (
                      <Link key={s} href={`/diaqnozlar/${s}#terapiya`} className="text-sm font-medium text-teal underline-offset-4 hover:underline">
                        {t.indicationLabels[idx]} →
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
