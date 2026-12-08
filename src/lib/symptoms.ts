export type SymptomGroup = {
  id: string;
  title: string;
  hint: string;
};

export type Symptom = {
  id: string;
  group: string;
  label: string;
  /** ASCII-normallaşdırılmış açar kök sözlər (sərbəst mətn analizi üçün) */
  kw: string[];
  /** Təhlükəsizlik üçün xüsusi diqqət tələb edən simptom */
  alert?: "risk" | "mania" | "psychosis";
};

export const symptomGroups: SymptomGroup[] = [
  { id: "mood", title: "Əhval və depressiv spektr", hint: "Kədər, maraq itkisi, enerji, özünə dəyər" },
  { id: "mania", title: "Yüksəlmiş əhval (manik / hipomanik)", hint: "Ən azı bir epizod üçün" },
  { id: "anxiety", title: "Narahatlıq və qorxu", hint: "Yayılmış, panik, sosial və spesifik" },
  { id: "ocd", title: "Obsesiv-kompulsiv spektr", hint: "Məcburi fikirlər və ritual davranışlar" },
  { id: "trauma", title: "Travma və stress", hint: "Travmatik hadisə ilə bağlı əlamətlər" },
  { id: "attention", title: "Diqqət və hiperaktivlik", hint: "Uşaqlıqdan başlayan nümunə" },
  { id: "psychosis", title: "Psixotik spektr", hint: "Reallıqla əlaqənin pozulması" },
  { id: "eating", title: "Yemə davranışı", hint: "Məhdudlaşdırma, tutma, təmizlənmə" },
  { id: "personality", title: "Şəxsiyyətlərarası və emosional tənzimləmə", hint: "Uzunmüddətli nümunələr" },
  { id: "sleep", title: "Yuxu", hint: "Yuxu və gündüz fəaliyyəti" },
];

