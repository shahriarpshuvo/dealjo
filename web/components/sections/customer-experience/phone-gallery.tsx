"use client";

import { motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { PhoneFrame } from "./phone-frame";
import { OfferScreen, ProgressScreen, WelcomeScreen, WinBackScreen } from "./screens";

const phones = [
  { label: "Welcome screen after scanning the QR code", caption: "Scan at the counter", Screen: WelcomeScreen, tilt: "lg:-rotate-6 lg:translate-y-10" },
  { label: "Stamp card and rewards progress", caption: "See their progress", Screen: ProgressScreen, tilt: "lg:-rotate-2 lg:-translate-y-2" },
  { label: "This week's offer with Apple Wallet", caption: "Get a real offer", Screen: OfferScreen, tilt: "lg:rotate-2 lg:-translate-y-2" },
  { label: "Win back text message", caption: "Hear from you again", Screen: WinBackScreen, tilt: "lg:rotate-6 lg:translate-y-10" },
];

export function PhoneGallery() {
  const reduce = useReducedMotion();
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function onScroll() {
    const el = scroller.current;
    if (!el) return;
    const step = el.scrollWidth / phones.length;
    setActive(Math.min(phones.length - 1, Math.round(el.scrollLeft / step)));
  }

  function goTo(i: number) {
    const el = scroller.current;
    const child = el?.children[i] as HTMLElement | undefined;
    if (!el || !child) return;
    el.scrollTo({ left: child.offsetLeft - (el.clientWidth - child.clientWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <div>
      <div
        className="relative -mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[calc(50%-120px)] pt-4 pb-10 [scrollbar-width:none] lg:mx-0 lg:snap-none lg:justify-center lg:gap-0 lg:overflow-visible lg:px-0 lg:pt-6 lg:pb-16 [&::-webkit-scrollbar]:hidden"
        onScroll={onScroll}
        ref={scroller}
      >
        {phones.map(({ label, caption, Screen, tilt }, i) => (
          <motion.div
            className={cn("relative shrink-0 snap-center lg:-mx-4 xl:mx-1", tilt, (i === 1 || i === 2) && "lg:z-10")}
            initial={reduce ? false : { opacity: 0, y: 40 }}
            key={label}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.3 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <PhoneFrame className="w-[240px] xl:w-[260px]" label={label}>
              <Screen />
            </PhoneFrame>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              <span className="mr-1.5 font-bold text-foreground tabular-nums">{i + 1}</span>
              {caption}
            </p>
          </motion.div>
        ))}
      </div>
      <div className="flex justify-center gap-2 lg:hidden">
        {phones.map(({ label }, i) => (
          <button
            aria-current={active === i}
            aria-label={`Show screen ${i + 1}`}
            className={cn("h-2 rounded-full transition-all", active === i ? "w-6 bg-ink" : "w-2 bg-ink/20")}
            key={label}
            onClick={() => goTo(i)}
            type="button"
          />
        ))}
      </div>
    </div>
  );
}
