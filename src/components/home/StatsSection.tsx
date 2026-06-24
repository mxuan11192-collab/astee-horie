"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

function Counter({ value, suffix }: { value: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const target = parseInt(value, 10);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0;
          const duration = 2000;
          const step = target / (duration / 16);
          const timer = setInterval(() => {
            start += step;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="text-4xl font-bold text-white md:text-5xl">
      {count}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  const t = useTranslations("home.stats");
  const stats = useTranslations().raw("stats") as { value: string; label: string; suffix?: string }[];

  return (
    <section className="bg-primary py-16">
      <div className="container mx-auto px-4">
        <SectionTitle
          subtitle={t("subtitle")}
          title={t("title")}
          align="center"
          className="mb-8 [&_h2]:text-white [&_span]:bg-white/20 [&_span]:text-white"
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <AnimatedSection key={stat.label} delay={i * 0.1} className="text-center">
              <Counter value={stat.value} suffix={stat.suffix} />
              <p className="mt-2 text-lg text-white/80">{stat.label}</p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
