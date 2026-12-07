import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function CtaBand() {
  return (
    <div className="relative isolate overflow-hidden rounded-3xl bg-ink px-6 py-20 text-center sm:px-12 md:py-28">
      <Image
        alt="A customer tapping to pay while the owner smiles across the cafe counter"
        className="-z-20 object-cover"
        fill
        sizes="(min-width: 1152px) 1088px, 100vw"
        src="/photos/cafe4.jpg"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-ink/65" />
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-8">
        <h2 className="text-balance font-bold text-3xl text-white tracking-tight sm:text-5xl" id="comparison-cta-title">
          Bring your regulars back
        </h2>
        <Button render={<a href="/app" />} size="lg" variant="green">
          Start free
          <ArrowRight />
        </Button>
      </div>
    </div>
  );
}
