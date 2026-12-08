import type { ReactNode } from "react";

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="grain relative overflow-hidden border-b border-line bg-gradient-to-b from-sand/60 to-ivory">
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-14 sm:px-8 sm:pb-14 sm:pt-20">
        <p className="eyebrow animate-rise">{eyebrow}</p>
        <h1 className="font-display animate-rise delay-1 mt-3 max-w-3xl text-4xl leading-[1.05] sm:text-6xl">{title}</h1>
        {children && <div className="animate-rise delay-2 mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">{children}</div>}
      </div>
    </section>
  );
}
