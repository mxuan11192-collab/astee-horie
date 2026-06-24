"use client";

import { Button } from "@/components/ui/Button";
import { company } from "@/lib/data";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";

export function HeroBanner() {
  const t = useTranslations("home.hero");
  const hotline = company.contact.hotlineDisplay || company.contact.hotline;

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <Image
        src="/images/hero/gold-coating-line.png"
        alt={t("imageAlt")}
        fill
        className="-scale-x-100 object-cover object-[28%_center] max-lg:object-[32%_40%]"
        sizes="100vw"
        priority
      />
      <div
        className="absolute inset-y-0 left-0 w-full max-w-[min(100%,34rem)] bg-gradient-to-r from-primary/88 via-primary/55 to-transparent lg:max-w-[38%]"
        aria-hidden
      />
      <div className="container relative z-10 mx-auto px-4 py-20">
        <div className="grid items-center lg:grid-cols-[minmax(0,32rem)_1fr] xl:grid-cols-[minmax(0,36rem)_1fr] lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl rounded-2xl bg-black/25 p-6 backdrop-blur-[2px] sm:max-w-lg sm:p-8 lg:max-w-none lg:bg-transparent lg:p-0 lg:backdrop-blur-none"
        >
          <span className="mb-4 inline-block rounded-full bg-white/20 px-4 py-1 text-sm font-medium text-white backdrop-blur">
            {t("badge")}
          </span>
          <h1 className="mb-6 text-3xl font-bold leading-tight text-white drop-shadow-md sm:text-4xl md:text-5xl lg:text-6xl">
            {t("title")}{" "}
            <span className="text-secondary">{t("titleHighlight")}</span>
          </h1>
          <p className="mb-4 text-xl font-medium text-white/90">{t("subtitle")}</p>
          <p className="mb-8 max-w-2xl text-lg text-white/80">{t("description")}</p>
          <div className="flex flex-wrap gap-4">
            <Button href="/products" size="lg" variant="secondary">
              {t("viewProducts")} <ArrowRight className="h-5 w-5" />
            </Button>
            <Button
              href="/products"
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary"
            >
              {t("viewCatalogue")}
            </Button>
            <Button
              href={`tel:${company.contact.hotline}`}
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary"
            >
              <Phone className="h-5 w-5" /> {hotline}
            </Button>
          </div>
        </motion.div>
        <div className="hidden lg:block" aria-hidden />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
