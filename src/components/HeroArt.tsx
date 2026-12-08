const nodes = [
  { x: 280, y: 52, label: "Əhval", r: 4 },
  { x: 470, y: 150, label: "Anksiyete", r: 5 },
  { x: 500, y: 330, label: "Travma", r: 4 },
  { x: 380, y: 490, label: "Psixoz", r: 5 },
  { x: 160, y: 480, label: "Yemə", r: 4 },
  { x: 62, y: 320, label: "Şəxsiyyət", r: 5 },
  { x: 90, y: 150, label: "Yuxu", r: 4 },
];

export function HeroArt() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]">
      <svg viewBox="0 0 560 560" className="absolute inset-0 h-full w-full" fill="none" aria-hidden>
        <defs>
          <radialGradient id="core" cx="40%" cy="35%" r="75%">
            <stop offset="0%" stopColor="#2f8f89" />
            <stop offset="55%" stopColor="#1f6f6b" />
            <stop offset="100%" stopColor="#0c1b26" />
          </radialGradient>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#b88a44" />
            <stop offset="100%" stopColor="#8fb5a8" />
          </linearGradient>
        </defs>

        <circle cx="280" cy="280" r="250" stroke="#e3dccd" strokeWidth="1" />
        <g className="animate-spin-slow">
          <circle cx="280" cy="280" r="215" stroke="url(#ring)" strokeWidth="1" strokeDasharray="2 9" />
        </g>
        <g className="animate-spin-slower">
          <circle cx="280" cy="280" r="170" stroke="#b88a44" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="60 14 6 14" />
        </g>

        {nodes.map((n) => (
          <line key={n.label} x1="280" y1="280" x2={n.x} y2={n.y} stroke="#8fb5a8" strokeOpacity="0.5" strokeWidth="1" />
        ))}
        {nodes.map((n, i) => (
          <g key={n.label + "n"}>
            <circle cx={n.x} cy={n.y} r={n.r + 7} fill="#f8f5ef" stroke="#e3dccd" />
            <circle cx={n.x} cy={n.y} r={n.r} fill="#b88a44" className="node" style={{ animationDelay: `${i * 0.5}s` }} />
            <text x={n.x} y={n.y + (n.y > 280 ? 30 : -18)} textAnchor="middle" fontSize="11" fill="#6f7c85" letterSpacing="1.5" style={{ textTransform: "uppercase" }}>
              {n.label}
            </text>
          </g>
        ))}

        <circle cx="280" cy="280" r="104" fill="url(#core)" />
        <circle cx="280" cy="280" r="104" stroke="#f8f5ef" strokeOpacity="0.25" />
        {/* stilizə edilmiş beyin / dalğa */}
        <path d="M222 292c14-30 24-30 38 0s24 30 38 0 24-30 40 0" stroke="#f1e6d0" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M232 262c12-16 22-16 34 0s22 16 34 0 22-16 32 0" stroke="#f8f5ef" strokeOpacity="0.5" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M232 322c12-16 22-16 34 0s22 16 34 0 22-16 32 0" stroke="#f8f5ef" strokeOpacity="0.5" strokeWidth="1.4" strokeLinecap="round" />
      </svg>

      {/* Üzən kartlar */}
      <div className="animate-floaty absolute -left-2 top-[14%] w-56 rounded-2xl border border-line bg-paper/95 p-4 shadow-2xl shadow-ink/10 backdrop-blur sm:-left-10">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-gold">Uyğunluq</p>
        <div className="mt-1 flex items-end justify-between">
          <p className="font-display text-lg leading-tight">Major depressiv pozuntu</p>
          <p className="font-display text-3xl text-teal">87%</p>
        </div>
        <div className="mt-2 h-1.5 rounded-full bg-sand"><div className="h-full w-[87%] rounded-full bg-teal" /></div>
      </div>

      <div className="animate-floaty absolute -right-2 top-[50%] w-52 rounded-2xl bg-ink p-4 text-ivory shadow-2xl shadow-ink/30 sm:-right-8" style={{ animationDelay: "-2.5s" }}>
        <p className="text-[10px] font-semibold uppercase tracking-widest text-gold">Terapiya planı</p>
        <p className="font-display mt-1 text-lg leading-tight">KDT + Davranış aktivasiyası</p>
        <div className="mt-3 flex gap-1">
          {[4, 6, 10, 4].map((w, i) => (
            <div key={i} className="h-1.5 rounded-full" style={{ flex: w, background: ["#1f6f6b", "#b88a44", "#5b4a7a", "#8fb5a8"][i] }} />
          ))}
        </div>
        <p className="mt-2 text-xs text-ivory/60">16–20 seans · həftədə 1</p>
      </div>

      <div className="animate-floaty absolute bottom-[6%] left-[8%] w-52 rounded-2xl border border-line bg-paper/95 p-4 shadow-2xl shadow-ink/10 backdrop-blur" style={{ animationDelay: "-4.5s" }}>
        <p className="text-[10px] font-semibold uppercase tracking-widest text-gold">Farmakoterapiya</p>
        <p className="font-display mt-1 text-lg leading-tight">Sertralin</p>
        <p className="text-xs text-mute">SSRI · 50–200 mg/gün</p>
      </div>
    </div>
  );
}
