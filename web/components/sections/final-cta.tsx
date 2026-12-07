import Image from "next/image";
import { Reveal } from "@/components/sections/lower/reveal";
import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="relative isolate scroll-mt-14 overflow-hidden bg-ink" id="cta">
      <Image
        alt="A smiling barista behind the counter of a busy cafe"
        className="-z-20 object-cover"
        fill
        sizes="100vw"
        src="/photos/cafe1.jpg"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink/70" />
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 py-24 text-center text-white md:py-32 lg:py-40">
        <h2 className="text-balance font-bold text-4xl tracking-tight sm:text-5xl" id="cta-title">
          Keep the regulars you worked hard to win
        </h2>
        <p className="max-w-xl text-balance text-base text-white/85 sm:text-lg">
          Connect your till in minutes. DealJo spots who is drifting and brings them back for you.
        </p>
        <Button render={<a href="/app" />} size="lg" variant="green">
          Start free
        </Button>
      </Reveal>
    </section>
  );
}
