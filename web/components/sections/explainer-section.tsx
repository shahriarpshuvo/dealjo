import { Explainer } from "@/components/sections/how-it-works/explainer";
import { Reveal } from "@/components/sections/reveal";

export function ExplainerSection() {
  return (
    <section className="mx-auto w-full max-w-6xl scroll-mt-14 px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32" id="explainer">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="text-balance font-bold text-3xl leading-tight tracking-tight sm:text-4xl">
          See DealJo in action
        </h2>
        <p className="mt-4 text-pretty text-base text-muted-foreground sm:text-lg">
          One regular, from a missed visit to a sale back at your till.
        </p>
      </Reveal>
      <Reveal className="mt-12 lg:mt-20" delay={0.08}>
        <Explainer />
      </Reveal>
    </section>
  );
}
