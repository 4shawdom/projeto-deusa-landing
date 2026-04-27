import { Header } from "@/components/landing/Header";
import { HeroSection } from "@/components/landing/HeroSection";
import { StatsSection } from "@/components/landing/StatsSection";
import { IdentificationSection } from "@/components/landing/IdentificationSection";
import { EnemySection } from "@/components/landing/EnemySection";
import { BigIdeaSection } from "@/components/landing/BigIdeaSection";
import { ProductIntroSection } from "@/components/landing/ProductIntroSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { BeforeAfterSection } from "@/components/landing/BeforeAfterSection";
import { TransformationTimelineSection } from "@/components/landing/TransformationTimelineSection";
import { ObjectionsSection } from "@/components/landing/ObjectionsSection";
import { OfferSection } from "@/components/landing/OfferSection";
import { FutureVisionSection } from "@/components/landing/FutureVisionSection";
import { FinalCta } from "@/components/landing/FinalCta";
import { Footer } from "@/components/landing/Footer";

const Index = () => (
  <div className="min-h-screen bg-background overflow-x-hidden">
    <Header />
    <HeroSection />
    <StatsSection />
    <IdentificationSection />
    <EnemySection />
    <BigIdeaSection />
    <ProductIntroSection />
    <FeaturesSection />
    <BeforeAfterSection />
    <TestimonialsSection />
    <TransformationTimelineSection />
    <ObjectionsSection />
    <FutureVisionSection />
    <OfferSection />
    <FinalCta />
    <Footer />
  </div>
);

export default Index;
