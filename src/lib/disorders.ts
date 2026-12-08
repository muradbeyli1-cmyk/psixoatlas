import type { Category, Disorder } from "./disorder-types";
import { moodAnxiety } from "./disorders-mood-anxiety";
import { otherDisorders } from "./disorders-other";
import { symptomMap } from "./symptoms";

export type { Disorder, Category } from "./disorder-types";

export const disorders: Disorder[] = [...moodAnxiety, ...otherDisorders];

export const disorderMap: Record<string, Disorder> = Object.fromEntries(disorders.map((d) => [d.slug, d]));

export const categories: Category[] = Array.from(new Set(disorders.map((d) => d.category)));

export const categoryTone: Record<Category, string> = {
  "Depressiv pozuntular": "bg-teal-soft text-teal",
  "Bipolyar pozuntular": "bg-plum-soft text-plum",
  "Anksiyete pozuntuları": "bg-gold-soft text-gold",
  "OKP spektri": "bg-clay-soft text-clay",
  "Travma və stress": "bg-clay-soft text-clay",
  "Neyroinkişaf": "bg-teal-soft text-teal",
  "Psixotik spektr": "bg-plum-soft text-plum",
  "Yemə pozuntuları": "bg-gold-soft text-gold",
  "Şəxsiyyət pozuntuları": "bg-plum-soft text-plum",
  "Yuxu-oyanma": "bg-teal-soft text-teal",
};

// Məlumat bütövlüyü yoxlaması (yalnız inkişaf zamanı)
if (process.env.NODE_ENV !== "production") {
  for (const d of disorders) {
    for (const s of d.symptoms) {
      if (!symptomMap[s.id]) console.warn(`[data] ${d.slug}: naməlum simptom ${s.id}`);
    }
  }
}
