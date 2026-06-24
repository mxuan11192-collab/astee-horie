import { QuoteRequestForm } from "@/components/forms/QuoteRequestForm";
import Image from "next/image";

interface QuoteFormSectionProps {
  id?: string;
  showCatalogueVisual?: boolean;
  source?: string;
}

export function QuoteFormSection({
  id = "quote",
  showCatalogueVisual = true,
  source = "website",
}: QuoteFormSectionProps) {
  return (
    <section id={id} className="catalogue-quote-section scroll-mt-24 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div
          className={
            showCatalogueVisual
              ? "mx-auto grid max-w-6xl items-stretch gap-10 lg:grid-cols-[1fr_1.1fr]"
              : "mx-auto max-w-3xl"
          }
        >
          {showCatalogueVisual && (
            <div className="relative hidden overflow-hidden rounded-2xl border border-border/60 bg-white shadow-xl lg:block">
              <Image
                src="/images/products/panel-technology-before-after.png"
                alt="Không gian thương mại sau cải tạo — panel trang trí cao cấp"
                width={960}
                height={540}
                className="h-full min-h-[420px] w-full object-cover object-center"
                unoptimized
                priority
              />
            </div>
          )}
          <QuoteRequestForm id={`${id}-form`} source={source} />
        </div>
      </div>
    </section>
  );
}
