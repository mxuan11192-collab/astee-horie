"use client";

import { SocialShareBar } from "@/components/news/ShareButtons";
import { PageHero } from "@/components/ui/PageHero";
import { useTranslatedNews } from "@/lib/i18n-content";
import { formatDate } from "@/lib/utils";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { notFound } from "next/navigation";

export function NewsDetailView({ slug }: { slug: string }) {
  const tc = useTranslations("common");
  const tn = useTranslations("nav");
  const article = useTranslatedNews().find((n) => n.slug === slug);

  if (!article) notFound();

  return (
    <>
      <PageHero
        title={article.title}
        description={article.excerpt}
        breadcrumb={[
          { label: tc("home"), href: "/" },
          { label: tn("news"), href: "/news" },
          { label: article.title },
        ]}
      />
      <article className="py-20">
        <div className="container mx-auto max-w-3xl px-4">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
            <span>
              {formatDate(article.date)} · {article.author} · {article.category}
            </span>
            <SocialShareBar title={article.title} slug={article.slug} />
          </div>
          <div className="relative mb-8 aspect-video overflow-hidden rounded-2xl">
            <Image src={article.image} alt={article.title} fill className="object-cover" />
          </div>
          <div className="prose max-w-none dark:prose-invert">
            {article.content.split("\n\n").map((para) => (
              <p key={para.slice(0, 20)} className="mb-4 leading-relaxed text-muted">
                {para}
              </p>
            ))}
          </div>
        </div>
      </article>
    </>
  );
}
