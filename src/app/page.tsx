import HeroSection from "@/components/site/HeroSection";
import ProblemSection from "@/components/site/ProblemSection";
import PromiseSection from "@/components/site/PromiseSection";
import HowItWorksSection from "@/components/site/HowItWorksSection";
import ControlModesSection from "@/components/site/ControlModesSection";
import InterfacePreviewSection from "@/components/site/InterfacePreviewSection";
import TechnologySection from "@/components/site/TechnologySection";
import PricingSection from "@/components/site/PricingSection";
import TrustSection from "@/components/site/TrustSection";
import FAQSection from "@/components/site/FAQSection";
import FinalCTA from "@/components/site/FinalCTA";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <PromiseSection />
      <HowItWorksSection />
      <ControlModesSection />
      <InterfacePreviewSection />
      <TechnologySection />
      <PricingSection />
      <TrustSection />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
