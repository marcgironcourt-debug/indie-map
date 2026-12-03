import Image from "next/image";
import Link from "next/link";
import { MarketingFooter, MarketingHeader, type MarketingLocale } from "./MarketingChrome";
import StoreBadges from "./StoreBadges";

const places = [
  { id: "98ce3443-2512-4285-9b47-535d2a369cb4", name: "La Textilerie", fr: "Mode · Paris 10e", en: "Fashion · Paris 10th", image: "/places/la-textilerie-panorama.webp" },
  { id: "2bc1b740-220b-41dc-8a5e-9ea28bb5030f", name: "La Recyclerie", fr: "Lieu de vie · Paris 18e", en: "Community space · Paris 18th", image: "/panoramas/recyclerie.webp" },
  { id: "05c0dd83-1520-4924-9abc-b53f44298fc0", name: "La Récolte – Batignolles", fr: "Épicerie · Paris 17e", en: "Grocery · Paris 17th", image: "/downloads_webp/larecolteparis.webp" },
];

const content = {
  fr: {
    navMap: "Télécharger l’application",
    eyebrow: "LA CARTE POUR CONSOMMER LOCAL",
    title: "Découvre les lieux locaux qui font vivre ton territoire.",
    intro: "Indie Map aide à repérer les commerces, producteurs, artisans et initiatives locales qui font vivre leur territoire. L’application donne envie de consommer local, partout où l’on se trouve.",
    concept: "L’intention",
    conceptTitle: "Repérer les lieux qui font vivre l’économie locale.",
    conceptText: "Indie Map met en lumière les commerces, producteurs, artisans, cafés et initiatives qui font vivre leur quartier ou leur région. En les rendant plus faciles à trouver, l’application encourage chacun à consommer local et à soutenir les personnes et les savoir-faire près de chez soi.",
    points: [
      ["Ancrés dans leur territoire", "Des lieux indépendants, des savoir-faire et des initiatives locales."],
      ["Présentés avec soin", "Une fiche claire pour comprendre le lieu et préparer sa visite."],
      ["Du local, partout", "Une sélection qui grandit ville après ville pour faire découvrir les commerces et initiatives locales, où que l’on soit."],
    ],
    paris: "Quelques lieux",
    parisTitle: "Des lieux à découvrir, près de chez soi.",
    parisText: "Quelques adresses déjà référencées. La sélection continue de grandir et a vocation à couvrir bien d’autres villes et régions.",
    visitors: "Pour les visiteurs",
    visitorsTitle: "Garde une trace des lieux qui te plaisent.",
    visitorsText: "Découvre des adresses, enregistre tes favoris et partage des listes avec tes proches depuis ton espace personnel.",
    professionals: "Pour les professionnels",
    professionalsTitle: "Faites connaître le lieu que vous faites vivre.",
    professionalsText: "Présentez votre activité, vérifiez les informations de votre fiche et découvrez l’espace professionnel Indie Map.",
    next: "En préparation",
    nextTitle: "Des parcours et des événements à découvrir.",
    nextText: "Nous voulons tester de nouvelles façons de découvrir plusieurs lieux au cours d’une sortie. Ces formats sont encore en préparation.",
    faq: "Questions fréquentes",
    questions: [
      ["Quels lieux sont référencés ?", "Des cafés, restaurants, ateliers, fermes, marchés, librairies et commerces ayant un lien concret avec leur environnement local."],
      ["Comment proposer une adresse ?", "Tu peux envoyer une suggestion depuis l’application. Elle est examinée avant d’être ajoutée à la carte."],
      ["La carte couvre-t-elle toute la France ?", "La sélection s’étoffe progressivement. L’ambition est de faire découvrir et soutenir les commerces et initiatives locales partout, ville après ville."],
    ],
    finalTitle: "La ville a plus d’histoires à raconter.",
    finalLink: "Télécharger Indie Map",
  },
  en: {
    navMap: "Get the app",
    eyebrow: "THE MAP FOR SHOPPING LOCAL",
    title: "Discover the local places that bring your community to life.",
    intro: "Indie Map helps people find local shops, producers, makers and initiatives that bring their communities to life. The app makes it easier to choose local, wherever you are.",
    concept: "The idea",
    conceptTitle: "Find the places that keep local life thriving.",
    conceptText: "Indie Map highlights the shops, producers, makers, cafés and initiatives that bring a neighbourhood or region to life. By making them easier to find, the app encourages people to shop locally and support the people and skills close to home.",
    points: [
      ["Rooted in place", "Independent places, local skills and community initiatives."],
      ["Presented with care", "A clear profile to understand a place and plan a visit."],
      ["Local, wherever you are", "A growing selection that helps people discover local shops and initiatives, city by city."],
    ],
    paris: "A few places",
    parisTitle: "Places to discover, close to home.",
    parisText: "A few places already listed. The selection keeps growing, with the ambition to reach more cities and regions.",
    visitors: "For visitors",
    visitorsTitle: "Keep track of the places you love.",
    visitorsText: "Discover local places, save favourites and share lists with friends from your personal space.",
    professionals: "For independent places",
    professionalsTitle: "Help people discover the place you bring to life.",
    professionalsText: "Present your business, check your place details and learn about the Indie Map professional space.",
    next: "In the works",
    nextTitle: "Walks and events to discover.",
    nextText: "We want to test new ways to discover several places in one outing. These formats are still in preparation.",
    faq: "Frequently asked questions",
    questions: [
      ["What kind of places are listed?", "Cafés, restaurants, workshops, farms, markets, bookshops and businesses with a real connection to their local community."],
      ["How can I suggest a place?", "You can submit a suggestion from the app. It is reviewed before being added to the map."],
      ["Does the map cover all of France?", "The selection is expanding gradually, with the ambition of featuring and supporting local shops and initiatives everywhere, city by city."],
    ],
    finalTitle: "There are more stories to find in the city.",
    finalLink: "Get Indie Map",
  },
} satisfies Record<MarketingLocale, {
  navMap: string; eyebrow: string; title: string; intro: string; concept: string; conceptTitle: string; conceptText: string;
  points: string[][]; paris: string; parisTitle: string; parisText: string; visitors: string; visitorsTitle: string; visitorsText: string;
  professionals: string; professionalsTitle: string; professionalsText: string; next: string; nextTitle: string; nextText: string; faq: string; questions: string[][]; finalTitle: string; finalLink: string;
}>;

