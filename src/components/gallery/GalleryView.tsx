"use client";

import { CatalogueImage } from "@/components/ui/CatalogueImage";
import { catalogueSlides } from "@/lib/catalogue";
import { useTranslations } from "next-intl";
import { X } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function GalleryView() {
  const t = useTranslations("pages.gallery");
  const tc = useTranslations("common");
  const pptTitles = useTranslations().raw("pptSlides") as { title: string; subtitle: string }[];

  const albums = useMemo(() => {
    return catalogueSlides.map((media, index) => {
      const text = pptTitles[index];
      return {
        id: String(media.slide),
        slide: media.slide,
        title: text?.title ?? `Slide ${media.slide}`,
        description: text?.subtitle ?? "",
        cover: media.hero,
        images: media.images,
      };
    });
  }, [pptTitles]);

  const [activeAlbum, setActiveAlbum] = useState(albums[0]?.id ?? "1");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const album = albums.find((a) => a.id === activeAlbum) ?? albums[0];
  if (!album) return null;

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {albums.map((a) => (
          <button
            key={a.id}
            onClick={() => setActiveAlbum(a.id)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
              activeAlbum === a.id ? "bg-primary text-white" : "bg-white hover:bg-primary/10 dark:bg-gray-800"
            }`}
          >
            {tc("slide")} {a.slide}: {a.title}
          </button>
        ))}
      </div>

      <p className="mb-6 text-muted">{album.description}</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {album.images.map((img, i) => (
          <CatalogueImage
            key={img}
            src={img}
            alt={`${album.title} ${i + 1}`}
            onClick={() => setLightbox(img)}
          />
        ))}
      </div>

      <div className="mt-16">
        <h3 className="mb-6 text-2xl font-bold">{t("catalogueTitle")}</h3>
        <CatalogueImage src={album.cover} alt={album.title} className="max-w-4xl mx-auto" />
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute right-6 top-6 text-white"
              onClick={() => setLightbox(null)}
              aria-label={tc("close")}
            >
              <X className="h-8 w-8" />
            </button>
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative h-[min(85vh,900px)] w-full max-w-6xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightbox}
                alt="Gallery"
                fill
                unoptimized
                className="object-contain"
                sizes="100vw"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
