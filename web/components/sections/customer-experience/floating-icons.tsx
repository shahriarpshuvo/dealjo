"use client";

import { BellIcon, GiftIcon, type LucideIcon, QrCodeIcon, StarIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const bubbles: { icon: LucideIcon; className: string; delay: number; tone: string }[] = [
  { icon: QrCodeIcon, className: "left-[30%] -top-20", delay: 0, tone: "bg-green text-ink" },
  { icon: StarIcon, className: "right-[30%] -top-24", delay: 0.6, tone: "bg-card text-ink" },
  { icon: GiftIcon, className: "left-[8%] -bottom-20", delay: 1.2, tone: "bg-card text-ink" },
  { icon: BellIcon, className: "right-[6%] -bottom-16", delay: 1.8, tone: "bg-ink text-white" },
];

export function FloatingIcons() {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-10 hidden lg:block">
      {bubbles.map(({ icon: Icon, className, delay, tone }) => (
        <motion.span
          animate={reduce ? undefined : { y: [0, -10, 0] }}
          className={cn("absolute rounded-full bg-green/15 p-2.5", className)}
          key={className}
          transition={{ duration: 4, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY, delay }}
        >
          <span className={cn("flex size-12 items-center justify-center rounded-full shadow-lg shadow-ink/10", tone)}>
            <Icon className="size-5" />
          </span>
        </motion.span>
      ))}
    </div>
  );
}
