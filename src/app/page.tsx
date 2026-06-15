import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { StatsSection } from "@/components/sections/StatsSection";
import { ServiceTracker } from "@/components/sections/ServiceTracker";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { PriceEstimator } from "@/components/sections/PriceEstimator";
import { BookingSection } from "@/components/sections/BookingSection";
import { AIChatbot } from "@/components/sections/AIChatbot";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <BeforeAfterSection />
      <WhyChooseUs />
      <StatsSection />
      <ServiceTracker />
      <TestimonialsSection />
      <PriceEstimator />
      <BookingSection />
      <AIChatbot />
    </>
  );
}
