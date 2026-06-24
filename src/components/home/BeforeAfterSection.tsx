"use client";

import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useTranslations } from "next-intl";

export function BeforeAfterSection() {
  const t = useTranslations("home.beforeAfter");
  const tc = useTranslations("common");

  return (
    <section className="bg-surface py-20" id="before-after">
      <div className="container mx-auto px-4">
        <SectionTitle subtitle={t("subtitle")} title={t("title")} description={t("description")} />
        <AnimatedSection>
          <BeforeAfterSlider
            beforeSrc="/images/catalogue/slide-05/hero.png"
            afterSrc="/images/catalogue/slide-05/01.png"
            beforeLabel={tc("before")}
            afterLabel={tc("after")}
          />
        </AnimatedSection>
      </div>
    </section>
  );
}
