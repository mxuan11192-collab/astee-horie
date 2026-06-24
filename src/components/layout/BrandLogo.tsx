"use client";

import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import Image from "next/image";

interface BrandLogoProps {
  className?: string;
  markClassName?: string;
  textClassName?: string;
  variant?: "default" | "footer";
}

export function BrandLogo({
  className,
  markClassName,
  textClassName,
  variant = "default",
}: BrandLogoProps) {
  const tCompany = useTranslations("company");
  const isFooter = variant === "footer";

  return (
    <span className={cn("inline-flex items-center gap-2.5 sm:gap-3", className)}>
      <span
        className={cn(
          "flex h-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border/50 bg-white p-0.5 shadow-sm sm:h-11",
          "w-[8.5rem] sm:w-[9.5rem]",
          markClassName,
        )}
      >
        <Image
          src="/images/logo/astee-horie-mark.png"
          alt=""
          width={420}
          height={130}
          unoptimized
          className="block h-full w-full object-contain object-center"
          aria-hidden
        />
      </span>
      <span
        className={cn(
          "font-extrabold uppercase leading-none tracking-[0.14em]",
          "text-lg sm:text-xl md:text-2xl",
          isFooter
            ? "text-white drop-shadow-sm"
            : "text-[#0B5CAD] drop-shadow-[0_1px_1px_rgba(255,255,255,0.85)] dark:text-[#5B9FE8]",
          textClassName,
        )}
      >
        {tCompany("name")}
      </span>
    </span>
  );
}
