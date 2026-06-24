"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { testimonials as testimonialMedia } from "@/lib/data";
import { Quote, Star } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";

export function TestimonialsSection() {
  const t = useTranslations("home.testimonials");
  const items = useTranslations().raw("testimonials") as {
    name: string;
    role: string;
    company: string;
    content: string;
  }[];

  return (
    <section className="bg-surface py-20">
      <div className="container mx-auto px-4">
        <SectionTitle subtitle={t("subtitle")} title={t("title")} />
        <div className="grid gap-8 md:grid-cols-3">
          {items.map((item, i) => (
            <AnimatedSection key={item.name} delay={i * 0.1}>
              <div className="relative rounded-2xl bg-white p-8 shadow-lg dark:bg-gray-800">
                <Quote className="absolute right-6 top-6 h-10 w-10 text-primary/10" />
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: testimonialMedia[i]?.rating ?? 5 }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="mb-6 text-muted">&ldquo;{item.content}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <Image
                    src={testimonialMedia[i]?.avatar ?? "/images/catalogue/slide-01/hero.png"}
                    alt={item.name}
                    width={48}
                    height={48}
                    className="rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-foreground">{item.name}</p>
                    <p className="text-sm text-muted">
                      {item.role}, {item.company}
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
