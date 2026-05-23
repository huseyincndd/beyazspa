import { AboutSection } from "@/components/AboutSection";
import { BenefitsSection } from "@/components/BenefitsSection";
import { ContactSection } from "@/components/ContactSection";
import { FacilitiesSection } from "@/components/FacilitiesSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { JsonLd } from "@/components/JsonLd";
import { PackagesSection } from "@/components/PackagesSection";
import { ReservationCtaSection } from "@/components/ReservationCtaSection";
import { SeoLocalSection } from "@/components/SeoLocalSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";

export default function Home() {
  return (
    <>
      <JsonLd />
      <div className="page-shell">
        <div className="hero-wrapper">
          <Header />
          <HeroSection />
        </div>
        <main>
          <AboutSection />
          <FacilitiesSection />
          <ReservationCtaSection />
          <BenefitsSection />
          <PackagesSection />
          <GallerySection />
          <TestimonialsSection />
          <FaqSection />
          <ContactSection />
          <SeoLocalSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
