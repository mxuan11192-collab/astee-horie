"use client";

import { PageHero } from "@/components/ui/PageHero";
import { useTranslations } from "next-intl";

interface TranslatedPageHeroProps {
  pageKey: "about" | "products" | "services" | "projects" | "news" | "gallery" | "careers" | "contact" | "privacy" | "terms";
  image?: string;
}

export function TranslatedPageHero({ pageKey, image }: TranslatedPageHeroProps) {
  const t = useTranslations(`pages.${pageKey}`);
  const tc = useTranslations("common");
  const tn = useTranslations("nav");

  return (
    <PageHero
      title={t("title")}
      description={t("description")}
      image={image}
      breadcrumb={[
        { label: tc("home"), href: "/" },
        { label: pageKey === "contact" ? tn("contact") : t("title") },
      ]}
    />
  );
}
