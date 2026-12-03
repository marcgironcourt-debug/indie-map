import Image from "next/image";
import Link from "next/link";
import { MarketingFooter, MarketingHeader, type MarketingLocale } from "./MarketingChrome";
import StoreBadges from "./StoreBadges";

type Audience = "personal" | "professional";

const copy = {
  fr: {
    personal: {
      eyebrow: "POUR LES VISITEURS",
      title: "Trouve des adresses qui ont quelque chose à raconter.",
      intro: "Indie Map t’aide à repérer des lieux indépendants et à garder le fil de tes découvertes, dans ta ville comme en voyage.",
      primary: "Télécharger l’application",
      first: "Découvrir",
      firstBody: "Parcours les lieux sur la carte, cherche une adresse ou laisse-toi guider par une envie.",
      second: "Garder",
      secondBody: "Avec un compte, enregistre tes lieux favoris et retrouve-les dans ton espace personnel.",
      third: "Partager",
      thirdBody: "Compose des listes de lieux et partage-les avec les personnes avec qui tu veux sortir.",
      noteTitle: "L’espace personnel est dans l’application.",
      noteBody: "Crée un compte Indie Map pour enregistrer tes lieux, tes notes et tes listes. Le site te permet de découvrir le projet et d’accéder à la carte.",
      app: "Télécharger l’application",
      other: "Découvrir le projet",
    },
    professional: {
      eyebrow: "POUR LES PROFESSIONNELS",
      title: "Donner de la visibilité aux lieux qui font vivre leur territoire.",
      intro: "Indie Map aide les visiteurs à repérer des commerces et initiatives indépendantes. Les lieux sont présentés avec des informations pratiques et ce qui les ancre dans leur environnement.",
      primary: "Nous contacter",
      first: "Présenter votre lieu",
      firstBody: "Une fiche claire rend visibles votre activité, votre démarche et les informations utiles avant une visite.",
      second: "Vérifier les informations",
      secondBody: "Un professionnel peut demander l’accès à la fiche de son établissement pour vérifier ou proposer des changements.",
      third: "Suivre sa présence",
      thirdBody: "L’espace professionnel donne accès aux outils disponibles pour les établissements associés à Indie Map.",
      noteTitle: "Un même compte Indie Map.",
      noteBody: "L’accès professionnel se fait avec un compte Indie Map, une fois votre établissement associé. Pour en savoir plus sur le référencement ou l’accès à votre fiche, écrivez-nous.",
      app: "Contacter Indie Map",
      other: "Découvrir Indie Map",
    },
  },
  en: {
    personal: {
      eyebrow: "FOR VISITORS",
      title: "Find places with a story to tell.",
      intro: "Indie Map helps you find independent places and keep track of your discoveries, at home or while travelling.",
      primary: "Get the app",
      first: "Discover",
      firstBody: "Browse places on the map, search for an address or follow a mood.",
      second: "Save",
      secondBody: "With an account, save your favourite places and find them in your personal space.",
      third: "Share",
      thirdBody: "Create lists of places and share them with the people you want to explore with.",
      noteTitle: "Your personal space lives in the app.",
      noteBody: "Create an Indie Map account to save places, notes and lists. The website introduces the project and gives you access to the map.",
      app: "Contact Indie Map",
      other: "Discover the project",
    },
    professional: {
      eyebrow: "FOR INDEPENDENT PLACES",
      title: "Bring attention to the places that make a community.",
      intro: "Indie Map helps visitors find independent businesses and initiatives. Each place is presented with practical details and its connection to the local community.",
      primary: "Contact us",
      first: "Present your place",
      firstBody: "A clear profile helps people understand what you do, your approach and the details they need before visiting.",
      second: "Check your information",
      secondBody: "Professionals can request access to their place profile to review its details or suggest changes.",
      third: "Manage your presence",
      thirdBody: "The professional space provides the tools available to places associated with Indie Map.",
      noteTitle: "One Indie Map account.",
      noteBody: "Professional access uses an Indie Map account, once your place is associated with it. To ask about being listed or accessing your profile, get in touch.",
      app: "Contact Indie Map",
      other: "Discover Indie Map",
    },
  },
} satisfies Record<MarketingLocale, Record<Audience, {
  eyebrow: string; title: string; intro: string; primary: string; first: string; firstBody: string; second: string; secondBody: string; third: string; thirdBody: string; noteTitle: string; noteBody: string; app: string; other: string;
}>>;

