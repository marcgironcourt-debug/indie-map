import Link from "next/link";

export type MarketingLocale = "fr" | "en";

export function personalPagePath(locale: MarketingLocale) {
  return locale === "fr" ? "/fr/espace-personnel" : "/en/personal";
}

export function professionalPagePath(locale: MarketingLocale) {
  return locale === "fr" ? "/fr/professionnels" : "/en/businesses";
}

export function MarketingHeader({ locale }: { locale: MarketingLocale }) {
  const isFr = locale === "fr";

  return (
    <header className="border-b border-white/10 bg-[#10120f]">
      <div className="relative mx-auto flex min-h-[76px] max-w-[1440px] items-center justify-center px-5 sm:px-8 lg:px-12">
        <Link href={`/${locale}/indie-map`} className="inline-flex flex-col items-center justify-center leading-none" aria-label="Indie Map, Back To Local, accueil">
          <span className="text-[22px] font-semibold tracking-tight text-[#f1efe8]">Indie Map</span>
          <span className="-mt-0.5 inline-block -rotate-2 text-[13px] italic tracking-[0.13em] text-[#5C6E3B]">Back To Local</span>
        </Link>

        <div className="absolute right-5 flex shrink-0 items-center gap-4 sm:right-8 lg:right-12">
          <Link href={`/${locale === "fr" ? "en" : "fr"}/indie-map`} className="text-xs font-semibold tracking-[0.16em] text-white/65 hover:text-[#d38965]" aria-label={isFr ? "Switch to English" : "Passer en français"}>
            {isFr ? "EN" : "FR"}
          </Link>
        </div>
      </div>
    </header>
  );
}

export function MarketingFooter({ locale }: { locale: MarketingLocale }) {
  const isFr = locale === "fr";
  return (
    <footer className="bg-[#090c0a] px-5 py-9 text-white/70 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link href={`/${locale}/indie-map`} className="font-serif text-2xl text-white">Indie Map</Link>
          <p className="mt-2 text-sm">{isFr ? "Une carte indépendante, construite ville après ville." : "An independent map, built city by city."}</p>
        </div>
        <nav aria-label={isFr ? "Liens de pied de page" : "Footer links"} className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <Link href={`/${locale}/a-propos`} className="hover:text-white">{isFr ? "À propos" : "About"}</Link>
          <Link href={`/${locale}/privacy`} className="hover:text-white">{isFr ? "Confidentialité" : "Privacy"}</Link>
          <a href="mailto:contact@indie-map.com" className="hover:text-white">Contact</a>
        </nav>
      </div>
      <div className="mx-auto mt-7 max-w-[1440px] border-t border-white/10 pt-5 text-xs text-white/45">© {new Date().getFullYear()} Indie Map</div>
    </footer>
  );
}
