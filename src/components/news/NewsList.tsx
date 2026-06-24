"use client";

import { PptImage } from "@/components/ui/PptImage";
import { useTranslatedNews } from "@/lib/i18n-content";
import { formatDate } from "@/lib/utils";
import { Search } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useLocale } from "@/components/providers/LocaleProvider";
import { useEffect, useMemo, useState } from "react";

export function NewsList() {
  const t = useTranslations("newsPage");
  const { locale } = useLocale();
  const allNews = useTranslatedNews();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(t("all"));

  useEffect(() => {
    setCategory(t("all"));
  }, [locale, t]);
  const categories = [t("all"), ...new Set(allNews.map((n) => n.category))];

  const filtered = useMemo(() => {
    return allNews.filter((n) => {
      const matchCat = category === t("all") || n.category === category;
      const matchSearch =
        !search ||
        n.title.toLowerCase().includes(search.toLowerCase()) ||
        n.excerpt.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [search, category, allNews, t]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium ${
                category === cat ? "bg-primary text-white" : "bg-white hover:bg-primary/10 dark:bg-gray-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("searchPlaceholder")}
            className="rounded-xl border border-border bg-white py-2 pl-10 pr-4 outline-none focus:border-primary dark:bg-gray-800"
          />
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {filtered.map((article) => (
          <Link
            key={article.id}
            href={`/news/${article.slug}`}
            className="group overflow-hidden rounded-2xl bg-white shadow-lg dark:bg-gray-800"
          >
            <PptImage src={article.image} alt={article.title} containerClassName="h-52" />
            <div className="p-6">
              <span className="text-xs font-semibold text-primary">{article.category}</span>
              <h3 className="mt-1 text-xl font-bold group-hover:text-primary">{article.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm text-muted">{article.excerpt}</p>
              <p className="mt-4 text-xs text-muted">
                {formatDate(article.date)} · {article.author}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-muted">{t("noResults")}</p>
      )}
    </div>
  );
}
