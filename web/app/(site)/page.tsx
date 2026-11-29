import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { Automations } from "@/components/sections/automations";
import { LostRegularCalculator } from "@/components/sections/calculator";
import { Comparison, CtaBand } from "@/components/sections/comparison";
import { CustomerExperience } from "@/components/sections/customer-experience";
import { DashboardOnPhoto } from "@/components/sections/dashboard-on-photo";
import { FinalCta } from "@/components/sections/final-cta";
import { Hero } from "@/components/sections/hero";
import { MerchantLogos } from "@/components/sections/merchant-logos";
import { HowItWorks } from "@/components/sections/how-it-works";
import { OwnerBrief } from "@/components/sections/owner-brief";
import { PosConnections } from "@/components/sections/pos-connections";
import { Problem } from "@/components/sections/problem";
import { Questions } from "@/components/sections/questions";
import { Rules } from "@/components/sections/rules";
import { WhoItsFor } from "@/components/sections/who-its-for";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <DashboardOnPhoto />
        <MerchantLogos />
        <PosConnections />
        <Problem />
        <HowItWorks />
        <Rules />
        <Automations />
        <OwnerBrief />
        <CustomerExperience />
        <CtaBand />
        <LostRegularCalculator />
        <Comparison />
        <WhoItsFor />
        <Questions />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
