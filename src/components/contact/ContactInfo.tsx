"use client";

import { company } from "@/lib/data";
import { Mail, MapPin, MessageCircle, Phone, Share2 } from "lucide-react";
import { useTranslations } from "next-intl";

export function ContactInfo() {
  const t = useTranslations("home.contact");
  const tCompany = useTranslations("company");

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-6 shadow-lg dark:bg-gray-800">
        <MapPin className="mb-3 h-6 w-6 text-primary" />
        <h3 className="font-bold">{t("address")}</h3>
        <p className="mt-2 text-muted">{tCompany("address")}</p>
      </div>
      <div className="rounded-2xl bg-white p-6 shadow-lg dark:bg-gray-800">
        <Phone className="mb-3 h-6 w-6 text-primary" />
        <h3 className="font-bold">{t("hotline")}</h3>
        <a href={`tel:${company.contact.hotline}`} className="mt-2 block text-primary hover:underline">
          {company.contact.hotlineDisplay || company.contact.hotline}
        </a>
      </div>
      <div className="rounded-2xl bg-white p-6 shadow-lg dark:bg-gray-800">
        <Mail className="mb-3 h-6 w-6 text-primary" />
        <h3 className="font-bold">{t("email")}</h3>
        <a href={`mailto:${company.contact.email}`} className="mt-2 block text-primary hover:underline">
          {company.contact.email}
        </a>
      </div>
      <div className="flex gap-4">
        <a
          href={company.contact.zalo}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-xl bg-[#0068FF] px-6 py-3 text-white hover:opacity-90"
        >
          <MessageCircle className="h-5 w-5" /> Zalo
        </a>
        <a
          href={company.contact.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-xl bg-[#1877F2] px-6 py-3 text-white hover:opacity-90"
        >
          <Share2 className="h-5 w-5" /> Facebook
        </a>
      </div>
    </div>
  );
}
