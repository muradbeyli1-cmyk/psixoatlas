import Link from "next/link";
import { HeroArt } from "@/components/HeroArt";
import { categories, categoryTone, disorderMap, disorders } from "@/lib/disorders";
import { medications } from "@/lib/medications";
import { symptoms } from "@/lib/symptoms";
import { therapies } from "@/lib/therapies";

const standards = ["DSM-5-TR", "ICD-11", "APA Guidelines", "NICE", "CANMAT", "VA/DoD", "WHO mhGAP", "Cochrane", "AASM", "ISBD", "ISTSS"];

const phaseTones = ["#1f6f6b", "#b88a44", "#5b4a7a", "#c2623f"];

export default function Home() {
  const stats = [
    { n: disorders.length, l: "DSM-5-TR diaqnozu" },
    { n: symptoms.length, l: "klinik simptom" },
    { n: medications.length, l: "təsiredici maddə" },
    { n: therapies.length, l: "terapiya modeli" },
  ];
  const sample = disorderMap["panik-pozuntusu"];
  const total = sample.therapy.phases.reduce((a, p) => a + Math.max(p.n, 1), 0);

  return (
    <>
      {/* HERO */}
      <section className="grain relative overflow-hidden">
        <div className="absolute -left-40 top-20 h-[480px] w-[480px] rounded-full bg-teal-soft blur-3xl" />
        <div className="absolute -right-32 -top-20 h-[420px] w-[420px] rounded-full bg-gold-soft blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:pb-28">
          <div>
            <span className="animate-rise inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-1.5 text-xs font-medium text-ink-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-teal" /> Psixoloqlar üçün klinik qərar dəstəyi
            </span>
            <h1 className="font-display animate-rise delay-1 mt-7 text-[2.9rem] leading-[1.02] sm:text-7xl">
              Klinik təfəkkürün yanında <em className="text-teal">sakit</em>, dəqiq <span className="relative inline-block"><em className="text-gold">köməkçi</em><svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 10" fill="none" preserveAspectRatio="none"><path d="M2 7c40-6 90-6 196-1" stroke="#b88a44" strokeWidth="2" strokeLinecap="round" /></svg></span>
            </h1>
            <p className="animate-rise delay-2 mt-8 max-w-xl text-lg leading-relaxed text-ink-soft">
              Şikayətləri daxil edin — DSM-5-TR meyarları əsasında diferensial diaqnozları, dərman seçimlərini (tərkib və doza), terapiya metodunu, təxmini seans sayını, gedişatı və texnikaları bir ekranda görün.
            </p>
            <div className="animate-rise delay-3 mt-9 flex flex-wrap gap-3">
              <Link href="/diagnostika" className="btn btn-primary !px-7 !py-4">Analizə başla →</Link>
              <Link href="/diaqnozlar" className="btn btn-ghost !px-7 !py-4">Diaqnoz kitabxanası</Link>
            </div>
            <dl className="animate-rise delay-3 mt-14 grid max-w-xl grid-cols-4 gap-4 border-t border-line pt-7">
              {stats.map((s) => (
                <div key={s.l}>
                  <dt className="font-display text-4xl text-ink">{s.n}</dt>
                  <dd className="mt-1 text-[11px] leading-snug text-mute">{s.l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="animate-rise delay-2"><HeroArt /></div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="border-y border-line bg-paper py-5" aria-label="Əsaslandığı standartlar">
        <div className="flex overflow-hidden">
          <div className="animate-marquee flex shrink-0 items-center gap-12 pr-12">
            {[...standards, ...standards].map((s, i) => (
              <span key={i} className="font-display flex items-center gap-12 whitespace-nowrap text-2xl text-ink/40">
                {s} <span className="text-gold">✦</span>
              </span>
            ))}
          </div>
          <div className="animate-marquee flex shrink-0 items-center gap-12 pr-12" aria-hidden>
            {[...standards, ...standards].map((s, i) => (
              <span key={i} className="font-display flex items-center gap-12 whitespace-nowrap text-2xl text-ink/40">
                {s} <span className="text-gold">✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ADDIMLAR */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow">İş axını</p>
          <h2 className="font-display mt-3 text-4xl leading-tight sm:text-5xl">Şikayətdən müalicə planına — <em className="text-teal">dörd addımda</em></h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            ["01", "Şikayətlər", "Klientin sözlərini yazın. Sistem mətndən simptomları avtomatik tapır."],
            ["02", "Simptom və müddət", "10 qrupdan ibarət klinik siyahıdan seçin, müddəti və funksiya pozuntusunu qeyd edin."],
            ["03", "Diferensial diaqnoz", "DSM-5-TR meyarlarına uyğunluq üzrə sıralanmış diaqnozlar və ekarte siyahısı."],
            ["04", "Plan", "Dərman seçimləri, terapiya, seans sayı, gedişat, texnikalar — qeydə saxlanılır."],
          ].map(([n, t, d]) => (
            <div key={n} className="card hover-lift relative overflow-hidden p-7">
              <span className="font-display absolute -right-2 -top-5 text-[7rem] leading-none text-sand">{n}</span>
              <h3 className="font-display relative mt-16 text-2xl">{t}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-ink-soft">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BENTO */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="grid gap-5 lg:grid-cols-6 lg:grid-rows-2">
          <Link href="/diagnostika" className="hover-lift group relative overflow-hidden rounded-[1.75rem] bg-deep p-9 text-ivory lg:col-span-4">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-teal/40 blur-3xl" />
            <p className="eyebrow !text-gold relative">Diaqnostik köməkçi</p>
            <h3 className="font-display relative mt-3 max-w-md text-4xl leading-tight">Real vaxtda çəkili uyğunluq analizi</h3>
            <p className="relative mt-4 max-w-md text-ivory/70">Nüvə simptomlar, müddət meyarı, funksiya pozuntusu və diferensial qaydalar nəzərə alınır. İntihar, psixoz və maniya üçün avtomatik xəbərdarlıq.</p>
            <div className="relative mt-8 space-y-2.5">
              {[["Major depressiv pozuntu", 87], ["Davamlı depressiv pozuntu", 54], ["Uyğunlaşma pozuntusu", 38]].map(([n, v]) => (
                <div key={n as string} className="flex items-center gap-4 text-sm">
                  <span className="w-48 shrink-0 text-ivory/80">{n}</span>
                  <div className="h-1.5 flex-1 rounded-full bg-white/10"><div className="h-full rounded-full bg-gold" style={{ width: `${v}%` }} /></div>
                  <span className="w-10 text-right font-display text-lg">{v}%</span>
                </div>
              ))}
            </div>
            <span className="relative mt-8 inline-block text-sm font-semibold text-gold transition group-hover:translate-x-1">Analizə başla →</span>
          </Link>

          <Link href="/dermanlar" className="hover-lift rounded-[1.75rem] border border-line bg-gold-soft p-8 lg:col-span-2">
            <p className="eyebrow">Dərman bələdçisi</p>
            <h3 className="font-display mt-3 text-3xl leading-tight">Tərkib, doza, yan təsir</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">{medications.length} təsiredici maddə: sinif, mexanizm, kontrendikasiya və laborator monitorinq.</p>
            <div className="mt-6 flex flex-wrap gap-1.5">
              {["Sertralin", "Litium", "Kvetiapin", "Metilfenidat", "Lamotrijin"].map((m) => (
                <span key={m} className="rounded-full bg-paper px-3 py-1 text-xs">{m}</span>
              ))}
            </div>
          </Link>

          <Link href="/terapiyalar" className="hover-lift rounded-[1.75rem] border border-line bg-teal-soft p-8 lg:col-span-2">
            <p className="eyebrow !text-teal">Terapiya</p>
            <h3 className="font-display mt-3 text-3xl leading-tight">KDT, ERP, DBT, EMDR…</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">Hər model üçün seans sayı, format və əsas texnikalar.</p>
            <p className="font-display mt-6 text-6xl text-teal">{therapies.length}</p>
          </Link>

          <Link href="/qeydler" className="hover-lift rounded-[1.75rem] border border-line bg-paper p-9 lg:col-span-4">
            <div className="grid items-center gap-8 md:grid-cols-2">
              <div>
                <p className="eyebrow">Klinik qeydlər</p>
                <h3 className="font-display mt-3 text-3xl leading-tight">Hər halı məxfi kodla saxlayın və izləyin</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">Şikayətlər, simptomlar, namizəd diaqnozlar və seçilmiş plan bir kartda; çap üçün hazır.</p>
              </div>
              <div className="rounded-2xl border border-line bg-ivory p-5">
                <p className="text-[10px] uppercase tracking-widest text-mute">#128 · K-0142</p>
                <p className="font-display mt-1 text-xl">Panik pozuntusu</p>
                <p className="text-xs text-ink-soft">Panik nəzarət terapiyası · 10–12 seans</p>
                <div className="mt-3 flex gap-1.5">
                  {["Panik hücumlar", "Qaçınma", "Yuxu"].map((x) => <span key={x} className="rounded-full border border-line bg-white px-2.5 py-1 text-[11px]">{x}</span>)}
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* TERAPIYA GEDISATI NUMUNESI */}
      <section className="relative overflow-hidden bg-deep py-24 text-ivory">
        <div className="absolute left-1/2 top-0 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-teal/25 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="eyebrow !text-gold">Nümunə · {sample.name}</p>
              <h2 className="font-display mt-3 text-4xl leading-tight sm:text-5xl">Seans-seans <em className="text-gold">gedişat xəritəsi</em></h2>
              <p className="mt-5 text-ivory/70">{sample.therapy.name} — {sample.therapy.sessions} seans, {sample.therapy.frequency.toLowerCase()}, {sample.therapy.length}. Hər mərhələnin məqsədi və texnikası.</p>
              <Link href={`/diaqnozlar/${sample.slug}#terapiya`} className="btn mt-8 bg-gold text-deep hover:bg-white">Tam planı gör →</Link>
            </div>
            <div>
              <div className="flex h-3 gap-1 overflow-hidden rounded-full">
                {sample.therapy.phases.map((p, i) => (
                  <div key={p.title} style={{ flex: Math.max(p.n, 1) / total, background: phaseTones[i % 4] }} />
                ))}
              </div>
              <ol className="mt-8 space-y-4">
                {sample.therapy.phases.map((p, i) => (
                  <li key={p.title} className="flex gap-5 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                    <span className="font-display grid h-10 w-10 shrink-0 place-items-center rounded-full text-lg" style={{ background: phaseTones[i % 4] }}>{i + 1}</span>
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-3">
                        <p className="font-display text-xl">{p.title}</p>
                        <span className="text-xs text-gold">Seans {p.sessions}</span>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-ivory/65">{p.goals}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* KATEQORIYALAR */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow">Diaqnoz kitabxanası</p>
            <h2 className="font-display mt-3 text-4xl leading-tight sm:text-5xl">Əhatə olunan <em className="text-teal">kateqoriyalar</em></h2>
          </div>
          <Link href="/diaqnozlar" className="btn btn-ghost">Hamısına bax</Link>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => {
            const list = disorders.filter((d) => d.category === c);
            return (
              <div key={c} className="card p-7">
                <span className={`rounded-full px-3 py-1 text-[11px] font-semibold ${categoryTone[c]}`}>{c}</span>
                <ul className="mt-5 space-y-2.5">
                  {list.map((d) => (
                    <li key={d.slug}>
                      <Link href={`/diaqnozlar/${d.slug}`} className="group flex items-center justify-between gap-3 border-b border-line/70 pb-2.5 text-[15px] transition hover:text-teal">
                        <span>{d.name.replace(/ \(.*\)/, "")}</span>
                        <span className="text-mute transition group-hover:translate-x-1 group-hover:text-teal">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* DUNYA TECRUBESI */}
      <section className="border-y border-line bg-sand/50 py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="eyebrow">Dünya təcrübəsi</p>
            <h2 className="font-display mt-3 text-4xl leading-tight sm:text-5xl">Ən yaxşı beynəlxalq yanaşmalardan <em className="text-teal">ilhamlanıb</em></h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              ["Pilləli qayğı", "NICE / IAPT: yüngül hallarda aşağı intensivlikli müdaxilə, ağır hallarda kombinə müalicə — hər diaqnozda müalicə xətləri."],
              ["Ölçməyə əsaslanan qayğı", "PHQ-9, GAD-7, PCL-5, Y-BOCS kimi şkalalar hər diaqnoz səhifəsində tövsiyə olunur."],
              ["Sübut səviyyəsi", "CANMAT və APA modelinə uyğun: hər terapiya üçün A/B/C sübut səviyyəsi göstərilir."],
            ].map(([t, d], i) => (
              <div key={t} className="card p-7">
                <span className="font-display text-5xl text-gold">{i + 1}</span>
                <h3 className="font-display mt-4 text-2xl">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{d}</p>
              </div>
            ))}
          </div>
          <Link href="/metodologiya" className="mt-10 inline-block text-sm font-semibold text-teal underline-offset-4 hover:underline">Mənbələr və metodologiya →</Link>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 pt-24 sm:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-8 py-16 text-center text-ivory sm:px-16">
          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-teal/40 blur-3xl" />
          <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-gold/30 blur-3xl" />
          <h2 className="font-display relative mx-auto max-w-2xl text-4xl leading-tight sm:text-5xl">Növbəti klinik qərarınızı <em className="text-gold">daha əmin</em> verin</h2>
          <p className="relative mx-auto mt-5 max-w-xl text-ivory/70">Platforma diaqnoz qoymur — mütəxəssisin mühakiməsini struktur və sübutla gücləndirir.</p>
          <Link href="/diagnostika" className="btn relative mt-9 bg-gold !px-8 !py-4 text-deep hover:bg-white">Analizə başla →</Link>
        </div>
      </section>
    </>
  );
}
