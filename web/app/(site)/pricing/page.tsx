import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { FinalCta } from "@/components/sections/final-cta";
import { Pricing } from "@/components/sections/pricing";
import { Questions } from "@/components/sections/questions";

export const metadata: Metadata = {
  title: "Pricing, DealJo",
  description: "Free, Grow at $89 a month, Pro at $249 a month, and Custom for 4 or more locations. One flat price, no contracts.",
};

export default function PricingPage() {
  return (
    <>
      <SiteNav />
      <main>
        <Pricing />
        <Questions />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
