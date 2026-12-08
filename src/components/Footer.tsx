import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="no-print relative mt-24 bg-deep text-ivory/80">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/60">
            DSM-5-TR və beynəlxalq klinik təlimatlara (APA, NICE, CANMAT, VA/DoD, WHO mhGAP) əsaslanan, psixoloqlar üçün klinik qərar dəstəyi platforması.
          </p>
        </div>
        <div>
          <p className="eyebrow !text-gold">Platforma</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/diagnostika" className="hover:text-white">Diaqnostik köməkçi</Link></li>
            <li><Link href="/diaqnozlar" className="hover:text-white">Diaqnoz kitabxanası</Link></li>
            <li><Link href="/dermanlar" className="hover:text-white">Dərman bələdçisi</Link></li>
            <li><Link href="/terapiyalar" className="hover:text-white">Terapiya üsulları</Link></li>
            <li><Link href="/qeydler" className="hover:text-white">Klinik qeydlər</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow !text-gold">Metodologiya</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/metodologiya" className="hover:text-white">Mənbələr və yanaşma</Link></li>
            <li><Link href="/metodologiya#mehdudiyyetler" className="hover:text-white">Məhdudiyyətlər</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs leading-relaxed text-ivory/50 sm:px-8">
          Vacib: Bu platforma yalnız ixtisaslı mütəxəssislər üçün köməkçi vasitədir və diaqnoz qoymağı, həkim təyinatını və ya klinik mühakiməni əvəz etmir. Dərman təyinatı yalnız lisenziyalı həkim (psixiatr) tərəfindən həyata keçirilir. DSM-5-TR APA-nın ticarət nişanıdır; burada meyarlar xülasə və öz sözlərimizlə verilir.
        </p>
      </div>
    </footer>
  );
}