export default function AudienceLanding({ locale, audience }: { locale: MarketingLocale; audience: Audience }) {
  const isFr = locale === "fr";
  const t = copy[locale][audience];
  const isProfessional = audience === "professional";
  const image = isProfessional ? "/places/la-textilerie-panorama.webp" : "/panoramas/cantine-champ-libre.webp";
  const imageAlt = isProfessional
    ? isFr ? "La Textilerie, lieu indépendant à Paris" : "La Textilerie, an independent place in Paris"
    : isFr ? "La cantine Champ Libre à Paris" : "La cantine Champ Libre in Paris";
  const primaryHref = isProfessional ? "mailto:contact@indie-map.com" : "#telechargement";

  return (
    <main lang={locale} className="h-[100dvh] overflow-y-auto overscroll-y-contain bg-[#10120f] text-[#f1efe8]">
      <MarketingHeader locale={locale} />
      <section className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-12 lg:py-20">
        <div className="max-w-[650px]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d38965]">{t.eyebrow}</p>
          <h1 className="mt-6 font-serif text-[clamp(3rem,6.5vw,6rem)] font-normal leading-[0.97] tracking-[-0.055em]">{t.title}</h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#b8bdb4]">{t.intro}</p>
          <a href={primaryHref} className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[#71884b] px-6 text-sm font-semibold text-[#10120f] transition-colors hover:bg-[#879b62]">{t.primary}</a>
          {!isProfessional ? <div id="telechargement" className="mt-10 scroll-mt-8 border-t border-white/15 pt-5"><p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#a9b0a4]">{isFr ? "Disponible sur mobile" : "Available on mobile"}</p><StoreBadges locale={locale} /></div> : null}
        </div>
        <figure>
          <div className="relative aspect-[1.12] overflow-hidden bg-[#252b24]"><Image src={image} alt={imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" /></div>
          <figcaption className="mt-3 border-b border-white/15 pb-3 font-serif text-xl text-[#edece4]">{isProfessional ? "La Textilerie" : "La cantine Champ Libre"}<span className="ml-3 font-sans text-sm text-[#a9b0a4]">· Paris</span></figcaption>
        </figure>
      </section>

      <section className="bg-[#1a201a] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-8 border-b border-white/15 pb-8 sm:grid-cols-3 sm:gap-8">
            {[[t.first, t.firstBody], [t.second, t.secondBody], [t.third, t.thirdBody]].map(([title, body]) => (
              <article key={title} className="border-t border-white/20 pt-5"><span aria-hidden="true" className="block h-[2px] w-9 bg-[#d38965]" /><h2 className="mt-5 font-serif text-3xl font-normal">{title}</h2><p className="mt-3 text-base leading-7 text-[#b8bdb4]">{body}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto grid max-w-[1440px] gap-8 sm:grid-cols-[0.7fr_1.3fr] sm:gap-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d38965]">{isProfessional ? (isFr ? "L’accès professionnel" : "Professional access") : (isFr ? "Ton espace personnel" : "Your personal space")}</p>
          <div className="border-t border-white/15 pt-5">
            <h2 className="font-serif text-3xl font-normal tracking-[-0.03em] sm:text-4xl">{t.noteTitle}</h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-[#b8bdb4]">{t.noteBody}</p>
            <div className="mt-7 flex flex-wrap gap-x-7 gap-y-4">
              {isProfessional ? <a href="mailto:contact@indie-map.com" className="border-b border-white/40 pb-1 text-sm font-semibold text-[#edece4] hover:border-[#d38965] hover:text-[#d38965]">{t.app}</a> : <a href="#telechargement" className="border-b border-white/40 pb-1 text-sm font-semibold text-[#edece4] hover:border-[#d38965] hover:text-[#d38965]">{t.app}</a>}
              <Link href={`/${locale}/indie-map`} className="border-b border-white/40 pb-1 text-sm font-semibold text-[#edece4] hover:border-[#d38965] hover:text-[#d38965]">{t.other}</Link>
            </div>
          </div>
        </div>
      </section>
      <MarketingFooter locale={locale} />
    </main>
  );
}
