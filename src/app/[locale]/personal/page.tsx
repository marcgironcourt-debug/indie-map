import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AudienceLanding from "@/components/landing/AudienceLanding";
import type { MarketingLocale } from "@/components/landing/MarketingChrome";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "fr" && locale !== "en") return {};
  return locale === "fr"
    ? { title: "Pour les visiteurs — Indie Map", description: "Découvrez les lieux indépendants et organisez vos favoris avec Indie Map." }
    : { title: "For visitors — Indie Map", description: "Discover independent places and organise your favourites with Indie Map." };
}

export default async function PersonalSpacePage({ params }: Props) {
  const { locale } = await params;
  if (locale !== "fr" && locale !== "en") notFound();
  return <AudienceLanding locale={locale as MarketingLocale} audience="personal" />;
}