export const symptoms: Symptom[] = [
  // Əhval
  { id: "depressed_mood", group: "mood", label: "Gün ərzində çökkün əhval, kədər, boşluq hissi", kw: ["kéder", "keder", "kederli", "depres", "mehzun", "ruhdan", "boslug", "gozu dolur", "aglamaq"] },
  { id: "anhedonia", group: "mood", label: "Əvvəl xoş gələn fəaliyyətlərə maraq və zövq itkisi", kw: ["maraq", "zovq", "heves", "istek yoxdur", "sevinc", "hec nese istemir"] },
  { id: "appetite_change", group: "mood", label: "İştahın və ya çəkinin nəzərəçarpan dəyişməsi", kw: ["istah", "ceki itir", "ceki al", "yemek istemir"] },
  { id: "sleep_change", group: "mood", label: "Yuxusuzluq və ya həddindən artıq yatma", kw: ["yuxusuz", "yatmir", "yata bilmir", "cox yatir", "oyaq"] },
  { id: "psychomotor", group: "mood", label: "Psixomotor ləngimə və ya həyəcanlı narahatlıq", kw: ["lenglik", "yavas", "hereket yavas", "yerinde dura bilmir"] },
  { id: "fatigue", group: "mood", label: "Yorğunluq, enerji çatışmazlığı", kw: ["yorgun", "haldan", "enerji", "gucsuz", "taqet"] },
  { id: "worthlessness", group: "mood", label: "Dəyərsizlik hissi və ya həddindən artıq günahkarlıq", kw: ["deyersiz", "gunah", "ise yaramaz", "ozunu ittiham", "pis insan"] },
  { id: "concentration", group: "mood", label: "Fikri cəmləşdirmə və qərar vermə çətinliyi", kw: ["cemles", "diqqet", "qerar ver", "unutqan", "fikirlesem"] },
  { id: "suicidal", group: "mood", label: "Ölüm haqqında təkrarlanan fikirlər / intihar düşüncələri", kw: ["intihar", "olmek istey", "olum", "yasamaq istemir", "canima qiy"], alert: "risk" },

  // Mania
  { id: "elevated_mood", group: "mania", label: "Anormal dərəcədə yüksək, ekspansiv və ya əsəbi əhval", kw: ["cox yuksek ehval", "ifrat sevinc", "coskun", "euforiya"] },
  { id: "decreased_sleep_need", group: "mania", label: "Yuxuya ehtiyacın azalması (2-3 saat yuxu ilə dincəlmiş hiss etmə)", kw: ["yuxuya ehtiyac", "az yatir", "yatmadan"], alert: "mania" },
  { id: "grandiosity", group: "mania", label: "Özünü şişirtmə, qeyri-adi qabiliyyətlər hissi", kw: ["ozunu boyuk", "xususi qabiliyyet", "dahi", "qudret"], alert: "mania" },
  { id: "pressured_speech", group: "mania", label: "Təzyiqli, sürətli və dayandırılması çətin nitq", kw: ["cox danisir", "susmur", "surətli danis", "suretli danis"] },
  { id: "racing_thoughts", group: "mania", label: "Fikir uçuşu / düşüncələrin sürətlə axması", kw: ["fikir ucus", "dusunce sureti", "fikirler yarisir"] },
  { id: "risky_behavior", group: "mania", label: "Riskli davranış (həddindən artıq xərcləmə, düşünülməmiş qərarlar)", kw: ["riskli", "artiq xercle", "borc", "dusunmeden", "ehtiyatsiz"] },

  // Anxiety
  { id: "excessive_worry", group: "anxiety", label: "Müxtəlif mövzularda nəzarətsiz, davamlı həyəcan (narahatlıq)", kw: ["narahat", "heyecan", "nigaran", "stress", "qorxu keciri", "dusunub dayana"] },
  { id: "restlessness", group: "anxiety", label: "Gərginlik hissi, 'sərhəddə' olma", kw: ["gerginlik", "dayana bilmir", "sakitlesm", "eheb"] },
  { id: "muscle_tension", group: "anxiety", label: "Əzələ gərginliyi", kw: ["muskul", "ezele", "boyun agri", "baş agri"] },
  { id: "irritability", group: "anxiety", label: "Əsəbilik, tez özündən çıxma", kw: ["esebi", "sinir", "tez qizir", "hirsli"] },
  { id: "panic_attacks", group: "anxiety", label: "Gözlənilməz panik hücumlar (ürək döyünməsi, nəfəs darlığı, ölüm qorxusu)", kw: ["panik", "urek doyun", "nefes darliq", "boğul", "bogul", "hucum", "olecem"] },
  { id: "fear_of_attacks", group: "anxiety", label: "Yeni hücum qorxusu və ya bu səbəbdən davranış dəyişikliyi", kw: ["yeniden hucum", "hucum qorxu", "tek qalma", "kecirecem"] },
  { id: "social_fear", group: "anxiety", label: "Başqalarının qiymətləndirməsindən (rüsvay olmaqdan) güclü qorxu", kw: ["utan", "rusvay", "camaat", "qiymetlendir", "cixis", "ictimai", "insanlar onda"] },
  { id: "social_avoidance", group: "anxiety", label: "Sosial vəziyyətlərdən qaçınma", kw: ["qacinir", "gorusden", "insanlardan", "toplanti", "cixmir"] },
  { id: "specific_fear", group: "anxiety", label: "Konkret obyekt/situasiyadan (hündürlük, qan, uçuş, heyvan) həddindən artıq qorxu", kw: ["hundurluk", "ucus", "ilan", "it qorxu", "iynə", "iyne", "qapali", "fobiya"] },

  // OCD
  { id: "obsessions", group: "ocd", label: "Təkrarlanan, arzuolunmaz, narahatedici fikirlər / təsəvvürlər (obsessiyalar)", kw: ["obsess", "mecburi fikir", "ağlima", "aglima", "bulas", "mikrob", "yaddan cixmir"] },
  { id: "compulsions", group: "ocd", label: "Təkrarlanan ritual davranışlar (yoxlama, yuma, sayma, nizamlama)", kw: ["ritual", "yoxlay", "tekrar yu", "yuyur", "sayir", "nizamla", "kompulsi"] },
  { id: "time_consuming", group: "ocd", label: "Gündə 1 saatdan çox vaxt aparır / fəaliyyəti pozur", kw: ["saatlarla", "vaxt aparir", "cox vaxt"] },

  // Trauma
  { id: "trauma_exposure", group: "trauma", label: "Real/təhdid olunan ölüm, ağır zədə və ya zorakılığa məruz qalma", kw: ["travma", "muharibe", "qəza", "qeza", "zorakilik", "taciz", "tecavuz", "itki", "hadise"] },
  { id: "intrusive_memories", group: "trauma", label: "Təkrarlanan, istəmədən yaranan xatirələr", kw: ["xatire", "yadina dusur", "gozunun qabagina"] },
  { id: "nightmares", group: "trauma", label: "Travma ilə bağlı kabuslar", kw: ["kabus", "yuxuda gorur"] },
  { id: "flashbacks", group: "trauma", label: "Flashbek — hadisəni yenidən yaşayırmış kimi hiss", kw: ["flash", "yeniden yasa", "sanki yeniden"] },
  { id: "trauma_avoidance", group: "trauma", label: "Travmanı xatırladan yerlərdən/fikirlərdən qaçınma", kw: ["xatirladan", "danismaq istemir", "yerden qacin"] },
  { id: "hypervigilance", group: "trauma", label: "Həddindən artıq ayıqlıq (hipervigilans)", kw: ["ayiq", "tehlukeni gozle", "daim gozle", "arxasina baxir"] },
  { id: "startle", group: "trauma", label: "Gücləndirilmiş diksinmə reaksiyası", kw: ["diksin", "ürkür", "urkur", "sesden"] },
  { id: "numbing", group: "trauma", label: "Emosional küt olma, ayrılıq (dissosiasiya) hissi", kw: ["kut", "hec ne hiss", "uzaq", "ayrilma", "dissosia"] },

  // Attention
  { id: "inattention", group: "attention", label: "Diqqətin davamlı saxlanmaması, tapşırıqların yarımçıq qalması", kw: ["diqqetsiz", "yarimciq", "diqqeti dagin", "fikri dagin", "itirir"] },
  { id: "hyperactivity", group: "attention", label: "Hiperaktivlik: yerində dura bilməmə, həddindən artıq hərəkət", kw: ["hiperaktiv", "yerinde otur", "dolasir", "qurcalan"] },
  { id: "impulsivity", group: "attention", label: "İmpulsivlik: düşünmədən hərəkət, növbə gözləyə bilməmə", kw: ["impuls", "dusunmeden hereket", "novbe", "sozunu kes"] },
  { id: "disorganization", group: "attention", label: "Təşkilatçılıq problemi, unutqanlıq, vaxtı idarə edə bilməmə", kw: ["teskilat", "gec qal", "vaxti idare", "unudur", "daginiq"] },
  { id: "childhood_onset", group: "attention", label: "Simptomlar 12 yaşdan əvvəl mövcud olub", kw: ["usaqliqdan", "mekteb dovrunden", "kicikliyinden"] },

  // Psychosis
  { id: "hallucinations", group: "psychosis", label: "Hallüsinasiyalar (adətən eşitmə: səslər)", kw: ["ses esid", "ses gelir", "halusina", "gorunmeyen", "kimse danisir"], alert: "psychosis" },
  { id: "delusions", group: "psychosis", label: "Sayıqlama (iz sürülmə, təsir, xüsusi missiya və s.)", kw: ["iz surul", "izleyir", "zehərlen", "zeherlen", "sayiq", "mene zerer", "kimse kontrol"], alert: "psychosis" },
  { id: "disorganized_speech", group: "psychosis", label: "Dağınıq nitq və ya qeyri-mütəşəkkil davranış", kw: ["daginiq nitq", "mena yoxdur", "baglantisiz"] },
  { id: "negative_symptoms", group: "psychosis", label: "Neqativ simptomlar: emosional soyuqluq, nitqin kasadlığı, iradə azalması", kw: ["soyuq", "danismir", "iradesiz", "emosiyasiz"] },
  { id: "functional_decline", group: "psychosis", label: "İş/təhsil/özünə qulluq funksiyasında nəzərəçarpan enmə", kw: ["isden", "mektebden", "ozune baxm", "gigiyena", "funksiya"] },

  // Eating
  { id: "restricting", group: "eating", label: "Qida qəbulunun ciddi məhdudlaşdırılması", kw: ["yemir", "qida mehdud", "ac qal", "diyet"] },
  { id: "fear_weight_gain", group: "eating", label: "Çəki artımından güclü qorxu", kw: ["semir", "ceki artim", "kilo"] },
  { id: "body_image", group: "eating", label: "Bədən obrazının pozulması / özünüqiymətləndirmənin çəkidən asılılığı", kw: ["bedenini", "yagli gor", "aynada", "bedeni beyen"] },
  { id: "binge", group: "eating", label: "Nəzarətsiz həddindən artıq yemə epizodları", kw: ["nezaretsiz yey", "toyda", "tutma", "doyana qeder", "gizli yey"] },
  { id: "purging", group: "eating", label: "Kompensator davranış (qusma, işlədici, həddindən artıq idman)", kw: ["qusur", "qusma", "isledici", "idman edir"] },
  { id: "underweight", group: "eating", label: "Əhəmiyyətli dərəcədə aşağı bədən çəkisi", kw: ["arıq", "ariq", "cekisi az", "cox ariq"] },

  // Personality
  { id: "abandonment_fear", group: "personality", label: "Tərk edilmə qorxusu və buna qarşı çılğın səylər", kw: ["terk", "tek qalmaq", "ayrilma qorxu", "atilmaq"] },
  { id: "unstable_relations", group: "personality", label: "İdeallaşdırma ↔ dəyərsizləşdirmə ilə qeyri-sabit münasibətlər", kw: ["munasibet", "sevgili", "dostlari ile", "gah sever gah"] },
  { id: "identity_disturbance", group: "personality", label: "Qeyri-sabit özünüdərk / identiklik", kw: ["kim oldugunu", "ozunu tanimir", "kimlik", "identik"] },
  { id: "self_harm", group: "personality", label: "Təkrarlanan özünə zərər vurma və ya intihar jestləri", kw: ["ozune zerer", "kesir", "kesik", "yandir", "ozunu yarala"], alert: "risk" },
  { id: "emptiness", group: "personality", label: "Xroniki boşluq hissi", kw: ["bosluq", "bos hiss", "icimde bos"] },
  { id: "anger", group: "personality", label: "Qəzəbin nəzarətsiz partlayışları", kw: ["qezeb", "partla", "bagiris", "agresiv"] },
  { id: "affective_instability", group: "personality", label: "Saatlar ərzində dəyişən sürətli əhval dəyişkənliyi", kw: ["ehval deyis", "tez deyisen", "ani deyis"] },

  // Sleep
  { id: "insomnia_core", group: "sleep", label: "Yuxuya getmə / yuxunu saxlama / tezdən oyanma çətinliyi (həftədə ≥3 gecə)", kw: ["yuxu problem", "yuxuya gede", "gece oyan", "tezden oyan", "yuxusuzluq"] },
  { id: "daytime_impairment", group: "sleep", label: "Yuxu çatışmazlığı səbəbindən gündüz yorğunluğu və fəaliyyət pozuntusu", kw: ["gunduz yorgun", "gunduz mudur", "yuxulu"] },

  // Stressor
  { id: "identifiable_stressor", group: "mood", label: "Müəyyən edilə bilən stress amilindən (itki, boşanma, iş) sonra 3 ay ərzində başlayıb", kw: ["bosanma", "isden cixar", "itirdi", "kocdu", "ayrilig", "stres faktor", "xəstəlik teshis", "teshis"] },
];

export const symptomMap: Record<string, Symptom> = Object.fromEntries(symptoms.map((s) => [s.id, s]));

export function normalize(text: string): string {
  return text
    .replace(/İ/g, "i")
    .replace(/I/g, "i")
    .toLowerCase()
    .replace(/ə/g, "e")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ü/g, "u")
    .replace(/ç/g, "c")
    .replace(/ş/g, "s")
    .replace(/ğ/g, "g")
    .replace(/é/g, "e");
}

/** Sərbəst mətn şikayətindən ehtimal olunan simptomları tapır */
export function suggestFromText(text: string): string[] {
  const t = normalize(text);
  if (!t.trim()) return [];
  const found: string[] = [];
  for (const s of symptoms) {
    if (s.kw.some((k) => t.includes(normalize(k)))) found.push(s.id);
  }
  return found;
}
