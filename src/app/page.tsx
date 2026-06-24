import { BeforeAfterSection } from "@/components/home/BeforeAfterSection";
import { ClientsSection } from "@/components/home/ClientsSection";
import { ContactSection } from "@/components/home/ContactSection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { HeroBanner } from "@/components/home/HeroBanner";
import { IntroSection } from "@/components/home/IntroSection";
import { MapSection } from "@/components/home/MapSection";
import { StatsSection } from "@/components/home/StatsSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <IntroSection />
      <FeaturedProducts />
      <WhyChooseUs />
      <BeforeAfterSection />
      <StatsSection />
      <ClientsSection />
      <TestimonialsSection />
      <ContactSection />
      <MapSection />
    </>
  );
}
