import type { Metadata } from "next";
import { notFound } from "next/navigation";
import IndieMapLanding from "@/components/landing/IndieMapLanding";
import { locales } from "../../../../i18n";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "fr" && locale !== "en") return {};

  return locale === "fr"
    ? {
        title: "Indie Map — la carte pour consommer local",
        description:
          "Découvre les commerces, producteurs, artisans et initiatives locales qui font vivre ton territoire. Consomme local, où que tu sois.",
        alternates: { canonical: "/fr/indie-map", languages: { fr: "/fr/indie-map", en: "/en/indie-map" } },
      }
    : {
        title: "Indie Map — discover local places",
        description:
          "Discover local shops, producers, makers and initiatives that bring your community to life. Choose local, wherever you are.",
        alternates: { canonical: "/en/indie-map", languages: { fr: "/fr/indie-map", en: "/en/indie-map" } },
      };
}

export default async function IndieMapLandingPage({ params }: Props) {
  const { locale } = await params;
  if (locale !== "fr" && locale !== "en") notFound();
  return <IndieMapLanding locale={locale} />;
}
