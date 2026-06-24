"use client";

import { company } from "@/lib/data";
import { useTranslations } from "next-intl";

export function MapEmbed() {
  const t = useTranslations("pages.contact");
  const tm = useTranslations("home.map");

  return (
    <div className="mt-16">
      <h3 className="catalogue-quote-title mb-8 text-center text-2xl font-semibold md:text-3xl">
        {tm("title")}
      </h3>
      <div className="overflow-hidden rounded-2xl shadow-xl ring-1 ring-border/60">
        <iframe
          src={company.contact.mapEmbed}
          width="100%"
          height="560"
          className="block w-full min-h-[420px] md:min-h-[560px]"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={t("mapTitle")}
        />
      </div>
    </div>
  );
}
