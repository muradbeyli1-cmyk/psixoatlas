"use client";

export function PrintButton({ label = "PDF / Çap" }: { label?: string }) {
  return (
    <button onClick={() => window.print()} className="btn btn-ghost no-print !py-2.5">
      ⎙ {label}
    </button>
  );
}
