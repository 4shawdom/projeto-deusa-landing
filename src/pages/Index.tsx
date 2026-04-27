import { Header } from "@/components/landing/Header";
import { HeroSection } from "@/components/landing/HeroSection";
import { IdentificationSection } from "@/components/landing/IdentificationSection";
import { EnemySection } from "@/components/landing/EnemySection";
import { BigIdeaSection } from "@/components/landing/BigIdeaSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { BeforeAfterSection } from "@/components/landing/BeforeAfterSection";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { OfferSection } from "@/components/landing/OfferSection";
import { FinalCta } from "@/components/landing/FinalCta";
import { Footer } from "@/components/landing/Footer";

const Index = () => (
  <div className="min-h-screen bg-background overflow-x-hidden">
    <Header />
    <HeroSection />
    <IdentificationSection />
    <EnemySection />
    <BigIdeaSection />
    <HowItWorksSection />
    <FeaturesSection />
    <BeforeAfterSection />
    <TestimonialsSection />
    <OfferSection />
    <FinalCta />
    <Footer />
  </div>
);

export default Index;
