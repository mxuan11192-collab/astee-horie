"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";

interface CatalogueImageProps {
  src: string;
  alt: string;
  className?: string;
  onClick?: () => void;
  priority?: boolean;
}

/** Ảnh tách riêng từ catalogue — độ nét cao, không nén */
export function CatalogueImage({ src, alt, className, onClick, priority }: CatalogueImageProps) {
  const Comp = onClick ? "button" : "div";

  return (
    <Comp
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={cn(
        "group relative block w-full overflow-hidden rounded-2xl bg-[#F7F5F2] shadow-md ring-1 ring-black/5 transition-shadow hover:shadow-xl dark:bg-gray-900",
        onClick && "cursor-zoom-in",
        className,
      )}
    >
      <div className="relative aspect-[4/3] w-full sm:aspect-[16/10]">
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain p-1 transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    </Comp>
  );
}
