import { MapPinIcon, ShieldCheckIcon, StoreIcon } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/sections/reveal";

const POINTS = [
  {
    icon: MapPinIcon,
    title: "Made for main street",
    body: "Built around how neighbourhood shops work, from morning rush to quiet Tuesday.",
  },
  {
    icon: StoreIcon,
    title: "Your name, not ours",
    body: "Every message goes out in your shop's name, with your logo and your voice.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Consent built in",
    body: "Customers opt in at the counter and can unsubscribe whenever they like.",
  },
];

export function BuiltForCanada() {
  return (
    <section className="mx-auto w-full max-w-6xl scroll-mt-14 px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32" id="canada">
      <Reveal className="relative isolate overflow-hidden rounded-2xl border bg-muted">
        <div className="relative min-h-96 sm:aspect-[16/9] sm:min-h-0 lg:aspect-[21/9]">
          <Image
            alt="People walking along Stephen Avenue in downtown Calgary in autumn"
            className="object-cover"
            fill
            sizes="(min-width: 1152px) 1088px, 100vw"
            src="/images/canada/stephen-avenue-calgary.jpg"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/0" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-8 lg:p-10">
            <h2 className="max-w-xl text-balance font-bold text-3xl leading-tight tracking-tight sm:text-4xl">
              Built for Canada&apos;s neighbourhood shops
            </h2>
            <p className="mt-3 max-w-lg text-pretty text-base text-white/85 sm:text-lg">
              Made for the cafes, salons and boutiques that live on their regulars.
            </p>
          </div>
        </div>
      </Reveal>
      <ul className="mt-4 grid gap-4 md:grid-cols-3">
        {POINTS.map((point, index) => (
          <li className="grid" key={point.title}>
            <Reveal className="h-full rounded-2xl border bg-card p-6 shadow-xs/5" delay={index * 0.08}>
              <span className="flex size-9 items-center justify-center rounded-full bg-green/15 text-ink">
                <point.icon aria-hidden className="size-4" />
              </span>
              <h3 className="mt-4 font-bold">{point.title}</h3>
              <p className="mt-1 min-h-[2lh] text-pretty text-muted-foreground text-sm leading-relaxed">{point.body}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
