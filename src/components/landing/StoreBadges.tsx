import Image from "next/image";
import type { MarketingLocale } from "./MarketingChrome";

export default function StoreBadges({ locale }: { locale: MarketingLocale }) {
  const isFr = locale === "fr";
  const appStoreUrl = isFr
    ? "https://apps.apple.com/fr/app/indie-map-back-to-local/id6761104779?l=fr"
    : "https://apps.apple.com/us/app/indie-map-back-to-local/id6761104779?l=en";
  const googlePlayUrl = `https://play.google.com/store/apps/details?id=com.indiemap.app&hl=${isFr ? "fr" : "en"}`;

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
      <a href={appStoreUrl} target="_blank" rel="noopener noreferrer" aria-label={isFr ? "Télécharger Indie Map sur l’App Store" : "Download Indie Map on the App Store"} className="inline-flex focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d38965]">
        <Image src={isFr ? "/store-badges/app-store-fr.svg" : "/store-badges/app-store-en.svg"} alt={isFr ? "Télécharger sur l’App Store" : "Download on the App Store"} width={250} height={83} className="h-[58px] w-auto" />
      </a>
      <a href={googlePlayUrl} target="_blank" rel="noopener noreferrer" aria-label={isFr ? "Télécharger Indie Map sur Google Play" : "Get Indie Map on Google Play"} className="inline-flex focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d38965]">
        <Image src={isFr ? "/store-badges/google-play-fr.png" : "/store-badges/google-play-en.png"} alt={isFr ? "Disponible sur Google Play" : "Get it on Google Play"} width={646} height={250} className="h-[58px] w-auto" />
      </a>
    </div>
  );
}
