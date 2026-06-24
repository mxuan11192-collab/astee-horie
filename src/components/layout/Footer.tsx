"use client";

import { BrandLogo } from "@/components/layout/BrandLogo";
import { company } from "@/lib/data";
import { Globe, Mail, MapPin, Phone, Share2, Video } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";

const iconMap: Record<string, LucideIcon> = {
  Facebook: Share2,
  Youtube: Video,
  Linkedin: Globe,
};

export function Footer() {
  const t = useTranslations("nav");
  const tf = useTranslations("footer");
  const tc = useTranslations("common");
  const tCompany = useTranslations("company");
  const currentYear = new Date().getFullYear();
  const description = tCompany("description");

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto grid gap-10 px-4 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-4">
            <BrandLogo variant="footer" />
          </div>
          <p className="mb-4 text-sm leading-relaxed">{description.slice(0, 150)}...</p>
          <div className="flex gap-3">
            {company.social.map((s) => {
              const Icon = iconMap[s.icon] || Share2;
              return (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-800 text-gray-300 transition-colors hover:bg-primary hover:text-white"
                  aria-label={s.name}
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">{tf("quickLinks")}</h3>
          <ul className="space-y-2 text-sm">
            {[
              { href: "/about", label: t("about") },
              { href: "/products", label: t("products") },
              { href: "/services", label: t("services") },
              { href: "/careers", label: t("careers") },
            ].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-secondary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">{tf("policies")}</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/privacy" className="hover:text-secondary">
                {tf("privacy")}
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-secondary">
                {tf("terms")}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-secondary">
                {t("contact")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">{tf("contactTitle")}</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
              {tCompany("address")}
            </li>
            <li className="flex gap-2">
              <Phone className="h-4 w-4 shrink-0 text-secondary" />
              <a href={`tel:${company.contact.hotline}`} className="hover:text-secondary">
                {company.contact.hotlineDisplay || company.contact.hotline}
              </a>
            </li>
            <li className="flex gap-2">
              <Mail className="h-4 w-4 shrink-0 text-secondary" />
              <a href={`mailto:${company.contact.email}`} className="hover:text-secondary">
                {company.contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 text-sm md:flex-row">
          <p>
            &copy; {currentYear} {tCompany("name")}. {tc("allRights")}
          </p>
          <p>{tc("designedBy")}</p>
        </div>
      </div>
    </footer>
  );
}
