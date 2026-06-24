"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { useTranslations } from "next-intl";

export function IntroSection() {
  const t = useTranslations("home.intro");
  const tCompany = useTranslations("company");

  return (
    <section className="py-20" id="about">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="mx-auto max-w-4xl text-center">
            <span className="mb-3 inline-block rounded-full bg-primary/10 px-4 py-1 text-sm font-semibold text-primary">
              {t("subtitle")}
            </span>
            <h2 className="mb-6 text-3xl font-bold text-foreground md:text-4xl">
              {tCompany("name")}
            </h2>
            <p className="text-lg leading-relaxed text-muted">{tCompany("description")}</p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
