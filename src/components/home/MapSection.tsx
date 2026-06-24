"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { company } from "@/lib/data";
import { useTranslations } from "next-intl";

export function MapSection() {
  const t = useTranslations("home.map");
  const tp = useTranslations("pages.contact");

  return (
    <section className="bg-surface py-16 md:py-20">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <h3 className="catalogue-quote-title mb-8 text-center text-2xl font-semibold md:text-3xl">
            {t("title")}
          </h3>
          <div className="overflow-hidden rounded-2xl shadow-xl ring-1 ring-border/60">
            <iframe
              src={company.contact.mapEmbed}
              width="100%"
              height="560"
              className="block w-full min-h-[420px] md:min-h-[560px]"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={tp("mapTitle")}
            />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
