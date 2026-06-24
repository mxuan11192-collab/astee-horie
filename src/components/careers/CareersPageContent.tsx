"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { TranslatedPageHero } from "@/components/ui/TranslatedPageHero";
import { useTranslatedCareers } from "@/lib/i18n-content";
import { Briefcase, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";

export function CareersPageContent() {
  const tc = useTranslations("common");
  const careers = useTranslatedCareers();

  return (
    <>
      <TranslatedPageHero
        pageKey="careers"
        image="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&h=600&fit=crop"
      />
      <section className="py-20">
        <div className="container mx-auto space-y-6 px-4">
          {careers.map((job, i) => (
            <AnimatedSection key={job.id} delay={i * 0.1}>
              <Link
                href={`/careers/${job.slug}`}
                className="group block rounded-2xl bg-white p-6 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl dark:bg-gray-800"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-xl font-bold group-hover:text-primary">{job.title}</h3>
                    <div className="mt-2 flex flex-wrap gap-4 text-sm text-muted">
                      <span className="flex items-center gap-1">
                        <Briefcase className="h-4 w-4" /> {job.department}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" /> {job.location}
                      </span>
                      <span>{job.type}</span>
                    </div>
                  </div>
                  <span className="rounded-xl bg-primary px-6 py-2 text-sm font-semibold text-white">
                    {tc("applyNow")}
                  </span>
                </div>
                <p className="mt-4 text-muted line-clamp-2">{job.description}</p>
                <p className="mt-2 font-semibold text-secondary">{job.salary}</p>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </section>
    </>
  );
}
