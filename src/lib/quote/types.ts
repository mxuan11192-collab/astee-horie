export const PROJECT_TYPES = [
  "cafe",
  "restaurant",
  "hair_salon",
  "spa",
  "hotel",
  "office",
  "retail_store",
  "residential",
  "other",
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

export const ALLOWED_FILE_EXTENSIONS = [
  ".pdf",
  ".jpg",
  ".jpeg",
  ".png",
  ".dwg",
  ".dxf",
  ".zip",
] as const;

export const MAX_UPLOAD_BYTES = 20 * 1024 * 1024;

export interface QuoteFormPayload {
  name: string;
  company?: string;
  country?: string;
  phone: string;
  email: string;
  projectType?: string;
  area?: string;
  quantity?: string;
  colors?: string;
  budget?: string;
  timeline?: string;
  requirements?: string;
  locale?: string;
  source?: string;
}
