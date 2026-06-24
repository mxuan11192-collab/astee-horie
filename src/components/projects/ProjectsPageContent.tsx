"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { TranslatedPageHero } from "@/components/ui/TranslatedPageHero";
import { useTranslatedProjects } from "@/lib/i18n-content";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";

export function ProjectsPageContent() {
  const tc = useTranslations("common");
  const projects = useTranslatedProjects();

  return (
    <>
      <TranslatedPageHero
        pageKey="projects"
        image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&h=600&fit=crop"
      />
      <section className="py-20">
        <div className="container mx-auto grid gap-10 px-4 md:grid-cols-2">
          {projects.map((project, i) => (
            <AnimatedSection key={project.id} delay={i * 0.1}>
              <Link
                href={`/projects/${project.slug}`}
                className="group block overflow-hidden rounded-2xl bg-white shadow-lg dark:bg-gray-800"
              >
                <div className="relative h-56">
                  <Image src={project.image} alt={project.name} fill className="object-cover transition-transform group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold text-primary">{project.category}</span>
                  <h3 className="mt-1 text-xl font-bold group-hover:text-primary">{project.name}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted">{project.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    {tc("readMore")} <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </section>
    </>
  );
}
