"use client";

import { QuoteFormSection } from "@/components/forms/QuoteFormSection";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { company } from "@/lib/data";
import { Mail, MapPin, Phone } from "lucide-react";
import { useTranslations } from "next-intl";

export function ContactSection() {
  const t = useTranslations("home.contact");
  const tCompany = useTranslations("company");

  return (
    <>
      <QuoteFormSection id="quote" showCatalogueVisual={false} source="home" />
      <section className="py-20" id="contact">
        <div className="container mx-auto px-4">
          <SectionTitle subtitle={t("subtitle")} title={t("title")} description={t("description")} />
          <div className="grid gap-10 lg:grid-cols-2">
            <AnimatedSection>
              <div className="space-y-6">
              <div className="flex gap-4 rounded-2xl bg-primary/5 p-6">
                <MapPin className="h-6 w-6 shrink-0 text-primary" />
                <div>
                  <h4 className="font-semibold text-foreground">{t("address")}</h4>
                  <p className="text-muted">{tCompany("address")}</p>
                </div>
              </div>
              <div className="flex gap-4 rounded-2xl bg-primary/5 p-6">
                <Phone className="h-6 w-6 shrink-0 text-primary" />
                <div>
                  <h4 className="font-semibold text-foreground">{t("hotline")}</h4>
                  <a href={`tel:${company.contact.hotline}`} className="text-primary hover:underline">
                    {company.contact.hotlineDisplay || company.contact.hotline}
                  </a>
                  <p className="mt-1 text-sm text-muted">
                    Zalo:{" "}
                    <a
                      href={company.contact.zalo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      {company.contact.zaloDisplay}
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex gap-4 rounded-2xl bg-primary/5 p-6">
                <Mail className="h-6 w-6 shrink-0 text-primary" />
                <div>
                  <h4 className="font-semibold text-foreground">{t("email")}</h4>
                  <a href={`mailto:${company.contact.email}`} className="text-primary hover:underline">
                    {company.contact.email}
                  </a>
                </div>
              </div>
            </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
