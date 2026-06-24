import { ProductGrid } from "@/components/products/ProductGrid";
import { TranslatedPageHero } from "@/components/ui/TranslatedPageHero";

export default function ProductsPage() {
  return (
    <>
      <TranslatedPageHero
        pageKey="products"
        image="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1920&h=600&fit=crop"
      />
      <section className="py-20">
        <div className="container mx-auto px-4">
          <ProductGrid />
        </div>
      </section>
    </>
  );
}
