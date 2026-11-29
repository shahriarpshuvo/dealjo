import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaBand() {
  return (
    <div className="relative isolate overflow-hidden rounded-3xl bg-ink px-6 py-16 text-center sm:px-12 md:py-24">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.07] [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div aria-hidden className="absolute -bottom-40 left-1/2 -z-10 size-[28rem] -translate-x-1/2 rounded-full bg-green/20 blur-3xl" />
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-grey-300">
          <span aria-hidden className="size-1.5 rounded-full bg-green" />
          Early access is open
        </span>
        <h2 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl" id="comparison-cta-title">
          Bring your regulars back
        </h2>
        <p className="max-w-lg text-balance text-base leading-relaxed text-grey-300 sm:text-lg">
          Connect your till, approve the first nudge and see who comes back.
        </p>
        <div className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Button className="w-full font-bold sm:w-auto" render={<a href="/app" />} size="lg" variant="green">
            Get started for free
            <ArrowRight />
          </Button>
        </div>
      </div>
    </div>
  );
}
