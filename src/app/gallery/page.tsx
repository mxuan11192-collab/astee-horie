import { GalleryView } from "@/components/gallery/GalleryView";
import { TranslatedPageHero } from "@/components/ui/TranslatedPageHero";

export default function GalleryPage() {
  return (
    <>
      <TranslatedPageHero
        pageKey="gallery"
        image="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&h=600&fit=crop"
      />
      <section className="py-20">
        <div className="container mx-auto px-4">
          <GalleryView />
        </div>
      </section>
    </>
  );
}
