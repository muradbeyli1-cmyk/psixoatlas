import type { Metadata } from "next";
import { MedExplorer } from "@/components/MedExplorer";
import { PageHeader } from "@/components/PageHeader";
import { disorders } from "@/lib/disorders";
import { medications } from "@/lib/medications";

export const metadata: Metadata = { title: "Dərman bələdçisi — Psixoatlas" };

export default function DermanlarPage() {
  const items = medications.map((m) => ({
    ...m,
    uses: disorders
      .filter((d) => d.pharma.some((p) => p.meds.includes(m.id)))
      .map((d) => ({ slug: d.slug, name: d.name.replace(/ \(.*\)/, "") })),
  }));
  const groups = Array.from(new Set(medications.map((m) => m.group)));

  return (
    <>
      <PageHeader eyebrow="Dərman bələdçisi" title={<>{medications.length} təsiredici maddə: <em className="text-teal">doza, yan təsir, nəzarət</em></>}>
        Psixofarmakoloji preparatların təsiredici maddəsi, sinfi, tipik doza aralığı, kontrendikasiyası və laborator monitorinqi. Hər preparatın hansı diaqnozlarda istifadə olunduğu göstərilir.
      </PageHeader>
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="mb-8 rounded-2xl border border-gold/40 bg-gold-soft/60 p-5 text-sm leading-relaxed text-ink-soft">
          <strong className="text-ink">Qeyd: </strong>Dərman təyinatı yalnız lisenziyalı həkim (psixiatr) tərəfindən həyata keçirilir. Psixoloq üçün bu bölmə əməkdaşlıq, psixotəhsil, yan təsirlərin tanınması və həkimə yönləndirmə məqsədi daşıyır. Ticarət adları nümunədir, yerli qeydiyyat fərqli ola bilər.
        </div>
        <MedExplorer items={items} groups={groups} />
      </div>
    </>
  );
}
