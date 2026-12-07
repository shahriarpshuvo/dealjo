import Link from "next/link";
import { HeroWordSlider } from "@/components/sections/hero-word-slider";
import { Button } from "@/components/ui/button";

const heroWords = [
  "regulars.",
  "repeat buys.",
  "loyal fans.",
  "habits.",
  "referrals.",
  "reviews.",
  "revenue.",
];

export function Hero() {
  return (
    <section
      className="mx-auto w-full max-w-6xl scroll-mt-14 px-6 pt-14 pb-12 md:pt-20 md:pb-16 lg:px-8 lg:pt-24 lg:pb-24"
      id="hero"
    >
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <h1 className="text-balance font-heading text-[40px] leading-[1.22] font-bold tracking-tight sm:text-[52px] lg:whitespace-nowrap lg:text-[56px] xl:text-[60px]">
          Turn first visits
          <br />
          into <HeroWordSlider words={heroWords} />
        </h1>
        <div className="flex min-w-0 flex-col items-start gap-6 lg:w-[27rem] lg:shrink-0">
          <p className="max-w-[27rem] text-balance text-[17px] leading-relaxed text-muted-foreground">
            DealJo is the AI Repeat Demand Engine for local shops. It learns each customer's rhythm
            from your till and brings them back when they drift.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" render={<Link href="/app" />}>
              Start free
            </Button>
            <Button size="lg" variant="outline" render={<Link href="#how-it-works" />}>
              How it works
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
