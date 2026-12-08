export function Logo({ light = false }: { light?: boolean }) {
  const c = light ? "#f8f5ef" : "#10222f";
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden>
        <circle cx="16" cy="16" r="14.5" stroke={c} strokeWidth="1.2" />
        <path d="M16 4c-4 3-6 7-6 12s2 9 6 12c4-3 6-7 6-12S20 7 16 4Z" stroke="#b88a44" strokeWidth="1.3" />
        <circle cx="16" cy="16" r="2.4" fill="#b88a44" />
        <path d="M4 16h24" stroke={c} strokeWidth="0.8" strokeDasharray="2 3" />
      </svg>
      <span className="font-display text-[1.35rem] font-semibold leading-none" style={{ color: c }}>
        Psixoatlas
      </span>
    </span>
  );
}
