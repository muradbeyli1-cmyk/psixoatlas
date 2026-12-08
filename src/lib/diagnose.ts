import { disorders, type Disorder } from "./disorders";
import { symptomMap } from "./symptoms";

export type Functioning = "none" | "mild" | "moderate" | "severe";

export type Candidate = {
  disorder: Disorder;
  score: number; // 0-100
  matched: { id: string; label: string; core: boolean }[];
  missingCore: { id: string; label: string }[];
  missing: { id: string; label: string }[];
  notes: string[];
};

export type Alert = { level: "danger" | "warning"; title: string; text: string };

export type Result = { candidates: Candidate[]; alerts: Alert[] };

export function diagnose(selected: string[], durationDays: number | null, functioning: Functioning): Result {
  const sel = new Set(selected);
  const candidates: Candidate[] = [];

  const maniaCount = selected.filter((id) => symptomMap[id]?.group === "mania").length;

  for (const d of disorders) {
    const total = d.symptoms.reduce((a, s) => a + s.w, 0);
    const matchedSyms = d.symptoms.filter((s) => sel.has(s.id));
    if (matchedSyms.length === 0) continue;

    const matchedW = matchedSyms.reduce((a, s) => a + s.w, 0);
    let score = matchedW / total;
    const notes: string[] = [];

    const core = d.symptoms.filter((s) => s.core);
    if (core.length) {
      const coreMatched = core.filter((s) => sel.has(s.id)).length;
      if (coreMatched === 0) {
        score *= 0.25;
        notes.push("Əsas (nüvə) simptomların heç biri seçilməyib.");
      } else {
        score *= 0.6 + 0.4 * (coreMatched / core.length);
        if (coreMatched < core.length) notes.push(`Nüvə simptomlardan ${coreMatched}/${core.length} qeyd olunub.`);
      }
    }

    if (durationDays !== null) {
      if (durationDays < d.minDays) {
        score *= 0.65;
        notes.push(`Müddət meyarı (≥ ${humanDays(d.minDays)}) hələ ödənilmir.`);
      }
      if (d.maxDays && durationDays > d.maxDays) {
        score *= 0.7;
        notes.push("Müddət uyğunlaşma pozuntusunun tipik çərçivəsindən uzundur — başqa pozuntu düşünün.");
      }
    }

    if (functioning === "none") {
      score *= 0.6;
      notes.push("Klinik əhəmiyyətli funksiya pozuntusu yoxdursa DSM meyarı ödənilmir.");
    } else if (functioning === "severe") {
      score = Math.min(1, score * 1.05);
    }

    if (d.slug === "major-depressiv-pozuntu" && maniaCount >= 2) {
      score *= 0.75;
      notes.push("Manik simptomlar var — əvvəlcə bipolyar spektri ekarte edin.");
    }
    if (d.slug === "bipolyar-i-pozuntu" && maniaCount === 0) score *= 0.5;

    const label = (id: string) => symptomMap[id]?.label ?? id;
    candidates.push({
      disorder: d,
      score: Math.round(Math.min(score, 0.97) * 100),
      matched: matchedSyms.map((s) => ({ id: s.id, label: label(s.id), core: !!s.core })),
      missingCore: core.filter((s) => !sel.has(s.id)).map((s) => ({ id: s.id, label: label(s.id) })),
      missing: d.symptoms.filter((s) => !sel.has(s.id) && !s.core).map((s) => ({ id: s.id, label: label(s.id) })),
      notes,
    });
  }

  candidates.sort((a, b) => b.score - a.score);

  const alerts: Alert[] = [];
  if (sel.has("suicidal") || sel.has("self_harm")) {
    alerts.push({
      level: "danger",
      title: "İntihar / özünə zərər riski",
      text: "Dərhal C-SSRS ilə risk qiymətləndirməsi aparın, təhlükəsizlik planı (Stanley-Brown) qurun, vasitələrə çıxışı məhdudlaşdırın və lazım olduqda təcili psixiatrik yardım təşkil edin.",
    });
  }
  if (sel.has("hallucinations") || sel.has("delusions")) {
    alerts.push({
      level: "danger",
      title: "Psixotik simptomlar",
      text: "Psixiatr konsultasiyası təcili tələb olunur. Maddə induksiyalı, tibbi (ensefalit, epilepsiya, şiş) və əhval pozuntusu ilə əlaqəli psixozu ekarte edin.",
    });
  }
  if (maniaCount >= 2) {
    alerts.push({
      level: "warning",
      title: "Manik / hipomanik əlamətlər",
      text: "Antidepressant monoterapiyadan qaçın, MDQ və YMRS tətbiq edin, ailə anamnezi və keçmiş epizodları dəqiqləşdirin, yuxusuz və riskli davranışı izləyin.",
    });
  }
  if (sel.has("underweight") || (sel.has("restricting") && sel.has("fear_weight_gain"))) {
    alerts.push({
      level: "warning",
      title: "Yemə pozuntusunun tibbi riski",
      text: "BMI, nəbz, qan təzyiqi, elektrolitlər (K+, PO4, Mg) və EKQ üçün həkim qiymətləndirməsi; yenidən qidalanma sindromu riskini nəzərə alın.",
    });
  }
  return { candidates, alerts };
}

export function humanDays(d: number): string {
  if (d >= 730) return `${Math.round(d / 365)} il`;
  if (d >= 365) return "1 il";
  if (d >= 60) return `${Math.round(d / 30)} ay`;
  if (d >= 28) return "1 ay";
  if (d >= 14) return `${Math.round(d / 7)} həftə`;
  return `${d} gün`;
}
