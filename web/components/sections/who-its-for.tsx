import { Reveal } from "@/components/sections/reveal";
import { ShopShowcase } from "@/components/sections/who-its-for/showcase";

export function WhoItsFor() {
  return (
    <section
      aria-label="Who it is for"
      className="mx-auto w-full max-w-6xl scroll-mt-14 px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32"
      id="who-its-for"
    >
      <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="max-w-xl text-balance font-bold text-3xl leading-tight tracking-tight sm:text-4xl">
          Made for shops that live on regulars
        </h2>
        <p className="max-w-sm text-pretty text-base text-muted-foreground leading-relaxed md:text-end">
          Every kind of shop has its own rhythm. DealJo learns it and writes the right note.
        </p>
      </Reveal>
      <Reveal className="mt-12 lg:mt-16" delay={0.08}>
        <ShopShowcase />
      </Reveal>
      <Reveal className="mx-auto mt-12 max-w-4xl text-center lg:mt-16" delay={0.1}>
        <p className="text-balance font-bold text-foreground text-xl tracking-tight sm:text-2xl">
          Every regular we bring back keeps a shop on its street.
        </p>
      </Reveal>
    </section>
  );
}
