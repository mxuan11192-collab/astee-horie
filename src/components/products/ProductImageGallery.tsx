"use client";

import { isCatalogueImage } from "@/lib/catalogue";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useMemo, useState } from "react";

export type GalleryItem = {
  src: string;
  caption?: string;
};

interface ProductImageGalleryProps {
  items: GalleryItem[];
  alt: string;
}

function imageFitClass(src: string) {
  if (src.includes("panels.png")) {
    return "object-contain bg-surface";
  }
  if (isCatalogueImage(src)) {
    return "object-contain bg-surface";
  }
  return "object-cover";
}

export function ProductImageGallery({ items, alt }: ProductImageGalleryProps) {
  const gallery = items.length > 0 ? items : [{ src: "/images/catalogue/slide-01/hero.png" }];
  const [activeSrc, setActiveSrc] = useState(gallery[0].src);

  const activeItem = useMemo(
    () => gallery.find((g) => g.src === activeSrc) ?? gallery[0],
    [gallery, activeSrc],
  );

  return (
    <div className="space-y-5">
      <figure className="overflow-hidden rounded-2xl shadow-md">
        <div className="relative min-h-[360px] bg-surface sm:min-h-[440px] lg:min-h-[580px]">
          <Image
            src={activeItem.src}
            alt={activeItem.caption ? `${alt} — ${activeItem.caption}` : alt}
            fill
            unoptimized
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={cn(imageFitClass(activeItem.src), "transition-opacity duration-300")}
          />
          {activeItem.caption && (
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary-dark/85 via-primary-dark/50 to-transparent px-5 pb-5 pt-16">
              <p className="font-serif text-lg font-semibold tracking-wide text-white sm:text-xl">
                {activeItem.caption}
              </p>
            </div>
          )}
        </div>
      </figure>

      {gallery.length > 1 && (
        <div className="grid grid-cols-2 gap-4">
          {gallery.map((item) => {
            const isActive = item.src === activeSrc;
            return (
              <figure key={item.src} className="group">
                <button
                  type="button"
                  onClick={() => setActiveSrc(item.src)}
                  className={cn(
                    "relative block w-full min-h-[160px] overflow-hidden rounded-xl bg-surface shadow-sm transition sm:min-h-[200px] lg:min-h-[240px]",
                    isActive ? "ring-2 ring-primary ring-offset-2" : "hover:shadow-md",
                  )}
                  aria-label={item.caption ?? alt}
                  aria-pressed={isActive}
                >
                  <Image
                    src={item.src}
                    alt={item.caption ? `${alt} — ${item.caption}` : alt}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className={imageFitClass(item.src)}
                  />
                </button>
                {item.caption && (
                  <figcaption
                    className={cn(
                      "mt-2 rounded-lg border px-3 py-2.5 text-center text-sm leading-snug transition",
                      isActive
                        ? "border-primary/30 bg-primary/10 font-semibold text-primary-dark"
                        : "border-border/60 bg-white/90 text-muted group-hover:border-primary/20 group-hover:text-foreground",
                    )}
                  >
                    {item.caption}
                  </figcaption>
                )}
              </figure>
            );
          })}
        </div>
      )}
    </div>
  );
}
