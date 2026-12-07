import { RivalsBoard } from "@/components/sections/rivals/board";
import { Reveal } from "@/components/sections/reveal";

export function Rivals() {
  return (
    <section className="mx-auto w-full max-w-6xl scroll-mt-14 px-4 py-16 sm:px-6 lg:px-8 lg:py-24" id="rivals">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="text-balance font-bold text-3xl leading-tight tracking-tight sm:text-4xl">
          Four good tools. One built to bring regulars back.
        </h2>
        <p className="mt-4 text-pretty text-base text-muted-foreground sm:text-lg">
          Each of these does its own job well. Here is where DealJo takes a different road.
        </p>
      </Reveal>
      <Reveal className="mt-10 lg:mt-14" delay={0.08}>
        <RivalsBoard />
      </Reveal>
      <p className="mt-6 text-center text-muted-foreground text-xs">
        Based on each company&apos;s public website, December 2026.
      </p>
    </section>
  );
}
