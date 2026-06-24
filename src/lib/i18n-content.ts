import {
  careers as careersMedia,
  catalogueSlides,
  gallery as galleryMedia,
  news as newsMedia,
  products as productMedia,
  projects as projectMedia,
  services as serviceMedia,
} from "@/lib/data";
import { useTranslations } from "next-intl";

type ProductItem = {
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  specs: { label: string; value: string }[];
  galleryCaptions?: string[];
};

type ServiceItem = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  process: { title: string; description: string }[];
};

type ProjectItem = {
  slug: string;
  name: string;
  client: string;
  category: string;
  description: string;
  result: string;
};

type NewsItem = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
};

export function useTranslatedProducts() {
  const items = useTranslations("products").raw("items") as ProductItem[];
  return items.map((item, index) => {
    const media = productMedia[index];
    return {
      ...item,
      id: media?.id ?? String(index + 1),
      image: media?.image ?? catalogueSlides[0]?.hero ?? "",
      images: media?.images ?? [],
      galleryCaptions: item.galleryCaptions ?? [],
      pdfUrl: media?.pdfUrl,
      featured: media?.featured ?? false,
    };
  });
}

export function useTranslatedServices() {
  const items = useTranslations("services").raw("items") as ServiceItem[];
  return items.map((item, index) => ({
    ...item,
    id: serviceMedia[index]?.id ?? String(index + 1),
    image: serviceMedia[index]?.image ?? catalogueSlides[3]?.hero ?? "",
  }));
}

export function useTranslatedProjects() {
  const items = useTranslations("projects").raw("items") as ProjectItem[];
  return items.map((item, index) => ({
    ...item,
    id: projectMedia[index]?.id ?? String(index + 1),
    duration: projectMedia[index]?.duration ?? "",
    image: projectMedia[index]?.image ?? catalogueSlides[1]?.hero ?? "",
    images: projectMedia[index]?.images ?? [],
  }));
}

export function useTranslatedNews() {
  const items = useTranslations("news").raw("items") as NewsItem[];
  return items.map((item, index) => ({
    ...item,
    id: newsMedia[index]?.id ?? String(index + 1),
    image: newsMedia[index]?.image ?? catalogueSlides[0]?.hero ?? "",
    date: newsMedia[index]?.date ?? "",
    tags: newsMedia[index]?.tags ?? [],
  }));
}

export function useTranslatedGallery() {
  const items = useTranslations("gallery").raw("items") as {
    title: string;
    description: string;
  }[];
  return items.map((item, index) => ({
    ...item,
    id: galleryMedia[index]?.id ?? String(index + 1),
    slide: galleryMedia[index]?.slide ?? index + 1,
    cover: galleryMedia[index]?.cover ?? catalogueSlides[index]?.hero ?? "",
    images: galleryMedia[index]?.images ?? catalogueSlides[index]?.images ?? [],
  }));
}

export function useTranslatedPptSlides() {
  const slides = useTranslations().raw("pptSlides") as {
    title: string;
    subtitle: string;
    description: string;
  }[];
  return slides.map((slide, i) => {
    const media = catalogueSlides[i];
    return {
      id: String(i + 1),
      slide: i + 1,
      ...slide,
      image: media?.hero ?? "",
      images: media?.images ?? [],
    };
  });
}

export function useTranslatedCareers() {
  const items = useTranslations("careers").raw("items") as {
    slug: string;
    title: string;
    department: string;
    location: string;
    type: string;
    salary: string;
    description: string;
    requirements: string[];
    benefits: string[];
  }[];
  return items.map((item, index) => ({
    ...item,
    id: careersMedia[index]?.id ?? String(index + 1),
  }));
}
