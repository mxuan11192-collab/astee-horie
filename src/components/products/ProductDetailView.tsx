"use client";

import { QuoteFormSection } from "@/components/forms/QuoteFormSection";
import { PageHero } from "@/components/ui/PageHero";
import { ProductImageGallery } from "@/components/products/ProductImageGallery";
import { useTranslatedProducts } from "@/lib/i18n-content";
import { Download } from "lucide-react";
import { useTranslations } from "next-intl";
import { notFound } from "next/navigation";

interface ProductDetailViewProps {
  slug: string;
}

export function ProductDetailView({ slug }: ProductDetailViewProps) {
  const tc = useTranslations("common");
  const tn = useTranslations("nav");
  const products = useTranslatedProducts();
  const product = products.find((p) => p.slug === slug);

  if (!product) notFound();

  return (
    <>
      <PageHero
        title={product.name}
        description={product.shortDescription}
        breadcrumb={[
          { label: tc("home"), href: "/" },
          { label: tn("products"), href: "/products" },
          { label: product.name },
        ]}
      />
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:items-start">
            <ProductImageGallery
              items={(product.images.length > 0 ? product.images : [product.image]).map((src, i) => ({
                src,
                caption: product.galleryCaptions?.[i],
              }))}
              alt={product.name}
            />
            <div>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                {product.category}
              </span>
              <p className="mt-4 text-lg leading-relaxed text-muted">{product.description}</p>

              <h3 className="mt-8 text-xl font-bold">{tc("specifications")}</h3>
              <table className="mt-4 w-full">
                <tbody>
                  {product.specs.map((spec) => (
                    <tr key={spec.label} className="border-b border-border">
                      <td className="py-3 pr-4 font-medium text-muted">{spec.label}</td>
                      <td className="py-3 font-semibold">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {product.pdfUrl && (
                <a
                  href={product.pdfUrl}
                  download
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary/10 px-6 py-3 font-semibold text-primary hover:bg-primary hover:text-white"
                >
                  <Download className="h-5 w-5" /> {tc("downloadPdf")}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
      <QuoteFormSection id="quote" showCatalogueVisual={false} source="product_page" />
    </>
  );
}
