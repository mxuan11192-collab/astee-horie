"use client";

import { OPEN_QUOTE_MODAL_EVENT } from "@/components/layout/QuoteQuickModal";
import { company } from "@/lib/data";
import { useTranslations } from "next-intl";

function scrollToQuoteOrOpenModal() {
  const el = document.getElementById("quote");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  window.dispatchEvent(new CustomEvent(OPEN_QUOTE_MODAL_EVENT));
}

const fabClass =
  "flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105";

export function ChatWidgets() {
  const tc = useTranslations("common");

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col-reverse items-end gap-2">
      <a
        href={`tel:${company.contact.hotline}`}
        className={`${fabClass} bg-green-700`}
        aria-label={tc("callNow")}
      >
        {tc("callNowEmoji")}
      </a>

      <a
        href={company.contact.zalo}
        target="_blank"
        rel="noopener noreferrer"
        className={`${fabClass} bg-[#0068FF]`}
        aria-label="Zalo"
      >
        {tc("zaloEmoji")}
      </a>

      <button
        type="button"
        onClick={scrollToQuoteOrOpenModal}
        className={`${fabClass} bg-primary`}
        aria-label={tc("requestQuote")}
      >
        {tc("requestQuoteEmoji")}
      </button>
    </div>
  );
}
