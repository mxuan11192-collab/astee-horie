"use client";

import { PageHero } from "@/components/ui/PageHero";
import { useTranslatedProjects } from "@/lib/i18n-content";
import { Calendar, User } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { notFound } from "next/navigation";

export function ProjectDetailView({ slug }: { slug: string }) {
  const tc = useTranslations("common");
  const tp = useTranslations("pages.projects");
  const tn = useTranslations("nav");
  const project = useTranslatedProjects().find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <>
      <PageHero
        title={project.name}
        description={project.category}
        breadcrumb={[
          { label: tc("home"), href: "/" },
          { label: tn("projects"), href: "/projects" },
          { label: project.name },
        ]}
      />
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="relative aspect-video overflow-hidden rounded-2xl">
              <Image src={project.image} alt={project.name} fill className="object-cover" />
            </div>
            <div>
              <div className="mb-6 flex flex-wrap gap-4">
                <span className="flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-sm">
                  <User className="h-4 w-4 text-primary" /> {tc("client")}: {project.client}
                </span>
                <span className="flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-sm">
                  <Calendar className="h-4 w-4 text-primary" /> {project.duration}
                </span>
              </div>
              <h2 className="text-2xl font-bold">{tp("projectDesc")}</h2>
              <p className="mt-4 text-muted">{project.description}</p>
              <h2 className="mt-8 text-2xl font-bold">{tp("resultTitle")}</h2>
              <p className="mt-4 text-muted">{project.result}</p>
            </div>
          </div>
          {project.images.length > 0 && (
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {project.images.map((img) => (
                <div key={img} className="relative aspect-video overflow-hidden rounded-2xl">
                  <Image src={img} alt={project.name} fill className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
