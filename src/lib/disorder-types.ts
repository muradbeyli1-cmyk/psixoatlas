import type { MedId } from "./medications";

export type Category =
  | "Depressiv pozuntular"
  | "Bipolyar pozuntular"
  | "Anksiyete pozuntuları"
  | "OKP spektri"
  | "Travma və stress"
  | "Neyroinkişaf"
  | "Psixotik spektr"
  | "Yemə pozuntuları"
  | "Şəxsiyyət pozuntuları"
  | "Yuxu-oyanma";

export type Phase = {
  title: string;
  sessions: string;
  /** Xronoloji xəttdə nisbi uzunluq üçün təxmini seans sayı */
  n: number;
  goals: string;
};

export type TherapyPlan = {
  name: string;
  nameEn: string;
  evidence: "A" | "B" | "C";
  evidenceNote: string;
  format: string;
  sessions: string;
  length: string;
  frequency: string;
  duration: string;
  phases: Phase[];
  techniques: string[];
  homework: string;
  outcome: string;
};

export type PharmaLine = {
  line: "I sıra" | "II sıra" | "Augmentasiya" | "Situasiya / qısa müddət" | "Ehtiyatla";
  meds: MedId[];
  note: string;
};

export type Disorder = {
  slug: string;
  name: string;
  nameEn: string;
  category: Category;
  dsmCode: string;
  icd: string;
  summary: string;
  criteria: string[];
  durationNote: string;
  differentials: string[];
  comorbidity: string;
  scales: string[];
  symptoms: { id: string; w: number; core?: boolean }[];
  minDays: number;
  maxDays?: number;
  pharma: PharmaLine[];
  pharmaNote: string;
  therapy: TherapyPlan;
  alternatives: { name: string; note: string }[];
  redFlags: string[];
  prognosis: string;
};
