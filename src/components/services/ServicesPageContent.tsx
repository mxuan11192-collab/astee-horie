"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { TranslatedPageHero } from "@/components/ui/TranslatedPageHero";
import { useTranslatedServices } from "@/lib/i18n-content";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import Image from "next/image";

export function ServicesPageContent() {
  const tc = useTranslations("common");
  const services = useTranslatedServices();

  return (
    <>
      <TranslatedPageHero
        pageKey="services"
        image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&h=600&fit=crop"
      />
      <section className="py-20">
        <div className="container mx-auto space-y-20 px-4">
          {services.map((service, i) => (
            <AnimatedSection key={service.id} delay={i * 0.1}>
              <div className={`grid items-center gap-10 lg:grid-cols-2`}>
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative h-80 overflow-hidden rounded-2xl bg-surface">
                    <Image
                      src={service.image}
                      alt={service.name}
                      fill
                      unoptimized
                      className={cn(
                        service.slug === "giai-phap-toilet-space" ||
                          service.slug === "lap-dat-panel-chuyen-nghiep"
                          ? "object-contain p-3"
                          : "object-cover",
                      )}
                    />
                  </div>
                </div>
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <h2 className="text-3xl font-bold">{service.name}</h2>
                  <p className="mt-4 text-lg text-muted">{service.description}</p>
                  <h3 className="mt-8 text-xl font-bold">{tc("process")}</h3>
                  <div className="mt-4 space-y-4">
                    {service.process.map((step, idx) => (
                      <div key={step.title} className="flex gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                          {idx + 1}
                        </div>
                        <div>
                          <p className="font-semibold">{step.title}</p>
                          <p className="text-sm text-muted">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>
    </>
  );
}
