"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { whyChooseUs as whyIcons } from "@/lib/data";
import { useTranslations } from "next-intl";

export function WhyChooseUs() {
  const t = useTranslations("home.whyUs");
  const items = useTranslations().raw("whyChooseUs") as { title: string; description: string }[];

  return (
    <section className="bg-surface py-20">
      <div className="container mx-auto px-4">
        <SectionTitle subtitle={t("subtitle")} title={t("title")} description={t("description")} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <AnimatedSection key={item.title} delay={i * 0.08}>
              <div className="group rounded-2xl bg-white p-8 shadow-md transition-all hover:-translate-y-1 hover:shadow-xl dark:bg-gray-800">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <DynamicIcon name={whyIcons[i]?.icon ?? "Sparkles"} className="h-7 w-7" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-foreground">{item.title}</h3>
                <p className="text-sm text-muted">{item.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
