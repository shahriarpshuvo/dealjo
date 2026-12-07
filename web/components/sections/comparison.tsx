import { CtaBand as CtaPanel } from "@/components/sections/comparison/cta-band";
import { RivalsBoard } from "@/components/sections/rivals/board";

export function Comparison() {
  return (
    <section
      aria-labelledby="comparison-title"
      className="mx-auto flex w-full max-w-6xl scroll-mt-14 flex-col gap-16 px-4 sm:px-6 md:gap-24 lg:px-8 py-20 md:py-28 lg:py-32"
      id="comparison"
    >
      <div className="flex flex-col gap-12 md:gap-16">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl" id="comparison-title">
            Not another loyalty program
          </h2>
          <p className="text-balance text-base text-grey-500 sm:text-lg">
            Loyalty tools wait for customers to return. DealJo goes and gets them. Here is how it differs from four
            tools shop owners weigh.
          </p>
        </div>
        <div>
          <RivalsBoard />
          <p className="mt-6 text-center text-grey-500 text-xs">
            Based on each company&apos;s public website, December 2026.
          </p>
        </div>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32">
      <CtaPanel />
    </section>
  );
}
