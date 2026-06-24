import pptMediaData from "@/data/ppt-media.json";

export type CatalogueSlide = {
  slide: number;
  hero: string;
  images: string[];
};

export const catalogueSlides = pptMediaData.slides as CatalogueSlide[];

export function getCatalogueSlide(n: number) {
  return catalogueSlides.find((s) => s.slide === n);
}

export function getCatalogueHero(n: number) {
  return getCatalogueSlide(n)?.hero ?? `/images/catalogue/slide-${String(n).padStart(2, "0")}/hero.png`;
}

export const CATALOGUE_IMAGE_PREFIX = "/images/catalogue/";

export function isCatalogueImage(src: string) {
  return src.includes(CATALOGUE_IMAGE_PREFIX);
}