export default function IndieMapLanding({ locale }: { locale: MarketingLocale }) {
  const isFr = locale === "fr";
  const t = content[locale];

  return (
    <main lang={locale} className="h-[100dvh] overflow-y-auto overscroll-y-contain bg-[#10120f] text-[#f1efe8]">
      <MarketingHeader locale={locale} />

      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[980px] text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d38965]">{t.eyebrow}</p>
          <h1 className="mx-auto mt-6 max-w-[900px] font-serif text-[clamp(3.25rem,7vw,6.25rem)] font-normal leading-[0.96] tracking-[-0.055em] text-[#f1efe8]">{t.title}</h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-[#b8bdb4]">{t.intro}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
            <Link href="#telechargement" className="inline-flex min-h-12 items-center rounded-full bg-[#71884b] px-6 text-sm font-semibold text-[#10120f] transition-colors hover:bg-[#879b62]">{t.navMap}</Link>
            <a href="#concept" className="border-b border-white/40 pb-1 text-sm font-semibold text-[#edece4] transition-colors hover:border-[#d38965] hover:text-[#d38965]">{isFr ? "Comprendre le projet" : "Discover the idea"}</a>
          </div>
        </div>
      </section>

      <section id="concept" className="scroll-mt-8 bg-[#1a201a] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d38965]">{t.concept}</p>
            <h2 className="mt-5 max-w-xl font-serif text-4xl font-normal leading-[1.04] tracking-[-0.04em] sm:text-5xl">{t.conceptTitle}</h2>
          </div>
          <div>
            <p className="max-w-3xl text-lg leading-8 text-[#b8bdb4]">{t.conceptText}</p>
            <div className="mt-9 border-t border-white/15">
              {t.points.map(([title, body]) => (
                <article key={title} className="grid gap-2 border-b border-white/15 py-5 sm:grid-cols-[0.7fr_1.3fr] sm:gap-8">
                  <h3 className="font-serif text-2xl font-normal text-[#edece4]">{title}</h3>
                  <p className="text-base leading-7 text-[#b0b6ac]">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="paris" className="scroll-mt-8 px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-5 border-b border-white/15 pb-8 sm:grid-cols-[0.75fr_1.25fr] sm:items-end">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d38965]">{t.paris}</p>
            <div>
              <h2 className="font-serif text-4xl font-normal leading-tight tracking-[-0.04em] sm:text-5xl">{t.parisTitle}</h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[#b8bdb4]">{t.parisText}</p>
            </div>
          </div>
          <div className="mt-8 grid gap-x-6 gap-y-9 md:grid-cols-3">
            {places.map((place) => (
              <article key={place.id} className="group">
                <div className="relative aspect-[1.42] overflow-hidden bg-[#252b24]">
                  <Image src={place.image} alt={place.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.035]" />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-white/15 pb-3">
                  <h3 className="font-serif text-2xl font-normal text-[#edece4]">{place.name}</h3>
                </div>
                <p className="mt-2 text-sm text-[#a9b0a4]">{isFr ? place.fr : place.en}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-2">
        <article id="telechargement" className="scroll-mt-8 bg-[#182019] px-5 py-14 text-[#edece4] sm:px-8 sm:py-20 lg:px-12">
          <div className="mx-auto max-w-[600px] lg:ml-auto lg:mr-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d38965]">{t.visitors}</p>
            <h2 className="mt-5 font-serif text-4xl font-normal leading-[1.04] tracking-[-0.04em] sm:text-5xl">{t.visitorsTitle}</h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-[#b8bdb4]">{t.visitorsText}</p>
            <div className="mt-8"><StoreBadges locale={locale} /></div>
          </div>
        </article>
        <article className="bg-[#222820] px-5 py-14 text-[#edece4] sm:px-8 sm:py-20 lg:px-12">
          <div className="mx-auto max-w-[600px] lg:ml-12 lg:mr-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d38965]">{t.professionals}</p>
            <h2 className="mt-5 font-serif text-4xl font-normal leading-[1.04] tracking-[-0.04em] sm:text-5xl">{t.professionalsTitle}</h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-[#b8bdb4]">{t.professionalsText}</p>
            <div className="mt-8"><StoreBadges locale={locale} /></div>
          </div>
        </article>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto grid max-w-[1440px] gap-6 border-y border-white/15 py-8 sm:grid-cols-[0.7fr_1.3fr] sm:gap-10 sm:py-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d38965]">{t.next}</p>
          <div><h2 className="font-serif text-3xl font-normal tracking-[-0.03em] sm:text-4xl">{t.nextTitle}</h2><p className="mt-4 max-w-2xl text-base leading-7 text-[#b8bdb4]">{t.nextText}</p></div>
        </div>
      </section>

      <section className="bg-[#141814] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d38965]">{t.faq}</p><h2 className="mt-4 font-serif text-4xl font-normal tracking-[-0.04em]">{isFr ? "Quelques repères." : "A few useful details."}</h2></div>
          <div className="divide-y divide-white/15 border-y border-white/15">
            {t.questions.map(([question, answer]) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-serif text-xl text-[#edece4]"><span>{question}</span><span aria-hidden="true" className="text-2xl font-light text-[#d38965]">+</span></summary><p className="max-w-3xl pt-3 text-base leading-7 text-[#b8bdb4]">{answer}</p></details>)}
          </div>
        </div>
      </section>

      <section className="bg-[#1c211b] px-5 py-16 text-center sm:px-8 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d38965]">INDIE MAP</p>
        <h2 className="mx-auto mt-4 max-w-3xl font-serif text-4xl font-normal leading-tight tracking-[-0.04em] sm:text-5xl">{t.finalTitle}</h2>
        <Link href="#telechargement" className="mt-7 inline-flex min-h-12 items-center rounded-full bg-[#71884b] px-6 text-sm font-semibold text-[#10120f] transition-colors hover:bg-[#879b62]">{t.finalLink}</Link>
      </section>

      <MarketingFooter locale={locale} />
    </main>
  );
}
