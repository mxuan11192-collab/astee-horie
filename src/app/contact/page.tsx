import { ContactInfo } from "@/components/contact/ContactInfo";
import { QuoteFormSection } from "@/components/forms/QuoteFormSection";
import { MapEmbed } from "@/components/contact/MapEmbed";
import Image from "next/image";

export default function ContactPage() {
  return (
    <>
      <section className="relative flex min-h-[280px] items-end overflow-hidden bg-[#f4efe6] md:min-h-[360px]">
        <Image
          src="/images/catalogue/slide-01/hero.png"
          alt="ASTEE HORIE VN Wall Decor"
          fill
          className="object-cover object-center opacity-90"
          unoptimized
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f4efe6]/95 via-[#f4efe6]/70 to-transparent" />
        <div className="container relative z-10 mx-auto px-4 py-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary-dark/80">ASTEE HORIE VN</p>
          <h1 className="catalogue-quote-title mt-2 text-4xl font-semibold md:text-5xl">WALL DECOR</h1>
          <p className="mt-1 font-serif text-2xl text-primary-dark/90">www.asteehorie.vn</p>
        </div>
      </section>

      <QuoteFormSection id="quote" source="contact_page" />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 lg:grid-cols-2">
            <ContactInfo />
            <div className="relative h-64 overflow-hidden rounded-2xl lg:h-auto lg:min-h-[320px]">
              <Image
                src="/images/catalogue/slide-10/hero.png"
                alt="ASTEE HORIE VN Contacts"
                fill
                className="object-contain"
                unoptimized
              />
            </div>
          </div>
          <MapEmbed />
        </div>
      </section>
    </>
  );
}
