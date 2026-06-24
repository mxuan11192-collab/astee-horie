import companyData from "@/data/company.json";
import productsData from "@/data/products.json";
import servicesData from "@/data/services.json";
import projectsData from "@/data/projects.json";
import newsData from "@/data/news.json";
import galleryData from "@/data/gallery.json";
import careersData from "@/data/careers.json";
import testimonialsData from "@/data/testimonials.json";
import statsData from "@/data/stats.json";
import clientsData from "@/data/clients.json";
import whyChooseUsData from "@/data/why-choose-us.json";
import pptSlidesData from "@/data/ppt-slides.json";
import { catalogueSlides } from "@/lib/catalogue";
import type {
  Career,
  Client,
  CompanyInfo,
  GalleryAlbum,
  NewsArticle,
  PptSlide,
  Product,
  Project,
  Service,
  Stat,
  Testimonial,
  WhyChooseUs,
} from "@/types";

export const company = companyData as CompanyInfo;
export const products = productsData as Product[];
export const services = servicesData as Service[];
export const projects = projectsData as Project[];
export const news = newsData as NewsArticle[];
export const gallery = galleryData as GalleryAlbum[];
export const careers = careersData as Career[];
export const testimonials = testimonialsData as Testimonial[];
export const stats = statsData as Stat[];
export const clients = clientsData as Client[];
export const whyChooseUs = whyChooseUsData as WhyChooseUs[];
export const pptSlides = pptSlidesData as PptSlide[];
export { catalogueSlides };

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getNewsBySlug(slug: string) {
  return news.find((n) => n.slug === slug);
}

export function getCareerBySlug(slug: string) {
  return careers.find((c) => c.slug === slug);
}

export function getProductCategories() {
  return [...new Set(products.map((p) => p.category))];
}

export function getNewsCategories() {
  return [...new Set(news.map((n) => n.category))];
}
