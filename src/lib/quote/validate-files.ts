import { ALLOWED_FILE_EXTENSIONS, MAX_UPLOAD_BYTES } from "./types";

export function validateQuoteFiles(files: File[]): string | null {
  if (files.length === 0) return null;

  let totalSize = 0;
  for (const file of files) {
    const ext = "." + (file.name.split(".").pop()?.toLowerCase() ?? "");
    if (!ALLOWED_FILE_EXTENSIONS.includes(ext as (typeof ALLOWED_FILE_EXTENSIONS)[number])) {
      return `invalid_type:${file.name}`;
    }
    totalSize += file.size;
  }

  if (totalSize > MAX_UPLOAD_BYTES) {
    return "max_size";
  }

  return null;
}
