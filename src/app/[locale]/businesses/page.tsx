import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AudienceLanding from "@/components/landing/AudienceLanding";
import type { MarketingLocale } from "@/components/landing/MarketingChrome";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "fr" && locale !== "en") return {};
  return locale === "fr"
    ? { title: "Professionnels — Indie Map", description: "Découvrez comment Indie Map met en lumière les lieux indépendants et comment gérer votre fiche." }
    : { title: "For independent places — Indie Map", description: "Learn how Indie Map helps people discover independent places and how to manage a place profile." };
}

export default async function BusinessesPage({ params }: Props) {
  const { locale } = await params;
  if (locale !== "fr" && locale !== "en") notFound();
  return <AudienceLanding locale={locale as MarketingLocale} audience="professional" />;
}
