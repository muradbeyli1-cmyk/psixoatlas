"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { normalize } from "@/lib/symptoms";

export type DisorderCard = {
  slug: string;
  name: string;
  nameEn: string;
  category: string;
  tone: string;
  dsmCode: string;
  icd: string;
  summary: string;
  sessions: string;
  therapy: string;
  meds: number;
};

export function DisorderExplorer({ items, categories }: { items: DisorderCard[]; categories: string[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Hamısı");

  const filtered = useMemo(() => {
    const nq = normalize(q.trim());
    return items.filter((d) => {
      const okCat = cat === "Hamısı" || d.category === cat;
      const okQ = !nq || normalize(`${d.name} ${d.nameEn} ${d.icd} ${d.dsmCode} ${d.summary}`).includes(nq);
      return okCat && okQ;
    });
  }, [q, cat, items]);

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-mute">⌕</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Diaqnoz, ICD və ya DSM kodu axtarın..."
            className="w-full rounded-full border border-line bg-white py-3.5 pl-12 pr-5 outline-none transition focus:border-teal"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {["Hamısı", ...categories].map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition ${cat === c ? "border-ink bg-ink text-ivory" : "border-line bg-white text-ink-soft hover:border-ink"}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((d) => (
          <Link key={d.slug} href={`/diaqnozlar/${d.slug}`} className="card hover-lift group flex flex-col p-6">
            <div className="flex items-center justify-between">
              <span className={`rounded-full px-3 py-1 text-[11px] font-semibold ${d.tone}`}>{d.category}</span>
              <span className="text-xs text-mute">{d.icd}</span>
            </div>
            <h3 className="font-display mt-5 text-2xl leading-tight">{d.name}</h3>
            <p className="mt-1 text-xs italic text-mute">{d.nameEn}</p>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft">{d.summary}</p>
            <div className="mt-6 grid grid-cols-3 gap-2 border-t border-line pt-4 text-center">
              <div>
                <p className="font-display text-lg">{d.sessions}</p>
                <p className="text-[10px] uppercase tracking-wider text-mute">seans</p>
              </div>
              <div>
                <p className="font-display text-lg">{d.meds}</p>
                <p className="text-[10px] uppercase tracking-wider text-mute">preparat</p>
              </div>
              <div>
                <p className="font-display text-lg text-teal transition group-hover:translate-x-1">→</p>
                <p className="text-[10px] uppercase tracking-wider text-mute">ətraflı</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
      {filtered.length === 0 && <p className="py-20 text-center text-mute">Heç nə tapılmadı.</p>}
    </div>
  );
}
