"use client";

import { PptImage } from "@/components/ui/PptImage";
import { useTranslatedProducts } from "@/lib/i18n-content";
import { cn } from "@/lib/utils";
import { Search } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useLocale } from "@/components/providers/LocaleProvider";
import { useEffect, useMemo, useState } from "react";

export function ProductGrid() {
  const t = useTranslations("productsPage");
  const { locale } = useLocale();
  const allProducts = useTranslatedProducts();
  const categories = [...new Set(allProducts.map((p) => p.category))];
  const [category, setCategory] = useState(t("all"));
  const [search, setSearch] = useState("");

  useEffect(() => {
    setCategory(t("all"));
  }, [locale, t]);

  const filtered = useMemo(() => {
    return allProducts.filter((p) => {
      const matchCat = category === t("all") || p.category === category;
      const matchSearch =
        !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.shortDescription.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [category, search, allProducts, t]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {[t("all"), ...categories].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                category === cat
                  ? "bg-primary text-white"
                  : "bg-white text-foreground hover:bg-primary/10 dark:bg-gray-800",
              )}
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

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.slug}`}
            className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all hover:-translate-y-1 dark:bg-gray-800"
          >
            <PptImage src={product.image} alt={product.name} containerClassName="h-56" />
            <div className="p-6">
              <span className="text-xs font-semibold text-primary">{product.category}</span>
              <h3 className="mt-1 text-lg font-bold group-hover:text-primary">{product.name}</h3>
              <p className="mt-2 line-clamp-2 text-sm text-muted">{product.shortDescription}</p>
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
