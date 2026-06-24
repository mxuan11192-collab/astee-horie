"use client";

import { QuoteRequestForm } from "@/components/forms/QuoteRequestForm";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

export const OPEN_QUOTE_MODAL_EVENT = "open-quote-modal";

export function QuoteQuickModal() {
  const t = useTranslations("common");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener(OPEN_QUOTE_MODAL_EVENT, handler);
    return () => window.removeEventListener(OPEN_QUOTE_MODAL_EVENT, handler);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      onClick={() => setOpen(false)}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl bg-background p-4 sm:rounded-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <span className="text-lg font-semibold text-foreground">{t("requestQuote")}</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-lg p-2 text-muted hover:bg-surface"
            aria-label={t("close")}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <QuoteRequestForm id="quote-quick" compact source="quick_modal" />
      </div>
    </div>
  );
}
