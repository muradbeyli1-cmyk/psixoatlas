"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function DeleteCase({ id }: { id: number }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function del() {
    if (!window.confirm("Bu qeyd silinsin?")) return;
    setBusy(true);
    await fetch(`/api/cases/${id}`, { method: "DELETE" });
    router.refresh();
    setBusy(false);
  }

  return (
    <button onClick={del} disabled={busy} className="no-print text-xs text-mute transition hover:text-clay disabled:opacity-50">
      {busy ? "..." : "Sil"}
    </button>
  );
}
