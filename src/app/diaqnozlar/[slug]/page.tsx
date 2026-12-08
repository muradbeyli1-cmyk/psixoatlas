import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PrintButton } from "@/components/PrintButton";
import { categoryTone, disorderMap, disorders } from "@/lib/disorders";
import { medMap } from "@/lib/medications";

export function generateStaticParams() {
  return disorders.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = disorderMap[slug];
  return { title: d ? `${d.name} — Psixoatlas` : "Diaqnoz" };
}

const phaseTones = ["bg-teal", "bg-gold", "bg-plum", "bg-clay", "bg-sage"];

const lineTone: Record<string, string> = {
  "I sıra": "bg-teal text-white",
  "II sıra": "bg-gold text-white",
  Augmentasiya: "bg-plum text-white",
  "Situasiya / qısa müddət": "bg-sage text-ink",
  Ehtiyatla: "bg-clay text-white",
};

function SectionTitle({ id, no, title, sub }: { id: string; no: string; title: string; sub?: string }) {
  return (
    <div id={id} className="scroll-mt-28">
      <p className="eyebrow">{no}</p>
      <h2 className="font-display mt-2 text-3xl sm:text-4xl">{title}</h2>
      {sub && <p className="mt-2 max-w-2xl text-ink-soft">{sub}</p>}
    </div>
  );
}

