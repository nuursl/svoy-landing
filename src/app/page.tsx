import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { Marquee } from "@/components/Marquee";
import { ProblemSection } from "@/components/ProblemSection";
import { SolutionSection } from "@/components/SolutionSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { DemoSection } from "@/components/DemoSection";
import { ComparisonSection } from "@/components/ComparisonSection";
import { PricingSection } from "@/components/PricingSection";
import { CaseSection } from "@/components/CaseSection";
import { FaqSection } from "@/components/FaqSection";
import { CtaFormSection } from "@/components/CtaFormSection";
import { Footer } from "@/components/Footer";
import { MobileStickyCta } from "@/components/MobileStickyCta";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <Marquee />
        <ProblemSection />
        <SolutionSection />
        <FeaturesSection />
        <DemoSection />
        <ComparisonSection />
        <PricingSection />
        <CaseSection />
        <FaqSection />
        <CtaFormSection />
      </main>
      <Footer />
      <MobileStickyCta />
    </>
  );
}
