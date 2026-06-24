export interface CompanyInfo {
  name: string;
  productLine?: string;
  tagline: string;
  description: string;
  founded: string;
  vision: string;
  mission: string;
  coreValues: { title: string; description: string; icon: string }[];
  history: { year: string; title: string; description: string }[];
  contact: {
    address: string;
    email: string;
    hotline: string;
    hotlineDisplay?: string;
    zalo: string;
    zaloDisplay?: string;
    facebook: string;
    messenger: string;
    mapEmbed: string;
    workingHours: string;
  };
  social: { name: string; url: string; icon: string }[];
  orgChart: { name: string; role: string; children?: { name: string; role: string }[] }[];
  applications?: string[];
  designConcepts?: { title: string; description: string; icon: string }[];
}

export interface PptSlide {
  id: string;
  slide: number;
  title: string;
  subtitle: string;
  image: string;
  description: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  image: string;
  images: string[];
  galleryCaptions?: string[];
  specs: { label: string; value: string }[];
  pdfUrl: string;
  featured: boolean;
}

export interface Service {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  image: string;
  process: { step: number; title: string; description: string }[];
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  client: string;
  duration: string;
  description: string;
  result: string;
  image: string;
  images: string[];
  category: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  category: string;
  tags: string[];
}

export interface GalleryAlbum {
  id: string;
  slide?: number;
  title?: string;
  description?: string;
  cover: string;
  images: string[];
}

export interface Career {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  salary: string;
  description: string;
  requirements: string[];
  benefits: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  rating: number;
}

export interface Stat {
  value: string;
  label: string;
  suffix?: string;
}

export interface Client {
  name: string;
  logo: string;
}

export interface WhyChooseUs {
  title: string;
  description: string;
  icon: string;
}