export default async function DisorderPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = disorderMap[slug];
  if (!d) notFound();
  const t = d.therapy;
  const totalN = t.phases.reduce((a, p) => a + Math.max(p.n, 1), 0);

  const toc = [
    ["meyarlar", "Meyarlar"],
    ["derman", "Farmakoterapiya"],
    ["terapiya", "Terapiya planı"],
    ["texnikalar", "Texnikalar"],
    ["risk", "Risk və proqnoz"],
  ];

  return (
    <>
      {/* Hero */}
      <section className="grain relative overflow-hidden bg-deep text-ivory">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-teal/30 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-gold/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-16">
          <Link href="/diaqnozlar" className="text-sm text-ivory/60 transition hover:text-white">← Bütün diaqnozlar</Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className={`rounded-full px-3 py-1 text-[11px] font-semibold ${categoryTone[d.category]}`}>{d.category}</span>
            <span className="rounded-full border border-white/20 px-3 py-1 text-[11px]">DSM-5-TR: {d.dsmCode}</span>
            <span className="rounded-full border border-white/20 px-3 py-1 text-[11px]">ICD-10: {d.icd}</span>
          </div>
          <h1 className="font-display mt-6 max-w-4xl text-4xl leading-[1.05] sm:text-6xl">{d.name}</h1>
          <p className="mt-2 text-lg italic text-ivory/50">{d.nameEn}</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ivory/80">{d.summary}</p>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              ["Seans sayı", t.sessions],
              ["Müddət", t.duration],
              ["Tezlik", t.frequency.split(" (")[0]],
              ["Seans uzunluğu", t.length],
            ].map(([k, v]) => (
              <div key={k} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                <p className="text-[11px] uppercase tracking-widest text-ivory/50">{k}</p>
                <p className="font-display mt-1 text-xl leading-snug">{v}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex gap-3">
            <Link href="/diagnostika" className="btn bg-gold text-deep hover:bg-white">Diaqnostik köməkçidə yoxla</Link>
            <PrintButton />
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[200px_1fr]">
        {/* TOC */}
        <nav className="no-print hidden lg:block">
          <div className="sticky top-28">
            <p className="eyebrow">Məzmun</p>
            <ul className="mt-4 space-y-1 border-l border-line">
              {toc.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-ink-soft transition hover:border-gold hover:text-ink">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="min-w-0 space-y-20">
          {/* Meyarlar */}
          <section className="space-y-8">
            <SectionTitle id="meyarlar" no="01 · Diaqnostik meyarlar" title="DSM-5-TR meyarlarının xülasəsi" sub={d.durationNote} />
            <ol className="space-y-3">
              {d.criteria.map((c, i) => (
                <li key={i} className="card flex gap-4 p-5">
                  <span className="font-display text-2xl leading-none text-gold">{String.fromCharCode(65 + i)}</span>
                  <p className="leading-relaxed text-ink-soft">{c}</p>
                </li>
              ))}
            </ol>
            <div className="grid gap-5 md:grid-cols-3">
              <div className="card p-6">
                <h3 className="font-display text-xl">Diferensial diaqnoz</h3>
                <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                  {d.differentials.map((x) => <li key={x} className="flex gap-2"><span className="text-clay">◆</span>{x}</li>)}
                </ul>
              </div>
              <div className="card p-6">
                <h3 className="font-display text-xl">Skrininq və şkalalar</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {d.scales.map((x) => <span key={x} className="rounded-full bg-teal-soft px-3 py-1 text-xs font-medium text-teal">{x}</span>)}
                </div>
              </div>
              <div className="card p-6">
                <h3 className="font-display text-xl">Komorbidlik</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{d.comorbidity}</p>
              </div>
            </div>
          </section>

          {/* Dərman */}
          <section className="space-y-8">
            <SectionTitle id="derman" no="02 · Farmakoterapiya" title="Dərman vasitələri və tərkibləri" sub="Yalnız məlumat xarakterlidir; təyinat psixiatr/həkim səlahiyyətindədir. Dozalar tipik böyük yaşlı üçündür." />
            <div className="rounded-2xl border border-gold/40 bg-gold-soft/60 p-5 text-sm leading-relaxed text-ink-soft">
              <strong className="text-ink">Klinik qeyd: </strong>{d.pharmaNote}
            </div>
            <div className="space-y-8">
              {d.pharma.map((line) => (
                <div key={line.line}>
                  <div className="mb-4 flex flex-wrap items-center gap-3">
                    <span className={`rounded-full px-3.5 py-1 text-xs font-semibold ${lineTone[line.line]}`}>{line.line}</span>
                    <p className="text-sm text-ink-soft">{line.note}</p>
                  </div>
                  {line.meds.length > 0 && (
                    <div className="grid gap-4 md:grid-cols-2">
                      {line.meds.map((id) => {
                        const m = medMap[id];
                        return (
                          <details key={id} className="card group p-5 open:shadow-lg">
                            <summary className="flex cursor-pointer list-none items-start justify-between gap-3">
                              <div>
                                <p className="font-display text-xl">{m.name}</p>
                                <p className="text-xs text-mute">{m.latin} · {m.cls}</p>
                              </div>
                              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line text-sm transition group-open:rotate-45">+</span>
                            </summary>
                            <p className="mt-3 rounded-lg bg-ivory px-3 py-2 text-xs text-ink-soft"><strong>Ticarət adları (nümunə):</strong> {m.brands}</p>
                            <dl className="mt-4 space-y-3 text-sm">
                              <div><dt className="font-semibold text-teal">Doza</dt><dd className="text-ink-soft">{m.dose}</dd></div>
                              <div><dt className="font-semibold text-teal">Təsir mexanizmi</dt><dd className="text-ink-soft">{m.mechanism}</dd></div>
                              <div><dt className="font-semibold text-clay">Yan təsirlər</dt><dd className="text-ink-soft">{m.adverse}</dd></div>
                              <div><dt className="font-semibold text-clay">Ehtiyat və kontrendikasiya</dt><dd className="text-ink-soft">{m.cautions}</dd></div>
                              <div><dt className="font-semibold text-plum">Monitorinq</dt><dd className="text-ink-soft">{m.monitoring}</dd></div>
                            </dl>
                          </details>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Terapiya */}
          <section className="space-y-8">
            <SectionTitle id="terapiya" no="03 · Psixoterapiya" title="Terapiya planı və seans gedişatı" />
            <div className="card relative overflow-hidden p-7 sm:p-9">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-teal-soft" />
              <div className="relative">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-teal px-3 py-1 text-xs font-semibold text-white">Sübut səviyyəsi {t.evidence}</span>
                  <span className="text-xs text-mute">{t.format}</span>
                </div>
                <h3 className="font-display mt-4 text-3xl leading-tight">{t.name}</h3>
                <p className="text-sm italic text-mute">{t.nameEn}</p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">{t.evidenceNote}</p>
              </div>

              {/* Xronoloji xətt */}
              <div className="relative mt-10">
                <p className="eyebrow mb-3">Terapiya xronologiyası · {t.sessions} seans</p>
                <div className="flex h-4 gap-1 overflow-hidden rounded-full">
                  {t.phases.map((p, i) => (
                    <div key={p.title} className={`${phaseTones[i % phaseTones.length]} first:rounded-l-full last:rounded-r-full`} style={{ flex: Math.max(p.n, 1) / totalN }} title={p.title} />
                  ))}
                </div>
                <div className="mt-2 flex gap-1 text-[10px] text-mute">
                  {t.phases.map((p) => (
                    <div key={p.title} style={{ flex: Math.max(p.n, 1) / totalN }} className="truncate">№ {p.sessions}</div>
                  ))}
                </div>
              </div>
            </div>

            <ol className="relative space-y-5 border-l-2 border-dashed border-line pl-8">
              {t.phases.map((p, i) => (
                <li key={p.title} className="relative">
                  <span className={`absolute -left-[45px] top-5 grid h-8 w-8 place-items-center rounded-full font-display text-sm text-white ring-4 ring-ivory ${phaseTones[i % phaseTones.length]}`}>{i + 1}</span>
                  <div className="card p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-xl">{p.title}</h4>
                      <span className="rounded-full bg-sand px-3 py-1 text-xs font-medium">Seans {p.sessions}</span>
                    </div>
                    <p className="mt-2 leading-relaxed text-ink-soft">{p.goals}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="card p-6">
                <h3 className="font-display text-xl">Ev tapşırıqları</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t.homework}</p>
              </div>
              <div className="card p-6">
                <h3 className="font-display text-xl">Nəticənin ölçülməsi</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t.outcome}</p>
              </div>
            </div>
          </section>

          {/* Texnikalar */}
          <section className="space-y-8">
            <SectionTitle id="texnikalar" no="04 · Texnika və üsullar" title="Əsas texnikalar və alternativlər" />
            <div className="flex flex-wrap gap-2.5">
              {t.techniques.map((x) => (
                <span key={x} className="rounded-full border border-line bg-white px-4 py-2 text-sm shadow-sm">{x}</span>
              ))}
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {d.alternatives.map((a) => (
                <div key={a.name} className="card p-5">
                  <p className="font-display text-lg">{a.name}</p>
                  <p className="mt-1 text-sm text-ink-soft">{a.note}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Risk */}
          <section className="space-y-8">
            <SectionTitle id="risk" no="05 · Təhlükəsizlik" title="Risk əlamətləri və proqnoz" />
            <div className="grid gap-5 md:grid-cols-[1.3fr_1fr]">
              <div className="rounded-2xl border border-clay/40 bg-clay-soft p-6">
                <h3 className="font-display text-xl text-clay">⚠ Qırmızı bayraqlar</h3>
                <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                  {d.redFlags.map((r) => <li key={r} className="flex gap-2"><span className="text-clay">●</span>{r}</li>)}
                </ul>
              </div>
              <div className="card p-6">
                <h3 className="font-display text-xl">Proqnoz</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{d.prognosis}</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
