"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { TranslatedPageHero } from "@/components/ui/TranslatedPageHero";
import { useTranslations } from "next-intl";
import Image from "next/image";

const CORE_ICONS = ["Sparkles", "Wrench", "ShieldCheck", "Feather"];

export function AboutPageContent() {
  const tp = useTranslations("pages.about");
  const tCompany = useTranslations("company");
  const coreValues = useTranslations().raw("coreValues") as { title: string; description: string }[];
  const advantages = tp.raw("advantages") as string[];

  return (
    <>
      <TranslatedPageHero pageKey="about" image="/images/catalogue/slide-03/hero.png" />

      <section className="catalogue-quote-section py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 flex flex-col gap-3 md:mb-14 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                  {tp("subtitle")}
                </p>
                <h2 className="catalogue-quote-title mt-2 text-3xl font-semibold md:text-4xl lg:text-5xl">
                  {tp("pageHeading")}
                </h2>
              </div>
              <p className="catalogue-quote-title text-right text-2xl font-semibold text-primary-dark/70 md:text-3xl">
                {tp("aboutUsHeading")}
              </p>
            </div>

            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
              <div className="space-y-5 text-base leading-relaxed text-foreground md:text-lg">
                <p>{tp("introP1")}</p>
                <p>{tp("introP2")}</p>
                <p>{tp("introP3")}</p>
              </div>
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-border/60">
                <Image
                  src="/images/catalogue/slide-03/hero.png"
                  alt={tCompany("name")}
                  fill
                  unoptimized
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="relative order-2 aspect-[5/4] overflow-hidden rounded-2xl shadow-xl ring-1 ring-border/60 lg:order-1">
              <Image
                src="/images/contact/renovation-showcase.png"
                alt={tp("productHighlightTitle")}
                fill
                unoptimized
                className="object-cover"
              />
            </div>
            <AnimatedSection className="order-1 lg:order-2">
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                {tCompany("productLine")}
              </span>
              <h3 className="catalogue-quote-title mt-4 text-2xl font-semibold md:text-3xl">
                {tp("productHighlightTitle")}
              </h3>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-foreground md:text-lg">
                <p>{tp("productHighlightP1")}</p>
                <p>{tp("productHighlightP2")}</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <SectionTitle subtitle={tp("advantagesTitle")} title={tp("advantagesTitle")} />
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {advantages.map((item, i) => (
                <AnimatedSection key={item} delay={i * 0.08}>
                  <div className="flex h-full gap-4 rounded-2xl border border-border/80 bg-white/70 p-5 shadow-sm backdrop-blur-sm transition hover:border-primary/30 hover:shadow-md dark:bg-gray-800/80">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/20 text-primary">
                      <DynamicIcon name="Check" className="h-5 w-5" />
                    </div>
                    <p className="text-sm leading-relaxed text-foreground md:text-base">{item}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-br from-primary-dark to-primary px-8 py-10 text-center shadow-xl md:px-12 md:py-14">
            <p className="font-serif text-lg font-medium leading-relaxed text-white md:text-xl lg:text-2xl">
              {tp("closingTagline")}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-2">
          <AnimatedSection>
            <span className="text-sm font-semibold uppercase text-primary">{tp("visionTitle")}</span>
            <p className="mt-2 text-xl leading-relaxed text-foreground">{tCompany("vision")}</p>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <span className="text-sm font-semibold uppercase text-primary">{tp("missionTitle")}</span>
            <p className="mt-2 text-xl leading-relaxed text-foreground">{tCompany("mission")}</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <SectionTitle subtitle={tp("valuesTitle")} title={tp("valuesTitle")} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((value, i) => (
              <AnimatedSection key={value.title} delay={i * 0.1}>
                <div className="rounded-2xl bg-white p-6 text-center shadow-lg dark:bg-gray-800">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <DynamicIcon name={CORE_ICONS[i] ?? "Sparkles"} className="h-7 w-7" />
                  </div>
                  <h3 className="font-bold">{value.title}</h3>
                  <p className="mt-2 text-sm text-muted">{value.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
