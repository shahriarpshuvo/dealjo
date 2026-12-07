import { Contrast } from "@/components/sections/demand-generation/contrast";
import { DemandLoop, Reveal } from "@/components/sections/demand-generation/loop";

export function DemandGeneration() {
  return (
    <section
      aria-label="Demand generation"
      className="mx-auto w-full max-w-6xl scroll-mt-14 px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32"
      id="demand"
    >
      <Reveal>
        <DemandLoop />
      </Reveal>
      <Contrast />
      <Reveal className="mx-auto mt-12 max-w-4xl text-center lg:mt-16" delay={0.1}>
        <p className="text-base text-muted-foreground sm:text-lg">
          <span className="block font-bold text-foreground">Your next customers already know you.</span>
          Demand generation for a local shop means bringing back the people who already liked you.
        </p>
      </Reveal>
    </section>
  );
}
