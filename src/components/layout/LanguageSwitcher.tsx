"use client";

import { localeLabels, locales, type Locale } from "@/i18n/config";
import { useLocale } from "@/components/providers/LocaleProvider";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  variant?: "header" | "floating" | "menu";
  className?: string;
}

export function LanguageSwitcher({
  variant = "header",
  className,
}: LanguageSwitcherProps) {
  const { locale, setLocale } = useLocale();

  return (
    <div
      className={cn(
        "flex items-center gap-1",
        variant === "floating" &&
          "rounded-full border border-[#0E4DA4]/20 bg-white/95 p-1 shadow-lg backdrop-blur dark:bg-gray-900/95",
        variant === "menu" && "w-full justify-center py-2",
        className,
      )}
      role="group"
      aria-label="Language switcher"
    >
      {locales.map((code) => {
        const { flag, label } = localeLabels[code];
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code as Locale)}
            className={cn(
              "rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all",
              variant === "floating" && "px-3 py-2 text-sm",
              variant === "menu" && "flex-1 px-4 py-3 text-sm",
              active
                ? "bg-[#0E4DA4] text-white shadow-md"
                : "text-[#222222] hover:bg-[#0E4DA4]/10 dark:text-gray-200",
            )}
            aria-pressed={active}
          >
            <span className="mr-1">{flag}</span>
            {label}
          </button>
        );
      })}
    </div>
  );
}
