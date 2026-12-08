"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Medication } from "@/lib/medications";
import { normalize } from "@/lib/symptoms";

type Item = Medication & { uses: { slug: string; name: string }[] };

export function MedExplorer({ items, groups }: { items: Item[]; groups: string[] }) {
  const [q, setQ] = useState("");
  const [g, setG] = useState("Hamısı");
  const [open, setOpen] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const nq = normalize(q.trim());
    return items.filter((m) => {
      const okG = g === "Hamısı" || m.group === g;
      const okQ = !nq || normalize(`${m.name} ${m.latin} ${m.brands} ${m.cls}`).includes(nq);
      return okG && okQ;
    });
  }, [q, g, items]);

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-mute">⌕</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Təsiredici maddə, ticarət adı və ya sinif..."
            className="w-full rounded-full border border-line bg-white py-3.5 pl-12 pr-5 outline-none transition focus:border-teal"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {["Hamısı", ...groups].map((x) => (
            <button
              key={x}
              onClick={() => setG(x)}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition ${g === x ? "border-ink bg-ink text-ivory" : "border-line bg-white text-ink-soft hover:border-ink"}`}
            >
              {x}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {filtered.map((m) => {
          const isOpen = open === m.id;
          return (
            <article key={m.id} id={m.id} className="card scroll-mt-28 p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-display text-2xl leading-tight">{m.name}</p>
                  <p className="text-sm italic text-mute">{m.latin}</p>
                </div>
                <span className="shrink-0 rounded-full bg-teal-soft px-3 py-1 text-[11px] font-semibold text-teal">{m.cls}</span>
              </div>
              <p className="mt-3 text-xs text-mute"><span className="font-semibold text-ink-soft">Ticarət adları:</span> {m.brands}</p>
              <div className="mt-4 rounded-xl bg-ivory px-4 py-3 text-sm">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-gold">Doza</span>
                <p className="mt-1 text-ink-soft">{m.dose}</p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {m.uses.map((u) => (
                  <Link key={u.slug} href={`/diaqnozlar/${u.slug}#derman`} className="rounded-full border border-line px-3 py-1 text-[11px] text-ink-soft transition hover:border-teal hover:text-teal">
                    {u.name}
                  </Link>
                ))}
              </div>

              <button onClick={() => setOpen(isOpen ? null : m.id)} className="mt-4 text-sm font-semibold text-teal hover:underline">
                {isOpen ? "Gizlət ↑" : "Tam məlumat ↓"}
              </button>
              {isOpen && (
                <dl className="mt-4 space-y-3 border-t border-line pt-4 text-sm">
                  <div><dt className="font-semibold text-teal">Təsir mexanizmi</dt><dd className="text-ink-soft">{m.mechanism}</dd></div>
                  <div><dt className="font-semibold text-clay">Yan təsirlər</dt><dd className="text-ink-soft">{m.adverse}</dd></div>
                  <div><dt className="font-semibold text-clay">Ehtiyat və kontrendikasiya</dt><dd className="text-ink-soft">{m.cautions}</dd></div>
                  <div><dt className="font-semibold text-plum">Monitorinq</dt><dd className="text-ink-soft">{m.monitoring}</dd></div>
                </dl>
              )}
            </article>
          );
        })}
      </div>
      {filtered.length === 0 && <p className="py-20 text-center text-mute">Heç nə tapılmadı.</p>}
    </div>
  );
}
