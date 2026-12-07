"use client";

import { motion } from "motion/react";

const fade = "linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.5) 76%, rgba(0,0,0,0.35) 100%)";

export function FooterWordmark() {
  return (
    <div aria-hidden className="@container pointer-events-none w-full select-none overflow-hidden">
      <motion.div
        className="flex justify-center motion-reduce:transform-none! motion-reduce:opacity-100!"
        initial={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <div
          className="-mb-[0.305em] inline-flex items-center gap-[0.104em] whitespace-nowrap text-[clamp(3rem,24cqw,17rem)] text-ink leading-none opacity-[0.16]"
          style={{ maskImage: fade, WebkitMaskImage: fade }}
        >
          <span className="font-extrabold font-heading" style={{ letterSpacing: "-0.03em", lineHeight: 1 }}>
            Deal
          </span>
          <span className="flex size-[1.458em] shrink-0 items-center justify-center rounded-full bg-ink">
            <span
              className="font-cookie text-paper"
              style={{
                fontSize: "1.208em",
                lineHeight: 0.7,
                WebkitTextStroke: "0.03em var(--paper)",
                transform: "rotate(-6deg)",
              }}
            >
              Jo
            </span>
          </span>
        </div>
      </motion.div>
    </div>
  );
}
