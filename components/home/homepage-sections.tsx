import { ConversionBandSection } from "@/components/sections/conversion-band-section";
import { DoctorsSection } from "@/components/sections/doctors-section";
import { FAQSection } from "@/components/sections/faq-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ResultsSection } from "@/components/sections/results-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { TreatmentsSection } from "@/components/sections/treatments-section";
import { TrustBarSection } from "@/components/sections/trust-bar-section";
import { WhyChooseUsSection } from "@/components/sections/why-choose-us-section";

export function HomepageSections() {
  return (
    <>
      <HeroSection />
      <TrustBarSection />
      <WhyChooseUsSection />
      <DoctorsSection />
      <TreatmentsSection />
      <ResultsSection />
      <TestimonialsSection />
      <FAQSection />
      <ConversionBandSection />
    </>
  );
}
