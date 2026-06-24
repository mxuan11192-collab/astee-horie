"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";

export function LocaleMetadata() {
  const t = useTranslations("meta");

  useEffect(() => {
    document.title = t("title");
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t("description"));
  }, [t]);

  return null;
}
