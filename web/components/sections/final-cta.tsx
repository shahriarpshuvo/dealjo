import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function FinalCta() {
  return (
    <section
      aria-labelledby="cta-title"
      className="mx-auto w-full max-w-6xl scroll-mt-14 px-6 py-16 md:py-24 lg:px-8 lg:py-32"
      id="cta"
    >
      <Card className="items-center gap-6 rounded-2xl bg-ink px-6 py-16 text-center text-white md:py-24">
        <h2 className="max-w-2xl text-balance text-3xl font-bold tracking-tight sm:text-4xl" id="cta-title">
          Start bringing customers back this month.
        </h2>
        <p className="max-w-xl text-balance text-base leading-relaxed text-grey-300 sm:text-lg">
          It connects to the till you already use. Setup takes minutes and there are no contracts.
        </p>
        <Button render={<a href="/app" />} variant="green">
          Start free
        </Button>
      </Card>
    </section>
  );
}
