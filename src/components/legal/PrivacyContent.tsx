"use client";

import { company } from "@/lib/data";
import { useTranslations } from "next-intl";

export function PrivacyContent() {
  const t = useTranslations("privacy");

  return (
    <section className="py-20">
      <div className="container mx-auto max-w-3xl px-4">
        <p className="leading-relaxed text-muted">{t("content")}</p>
        <p className="mt-8 text-sm text-muted">
          {company.contact.email} · {company.contact.hotlineDisplay || company.contact.hotline}
        </p>
      </div>
    </section>
  );
}
