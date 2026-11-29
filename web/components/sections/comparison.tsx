import { CtaBand as CtaPanel } from "@/components/sections/comparison/cta-band";
import { ComparisonBoard } from "@/components/sections/comparison/board";

export function Comparison() {
  return (
    <section
      aria-labelledby="comparison-title"
      className="mx-auto flex w-full max-w-6xl scroll-mt-14 flex-col gap-16 px-4 py-16 sm:px-6 md:gap-24 md:py-24 lg:px-8 lg:py-32"
      id="comparison"
    >
      <div className="flex flex-col gap-12 md:gap-16">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl" id="comparison-title">
            Not another loyalty program
          </h2>
          <p className="text-balance text-base text-grey-500 sm:text-lg">
            Loyalty tools wait for customers to return. DealJo goes and gets them.
          </p>
        </div>
        <ComparisonBoard />
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <CtaPanel />
    </section>
  );
}
