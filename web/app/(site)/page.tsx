import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { AiEngine } from "@/components/sections/ai-engine";
import { Automations } from "@/components/sections/automations";
import { LostRegularCalculator } from "@/components/sections/calculator";
import { Comparison, CtaBand } from "@/components/sections/comparison";
import { BuiltForCanada } from "@/components/sections/built-for-canada";
import { CustomerExperience } from "@/components/sections/customer-experience";
import { DemandGeneration } from "@/components/sections/demand-generation";
import { ExplainerSection } from "@/components/sections/explainer-section";
import { DashboardOnPhoto } from "@/components/sections/dashboard-on-photo";
import { FinalCta } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { LocalMission } from "@/components/sections/local-mission";
import { MerchantLogos } from "@/components/sections/merchant-logos";
import { HowItWorks } from "@/components/sections/how-it-works";
import { PosConnections } from "@/components/sections/pos-connections";
import { Pricing } from "@/components/sections/pricing";
import { OwnerBrief } from "@/components/sections/owner-brief";
import { Questions } from "@/components/sections/questions";
import { Testimonials } from "@/components/sections/testimonials";
import { WhoItsFor } from "@/components/sections/who-its-for";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <DashboardOnPhoto />
        <MerchantLogos />
        <AiEngine />
        <LocalMission />
        <ExplainerSection />
        <WhoItsFor />
        <HowItWorks />
        <OwnerBrief />
        <Automations />
        <CustomerExperience />
        <CtaBand />
        <Testimonials />
        <LostRegularCalculator />
        <Pricing />
        <Comparison />
        <PosConnections />
        <DemandGeneration />
        <BuiltForCanada />
        <Questions />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
