"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { PptImage } from "@/components/ui/PptImage";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useTranslatedProducts } from "@/lib/i18n-content";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";

export function FeaturedProducts() {
  const t = useTranslations("home.products");
  const tc = useTranslations("common");
  const products = useTranslatedProducts().filter((p) => p.featured);

  return (
    <section className="py-20" id="products">
      <div className="container mx-auto px-4">
        <SectionTitle subtitle={t("subtitle")} title={t("title")} description={t("description")} />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <AnimatedSection key={product.id} delay={i * 0.1}>
              <Link
                href={`/products/${product.slug}`}
                className="group block overflow-hidden rounded-2xl bg-white shadow-lg transition-all hover:-translate-y-2 hover:shadow-2xl dark:bg-gray-800"
              >
                <div className="relative">
                  <PptImage src={product.image} alt={product.name} containerClassName="h-56" />
                  <span className="absolute left-4 top-4 z-10 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                    {product.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="mb-2 text-xl font-bold text-foreground group-hover:text-primary">
                    {product.name}
                  </h3>
                  <p className="mb-4 text-sm text-muted">{product.shortDescription}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    {tc("learnMore")} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3 font-semibold text-white hover:bg-primary-dark"
          >
            {tc("viewAll")} <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
