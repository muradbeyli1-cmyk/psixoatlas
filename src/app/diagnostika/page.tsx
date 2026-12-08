import type { Metadata } from "next";
import { Diagnostic } from "@/components/Diagnostic";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = { title: "Diaqnostik köməkçi — Psixoatlas" };

export default function DiagnostikaPage() {
  return (
    <>
      <PageHeader eyebrow="Diaqnostik köməkçi" title={<>Şikayətlərdən <em className="text-teal">diferensial</em> diaqnoza</>}>
        Klientin şikayətlərini yazın, simptomları seçin, müddət və funksiya pozuntusunu qeyd edin. Sistem DSM-5-TR meyarları üzrə ən uyğun diaqnozları sıralayır və sonrakı addımları göstərir.
      </PageHeader>
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <Diagnostic />
      </div>
    </>
  );
}
