import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = { title: "Metodologiya — Psixoatlas" };

const sources = [
  { org: "APA — American Psychiatric Association", item: "DSM-5-TR (2022) və Praktik Təlimatlar", note: "Diaqnostik meyarlar, depressiya, bipolyar, şizofreniya, OKP, yemə pozuntuları təlimatları." },
  { org: "NICE — Böyük Britaniya", item: "CG90/NG222 (depressiya), CG113 (GAD/panik), CG31 (OKP), CG159 (sosial anksiyete), NG116 (TSSP), CG178 (psixoz), NG69 (yemə pozuntuları), CG78 (SŞP)", note: "Pilləli qayğı modeli və IAPT / Talking Therapies proqramı." },
  { org: "CANMAT / ISBD — Kanada", item: "MDD 2023, Bipolyar 2018", note: "Müalicə xətləri (I, II, III sıra) və sübut səviyyəsi sistemi." },
  { org: "VA/DoD — ABŞ", item: "TSSP, depressiya və intihar riski təlimatları (2023–2024)", note: "Travma yönümlü psixoterapiya prioriteti." },
  { org: "WHO", item: "mhGAP Müdaxilə Bələdçisi 2.0, ICD-11", note: "Resurs məhdud mühitlərdə psixi sağlamlıq xidməti." },
  { org: "AASM / ACP / ESRS", item: "Yuxusuzluq təlimatları (2016–2023)", note: "CBT-I birinci seçim." },
  { org: "AJP — Psychotherapies at a Glance (2024)", item: "APA, NICE və CANMAT konsensusu", note: "Diaqnoza görə sübuta əsaslı psixoterapiyaların müqayisəli cədvəli." },
];

const benchmarks = [
  { t: "UpToDate / DynaMed", d: "Sübuta əsaslı klinik arayış sistemləri — hər diaqnoz üçün strukturlu 'meyar → müalicə' formatı." },
  { t: "NICE Pathways (Böyük Britaniya)", d: "İnteraktiv qərar yolları və pilləli qayğı: yüngül → orta → ağır." },
  { t: "Measurement-Based Care (PHQ-9, GAD-7)", d: "Hər seansda ölçmə ilə müalicənin korrektə edilməsi." },
  { t: "Psychotherapies-at-a-Glance (APA)", d: "Diaqnoz–terapiya xəritələmə cədvəli." },
  { t: "Isabel DDx / Visual DX", d: "Simptomdan diferensial diaqnoz siyahısı yaratma konsepti." },
  { t: "Stanley-Brown Safety Plan, C-SSRS", d: "İntihar riski üçün beynəlxalq alətlər." },
];

export default function MetodologiyaPage() {
  return (
    <>
      <PageHeader eyebrow="Metodologiya" title={<>Necə işləyir və <em className="text-teal">nəyə əsaslanır</em></>}>
        Platforma beynəlxalq klinik təlimatları və dünya təcrübəsində istifadə olunan qərar dəstəyi yanaşmalarını Azərbaycan dilində ixtisaslı mütəxəssislərə təqdim edir.
      </PageHeader>

      <div className="mx-auto max-w-5xl space-y-20 px-5 py-14 sm:px-8">
        <section>
          <p className="eyebrow">Hesablama məntiqi</p>
          <h2 className="font-display mt-2 text-3xl">Diaqnostik uyğunluq necə hesablanır?</h2>
          <ol className="mt-6 space-y-3 text-ink-soft">
            {[
              "Hər diaqnoz üçün DSM-5-TR meyarlarından çıxarılmış simptomlar çəki (1–4) ilə təyin edilib; 'nüvə' simptomlar ayrıca işarələnib.",
              "Seçilmiş simptomların çəkisi cəminin diaqnozun ümumi çəkisinə nisbəti bazis uyğunluğu verir.",
              "Nüvə simptomlar yoxdursa nəticə kəskin azalır (məs. depressiyada çökkün əhval/anhedoniya).",
              "Müddət meyarı (məs. GAD ≥ 6 ay, depressiya ≥ 2 həftə) və funksiya pozuntusu nəzərə alınır.",
              "Xüsusi qaydalar: manik əlamətlər depressiya xalını azaldır; intihar, psixoz, maniya və yemə pozuntusu üçün təhlükəsizlik xəbərdarlıqları göstərilir.",
            ].map((x, i) => (
              <li key={i} className="card flex gap-4 p-5"><span className="font-display text-2xl text-gold">{i + 1}</span><span>{x}</span></li>
            ))}
          </ol>
        </section>

        <section>
          <p className="eyebrow">Mənbələr</p>
          <h2 className="font-display mt-2 text-3xl">Klinik məzmunun əsası</h2>
          <div className="mt-6 divide-y divide-line rounded-2xl border border-line bg-paper">
            {sources.map((s) => (
              <div key={s.org} className="grid gap-1 p-5 md:grid-cols-[1fr_1.5fr]">
                <p className="font-display text-lg">{s.org}</p>
                <div><p className="text-sm font-medium">{s.item}</p><p className="text-sm text-mute">{s.note}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <p className="eyebrow">Dünya təcrübəsi</p>
          <h2 className="font-display mt-2 text-3xl">İlham alınan yanaşmalar</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {benchmarks.map((b) => (
              <div key={b.t} className="card p-5"><p className="font-display text-lg">{b.t}</p><p className="mt-1 text-sm text-ink-soft">{b.d}</p></div>
            ))}
          </div>
        </section>

        <section id="mehdudiyyetler" className="scroll-mt-28 rounded-3xl border border-clay/40 bg-clay-soft p-8">
          <p className="eyebrow !text-clay">Məhdudiyyətlər</p>
          <h2 className="font-display mt-2 text-3xl">Bu alət nəyi əvəz etmir?</h2>
          <ul className="mt-5 space-y-3 text-ink-soft">
            <li>● Diaqnoz strukturlaşdırılmış klinik müsahibə (SCID-5, MINI), tibbi müayinə və klinik mühakimə ilə qoyulur — alət yalnız dəstəkdir.</li>
            <li>● DSM-5-TR meyarları xülasə şəkildə verilir; tam mətn üçün APA nəşrinə müraciət edin.</li>
            <li>● Dərman məlumatı ümumi arayış xarakterlidir; konkret təyinat, doza və qarşılıqlı təsir qərarı həkim səlahiyyətindədir. Yerli qeydiyyat və təlimatlar yoxlanılmalıdır.</li>
            <li>● Uşaq, hamilə və yaşlı xəstələrdə, komorbid vəziyyətlərdə fərdi yanaşma lazımdır.</li>
            <li>● Təcili risk (intihar, psixoz) halında dərhal təcili tibbi yardıma müraciət olunmalıdır.</li>
            <li>● Məxfilik: real ad və şəxsi məlumat yazmayın; kod və ya inisiallardan istifadə edin.</li>
          </ul>
        </section>
      </div>
    </>
  );
}
