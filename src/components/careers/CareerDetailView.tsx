"use client";

import { ApplicationForm } from "@/components/forms/ApplicationForm";
import { PageHero } from "@/components/ui/PageHero";
import { useTranslatedCareers } from "@/lib/i18n-content";
import { useTranslations } from "next-intl";
import { notFound } from "next/navigation";

export function CareerDetailView({ slug }: { slug: string }) {
  const tc = useTranslations("common");
  const tn = useTranslations("nav");
  const job = useTranslatedCareers().find((c) => c.slug === slug);

  if (!job) notFound();

  return (
    <>
      <PageHero
        title={job.title}
        description={`${job.department} · ${job.location}`}
        breadcrumb={[
          { label: tc("home"), href: "/" },
          { label: tn("careers"), href: "/careers" },
          { label: job.title },
        ]}
      />
      <section className="py-20">
        <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-2">
          <div>
            <p className="text-lg font-semibold text-secondary">{job.salary}</p>
            <p className="mt-4 text-muted">{job.description}</p>
            <h3 className="mt-8 text-xl font-bold">{tc("requirements")}</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
              {job.requirements.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <h3 className="mt-8 text-xl font-bold">{tc("benefits")}</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
              {job.benefits.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <ApplicationForm jobTitle={job.title} />
        </div>
      </section>
    </>
  );
}
