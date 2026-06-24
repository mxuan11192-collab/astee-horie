import { isCatalogueImage } from "@/lib/catalogue";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface PptImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  sizes?: string;
  /** Full-width sharp display for catalogue photos */
  sharp?: boolean;
}

/** Ảnh catalogue gốc từ PPT — hiển thị rõ, không crop */
export function PptImage({
  src,
  alt,
  className,
  containerClassName,
  priority,
  sizes = "(max-width: 768px) 100vw, 50vw",
  sharp = true,
}: PptImageProps) {
  const catalogue = isCatalogueImage(src);

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-[#F7F5F2] dark:bg-gray-900",
        containerClassName,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        quality={catalogue && sharp ? 100 : 85}
        unoptimized={catalogue && sharp}
        className={cn(
          catalogue ? "object-contain" : "object-cover",
          className,
        )}
      />
    </div>
  );
}
