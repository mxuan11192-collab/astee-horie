"use client";

import { useTranslations } from "next-intl";

export function TermsContent() {
  const t = useTranslations("terms");

  return (
    <section className="py-20">
      <div className="container mx-auto max-w-3xl px-4">
        <p className="leading-relaxed text-muted">{t("content")}</p>
      </div>
    </section>
  );
}
