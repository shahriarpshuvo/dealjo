"use client";

import { motion } from "motion/react";
import { CountUp, RhythmLine, ease, useLive } from "@/components/sections/ai-engine/shared";
import { cn } from "@/lib/utils";

const NUDGED = 84;
const HOLDOUT = 44;
const KEPT = [true, true, true, true, true];
const LOST = [true, true, true, false, false];

export function ProofVisual() {
  const { ref, calm, seen } = useLive<HTMLDivElement>();
  const move = (delay: number) => ({ duration: calm ? 0 : 0.7, delay: calm ? 0 : delay, ease });

  const bar = (width: number, tone: string, delay: number) => (
    <div className="h-3 overflow-hidden rounded-full bg-white/[0.07]">
      <motion.div
        animate={{ width: seen ? `${width}%` : "0%" }}
        className={cn("h-full rounded-full", tone)}
        initial={{ width: "0%" }}
        transition={move(delay)}
      />
    </div>
  );

  return (
    <div className="grid gap-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-end sm:gap-10" ref={ref}>
      <div>
        <p className="font-bold text-5xl leading-none tracking-tight">
          <CountUp delay={0.5} duration={1.2} prefix="$" start={seen} value={3120} />
        </p>
        <p className="mt-2 text-sm text-white/60">brought back this month</p>
      </div>
      <div className="flex flex-col gap-2">
        <p className="flex items-center gap-2.5 text-white/80 text-xs">
          <RhythmLine className="w-10" marks={KEPT} />
          Nudged group
        </p>
        {bar(NUDGED, "bg-green", 0.2)}
        <motion.div
          animate={{ opacity: seen ? 1 : 0 }}
          aria-hidden
          className="relative h-2"
          initial={{ opacity: 0 }}
          transition={move(1)}
        >
          <span
            className="absolute inset-y-0 border-white/40 border-x border-b"
            style={{ left: `${HOLDOUT}%`, width: `${NUDGED - HOLDOUT}%` }}
          />
        </motion.div>
        <motion.p
          animate={{ opacity: seen ? 1 : 0 }}
          className="text-white/80 text-xs"
          initial={{ opacity: 0 }}
          style={{ paddingLeft: `${HOLDOUT}%` }}
          transition={move(1)}
        >
          Brought back by DealJo
        </motion.p>
        <p className="mt-1 flex items-center gap-2.5 text-white/80 text-xs">
          <RhythmLine className="w-10" marks={LOST} />
          Holdout group, no nudge
        </p>
        {bar(HOLDOUT, "bg-white/30", 0.35)}
      </div>
    </div>
  );
}
