import { AutomationsBento } from "@/components/home/automations-bento";
import { CustomerExperience } from "@/components/home/customer-experience";
import { FinalCta } from "@/components/home/final-cta";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { Problem } from "@/components/home/problem";
import { WhoItsFor } from "@/components/home/who-its-for";
import { Comparison } from "@/components/home/comparison";

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <HowItWorks />
      <AutomationsBento />
      <CustomerExperience />
      <Comparison />
      <WhoItsFor />
      <FinalCta />
    </>
  );
}
