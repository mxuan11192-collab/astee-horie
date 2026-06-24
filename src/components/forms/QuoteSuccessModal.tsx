"use client";

import { CheckCircle, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect } from "react";

interface QuoteSuccessModalProps {
  open: boolean;
  onClose: () => void;
}

export function QuoteSuccessModal({ open, onClose }: QuoteSuccessModalProps) {
  const t = useTranslations("quoteForm");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-success-title"
      onClick={onClose}
    >
      <div
        className="relative max-w-md rounded-2xl border border-border bg-[#f4efe6] p-8 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1 text-muted hover:bg-white/60"
          aria-label={t("close")}
        >
          <X className="h-5 w-5" />
        </button>
        <CheckCircle className="mx-auto h-16 w-16 text-green-700" />
        <h3 id="quote-success-title" className="catalogue-quote-title mt-4 text-2xl font-semibold">
          {t("successTitle")}
        </h3>
        <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted">{t("successMessage")}</p>
        <button type="button" onClick={onClose} className="catalogue-submit-btn mt-6">
          {t("close")}
        </button>
      </div>
    </div>
  );
}
