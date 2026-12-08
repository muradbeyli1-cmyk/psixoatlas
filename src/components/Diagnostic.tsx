"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { diagnose, type Functioning } from "@/lib/diagnose";
import { suggestFromText, symptomGroups, symptoms } from "@/lib/symptoms";

const durations = [
  { v: "", label: "Müddət seçilməyib" },
  { v: "7", label: "1 həftədən az" },
  { v: "14", label: "2 həftə" },
  { v: "30", label: "1 ay" },
  { v: "90", label: "3 ay" },
  { v: "180", label: "6 ay" },
  { v: "365", label: "1 il" },
  { v: "730", label: "2 il və daha çox" },
];

const functioningOpts: { v: Functioning; label: string }[] = [
  { v: "mild", label: "Yüngül" },
  { v: "moderate", label: "Orta" },
  { v: "severe", label: "Ağır" },
  { v: "none", label: "Yoxdur" },
];

function scoreColor(s: number) {
  if (s >= 65) return "bg-teal";
  if (s >= 40) return "bg-gold";
  return "bg-sage";
}

export function Diagnostic() {
  const [code, setCode] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [complaints, setComplaints] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [auto, setAuto] = useState<string[]>([]);
  const [duration, setDuration] = useState("");
  const [functioning, setFunctioning] = useState<Functioning>("moderate");
  const [open, setOpen] = useState<string | null>("mood");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [chosen, setChosen] = useState<string>("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [hint, setHint] = useState("");

  const durationDays = duration ? Number(duration) : null;
  const result = useMemo(() => diagnose(selected, durationDays, functioning), [selected, durationDays, functioning]);
  const top = result.candidates.slice(0, 5);

  function toggle(id: string) {
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  }

  function analyzeText() {
    const found = suggestFromText(complaints);
    if (found.length === 0) {
      setHint("Mətndə tanınan simptom tapılmadı. Aşağıdakı siyahıdan əl ilə seçin.");
      setAuto([]);
      return;
    }
    setAuto(found);
    setSelected((s) => Array.from(new Set([...s, ...found])));
    setHint(`${found.length} simptom mətndən müəyyən edildi və işarələndi. Zəhmət olmasa yoxlayın.`);
    const firstGroup = symptoms.find((x) => x.id === found[0])?.group ?? null;
    if (firstGroup) setOpen(firstGroup);
  }

  function reset() {
    setSelected([]);
    setAuto([]);
    setComplaints("");
    setDuration("");
    setChosen("");
    setNotes("");
    setSaved(null);
    setHint("");
  }

  async function save() {
    setError("");
    if (!code.trim()) {
      setError("Qeyd üçün klient kodu / inisialları daxil edin (real ad yazmayın).");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/cases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code,
          age: age ? Number(age) : null,
          gender,
          complaints,
          symptoms: selected,
          durationDays,
          candidates: top.map((c) => ({ slug: c.disorder.slug, score: c.score })),
          chosenDiagnosis: chosen || null,
          notes,
        }),
      });
      if (!res.ok) throw new Error((await res.json()).error ?? "Xəta");
      const data = await res.json();
      setSaved(data.case.id);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Saxlanılmadı");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr]">
      {/* SOL: giriş */}
      <div className="space-y-6">
        <section className="card p-6 sm:p-7">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-ink font-display text-sm text-ivory">1</span>
            <h2 className="font-display text-2xl">Klient məlumatı</h2>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <label className="text-sm">
              <span className="mb-1.5 block font-medium text-ink-soft">Kod / inisiallar</span>
              <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="məs. K-0142" className="w-full rounded-xl border border-line bg-white px-4 py-3 outline-none focus:border-teal" />
            </label>
            <label className="text-sm">
              <span className="mb-1.5 block font-medium text-ink-soft">Yaş</span>
              <input type="number" min={1} max={110} value={age} onChange={(e) => setAge(e.target.value)} className="w-full rounded-xl border border-line bg-white px-4 py-3 outline-none focus:border-teal" />
            </label>
            <label className="text-sm">
              <span className="mb-1.5 block font-medium text-ink-soft">Cins</span>
              <select value={gender} onChange={(e) => setGender(e.target.value)} className="w-full rounded-xl border border-line bg-white px-4 py-3 outline-none focus:border-teal">
                <option value="">—</option>
                <option>Qadın</option>
                <option>Kişi</option>
                <option>Digər</option>
              </select>
            </label>
          </div>
        </section>

        <section className="card p-6 sm:p-7">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-ink font-display text-sm text-ivory">2</span>
            <h2 className="font-display text-2xl">Şikayətlər</h2>
          </div>
          <p className="mt-2 text-sm text-mute">Klientin öz sözləri ilə şikayətlərini yazın — sistem uyğun simptomları tapıb işarələyəcək.</p>
          <textarea
            value={complaints}
            onChange={(e) => setComplaints(e.target.value)}
            rows={4}
            placeholder="Nümunə: Son 2 aydır heç nəyə marağı yoxdur, səhərlər yata bilmir, özünü dəyərsiz hiss edir, tez yorulur və bəzən yaşamaq istəmədiyini deyir..."
            className="mt-4 w-full resize-none rounded-xl border border-line bg-white px-4 py-3 text-[15px] leading-relaxed outline-none focus:border-teal"
          />
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button onClick={analyzeText} className="btn btn-primary !py-2.5">✦ Mətndən simptomları tap</button>
            {hint && <span className="text-sm text-teal">{hint}</span>}
          </div>
        </section>

        <section className="card p-6 sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ink font-display text-sm text-ivory">3</span>
              <h2 className="font-display text-2xl">Simptomlar</h2>
            </div>
            <span className="rounded-full bg-teal-soft px-3 py-1 text-xs font-semibold text-teal">{selected.length} seçilib</span>
          </div>

          <div className="mt-5 divide-y divide-line rounded-2xl border border-line">
            {symptomGroups.map((g) => {
              const items = symptoms.filter((s) => s.group === g.id);
              const count = items.filter((s) => selected.includes(s.id)).length;
              const isOpen = open === g.id;
              return (
                <div key={g.id}>
                  <button
                    onClick={() => setOpen(isOpen ? null : g.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-sand/50"
                  >
                    <span>
                      <span className="block font-medium">{g.title}</span>
                      <span className="block text-xs text-mute">{g.hint}</span>
                    </span>
                    <span className="flex items-center gap-3">
                      {count > 0 && <span className="rounded-full bg-ink px-2.5 py-0.5 text-xs text-ivory">{count}</span>}
                      <span className={`text-lg transition ${isOpen ? "rotate-45" : ""}`}>+</span>
                    </span>
                  </button>
                  {isOpen && (
                    <div className="grid gap-2 bg-ivory/60 px-4 pb-5 pt-2 sm:grid-cols-1">
                      {items.map((s) => {
                        const on = selected.includes(s.id);
                        return (
                          <label
                            key={s.id}
                            className={`flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 text-[14.5px] leading-snug transition ${
                              on ? "border-teal bg-teal-soft/70" : "border-line bg-white hover:border-sage"
                            }`}
                          >
                            <input type="checkbox" checked={on} onChange={() => toggle(s.id)} className="mt-1 h-4 w-4 accent-[#1f6f6b]" />
                            <span className="flex-1">
                              {s.label}
                              {auto.includes(s.id) && <span className="ml-2 rounded bg-gold-soft px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-gold">mətndən</span>}
                              {s.alert && <span className="ml-2 rounded bg-clay-soft px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-clay">diqqət</span>}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section className="card p-6 sm:p-7">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-ink font-display text-sm text-ivory">4</span>
            <h2 className="font-display text-2xl">Müddət və funksiya</h2>
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <label className="text-sm">
              <span className="mb-1.5 block font-medium text-ink-soft">Simptomların davametmə müddəti</span>
              <select value={duration} onChange={(e) => setDuration(e.target.value)} className="w-full rounded-xl border border-line bg-white px-4 py-3 outline-none focus:border-teal">
                {durations.map((d) => (
                  <option key={d.v} value={d.v}>{d.label}</option>
                ))}
              </select>
            </label>
            <div className="text-sm">
              <span className="mb-1.5 block font-medium text-ink-soft">Funksiya pozuntusu</span>
              <div className="grid grid-cols-4 gap-1 rounded-xl border border-line bg-white p-1">
                {functioningOpts.map((f) => (
                  <button
                    key={f.v}
                    onClick={() => setFunctioning(f.v)}
                    className={`rounded-lg py-2 text-xs font-medium transition ${functioning === f.v ? "bg-ink text-ivory" : "text-ink-soft hover:bg-sand"}`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* SAĞ: nəticələr */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="card overflow-hidden">
          <div className="relative bg-deep px-6 py-5 text-ivory">
            <div className="flex items-center justify-between">
              <div>
                <p className="eyebrow !text-gold">Diferensial diaqnostika</p>
                <h2 className="mt-1 font-display text-2xl">Ehtimal olunan diaqnozlar</h2>
              </div>
              <button onClick={reset} className="rounded-full border border-white/20 px-3 py-1.5 text-xs text-ivory/80 transition hover:bg-white/10">Sıfırla</button>
            </div>
          </div>

          <div className="max-h-[calc(100vh-14rem)] space-y-4 overflow-y-auto p-5">
            {result.alerts.map((a) => (
              <div key={a.title} className={`rounded-2xl border p-4 text-sm ${a.level === "danger" ? "border-clay/40 bg-clay-soft" : "border-gold/40 bg-gold-soft"}`}>
                <p className={`font-semibold ${a.level === "danger" ? "text-clay" : "text-gold"}`}>⚠ {a.title}</p>
                <p className="mt-1 leading-relaxed text-ink-soft">{a.text}</p>
              </div>
            ))}

            {top.length === 0 && (
              <div className="py-14 text-center">
                <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-sand font-display text-2xl text-gold">∿</div>
                <p className="font-display text-xl">Analiz gözləyir</p>
                <p className="mx-auto mt-2 max-w-xs text-sm text-mute">Şikayətləri yazın və ya ən azı bir simptom seçin — nəticələr real vaxtda görünəcək.</p>
              </div>
            )}

            {top.map((c, i) => {
              const isOpen = expanded === c.disorder.slug;
              return (
                <article key={c.disorder.slug} className="rounded-2xl border border-line bg-white p-4">
                  <div className="flex items-start gap-3">
                    <span className="font-display text-3xl leading-none text-sage">{i + 1}</span>
                    <div className="min-w-0 flex-1">
                      <Link href={`/diaqnozlar/${c.disorder.slug}`} className="font-display text-lg leading-tight hover:text-teal">
                        {c.disorder.name}
                      </Link>
                      <p className="text-xs text-mute">{c.disorder.dsmCode} · {c.disorder.icd}</p>
                    </div>
                    <span className="font-display text-2xl">{c.score}<span className="text-sm text-mute">%</span></span>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-sand">
                    <div className={`h-full rounded-full transition-all duration-700 ${scoreColor(c.score)}`} style={{ width: `${c.score}%` }} />
                  </div>
                  <p className="mt-2 text-xs text-mute">{c.matched.length} / {c.disorder.symptoms.length} simptom uyğun gəlir</p>

                  {c.notes.length > 0 && (
                    <ul className="mt-2 space-y-1">
                      {c.notes.map((n) => (
                        <li key={n} className="text-xs text-clay">• {n}</li>
                      ))}
                    </ul>
                  )}

                  <button onClick={() => setExpanded(isOpen ? null : c.disorder.slug)} className="mt-3 text-xs font-semibold text-teal hover:underline">
                    {isOpen ? "Gizlət" : "Əlavə sorğulanmalı simptomlar"}
                  </button>
                  {isOpen && (
                    <div className="mt-2 space-y-2 text-xs">
                      {c.missingCore.length > 0 && (
                        <div>
                          <p className="font-semibold text-ink">Nüvə simptomlar (yoxlayın):</p>
                          <ul className="mt-1 list-inside list-disc text-ink-soft">
                            {c.missingCore.map((m) => <li key={m.id}>{m.label}</li>)}
                          </ul>
                        </div>
                      )}
                      {c.missing.length > 0 && (
                        <div>
                          <p className="font-semibold text-ink">Digər meyar simptomları:</p>
                          <ul className="mt-1 list-inside list-disc text-ink-soft">
                            {c.missing.slice(0, 5).map((m) => <li key={m.id}>{m.label}</li>)}
                          </ul>
                        </div>
                      )}
                      <p className="font-semibold text-ink">Ekarte etmək üçün:</p>
                      <p className="text-ink-soft">{c.disorder.differentials.slice(0, 4).join(" · ")}</p>
                    </div>
                  )}
                  <div className="mt-3 flex gap-2 border-t border-line pt-3 text-xs">
                    <Link href={`/diaqnozlar/${c.disorder.slug}#terapiya`} className="rounded-full bg-ink px-3 py-1.5 font-medium text-ivory transition hover:bg-teal">Terapiya planı</Link>
                    <Link href={`/diaqnozlar/${c.disorder.slug}#derman`} className="rounded-full border border-line px-3 py-1.5 font-medium transition hover:bg-sand">Dərman seçimləri</Link>
                  </div>
                </article>
              );
            })}

            {top.length > 0 && (
              <div className="rounded-2xl border border-dashed border-line bg-ivory p-4">
                <p className="font-display text-lg">Klinik qeydə əlavə et</p>
                {saved ? (
                  <div className="mt-2 text-sm">
                    <p className="text-teal">✓ Qeyd saxlanıldı (#{saved}).</p>
                    <Link href="/qeydler" className="mt-1 inline-block font-semibold underline">Klinik qeydlərə keç →</Link>
                  </div>
                ) : (
                  <div className="mt-3 space-y-3 text-sm">
                    <select value={chosen} onChange={(e) => setChosen(e.target.value)} className="w-full rounded-xl border border-line bg-white px-3 py-2.5 outline-none focus:border-teal">
                      <option value="">Yekun diaqnoz seçilməyib (iş hipotezi)</option>
                      {top.map((c) => (
                        <option key={c.disorder.slug} value={c.disorder.slug}>{c.disorder.name}</option>
                      ))}
                    </select>
                    <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} placeholder="Klinik qeydlər, plan, növbəti addımlar..." className="w-full resize-none rounded-xl border border-line bg-white px-3 py-2.5 outline-none focus:border-teal" />
                    {error && <p className="text-xs text-clay">{error}</p>}
                    <div className="flex gap-2">
                      <button onClick={save} disabled={saving} className="btn btn-primary !py-2.5 flex-1 disabled:opacity-60">
                        {saving ? "Saxlanılır..." : "Qeydi saxla"}
                      </button>
                      <button onClick={() => window.print()} className="btn btn-ghost !py-2.5">Çap</button>
                    </div>
                  </div>
                )}
              </div>
            )}

            <p className="text-[11px] leading-relaxed text-mute">
              Nəticələr DSM-5-TR meyarlarına əsaslanan çəkili uyğunluq hesablamasıdır, ehtimal göstəricisi deyil. Yekun diaqnoz strukturlaşdırılmış müsahibə, tibbi ekarte və klinik mühakimə ilə qoyulmalıdır.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
