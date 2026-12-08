import type { Metadata } from "next";
import { DisorderExplorer, type DisorderCard } from "@/components/DisorderExplorer";
import { PageHeader } from "@/components/PageHeader";
import { categories, categoryTone, disorders } from "@/lib/disorders";

export const metadata: Metadata = { title: "Diaqnoz kitabxanası — Psixoatlas" };

export default function DiaqnozlarPage() {
  const items: DisorderCard[] = disorders.map((d) => ({
    slug: d.slug,
    name: d.name,
    nameEn: d.nameEn,
    category: d.category,
    tone: categoryTone[d.category],
    dsmCode: d.dsmCode,
    icd: d.icd,
    summary: d.summary,
    sessions: d.therapy.sessions.split(" ")[0],
    therapy: d.therapy.name,
    meds: new Set(d.pharma.flatMap((p) => p.meds)).size,
  }));

  return (
    <>
      <PageHeader eyebrow="Diaqnoz kitabxanası" title={<>{disorders.length} diaqnoz, <em className="text-teal">hər biri</em> tam klinik xəritə ilə</>}>
        Meyarlar, diferensial diaqnostika, skrininq şkalaları, farmakoterapiya, terapiya planı, seans gedişatı və texnikalar — bir yerdə.
      </PageHeader>
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <DisorderExplorer items={items} categories={categories} />
      </div>
    </>
  );
}
