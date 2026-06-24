"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { clients } from "@/lib/data";
import { useTranslations } from "next-intl";
import Image from "next/image";

export function ClientsSection() {
  const t = useTranslations("home.clients");

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <SectionTitle subtitle={t("subtitle")} title={t("title")} />
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
          {clients.map((client, i) => (
            <AnimatedSection key={client.name} delay={i * 0.05}>
              <div className="flex h-24 items-center justify-center rounded-xl bg-white p-4 shadow-md grayscale transition-all hover:grayscale-0 dark:bg-gray-800">
                <Image
                  src={client.logo}
                  alt={client.name}
                  width={120}
                  height={60}
                  className="max-h-12 w-auto object-contain"
                />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
