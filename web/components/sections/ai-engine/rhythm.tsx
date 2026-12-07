"use client";

import { FlagIcon } from "lucide-react";
import { motion } from "motion/react";
import { ease, useLive, usePhase } from "@/components/sections/ai-engine/shared";
import { cn } from "@/lib/utils";

const VISITS = [6, 20.5, 35, 49.5, 64];
const LAST = 64;
const DUE = 78.5;
const TODAY = 94;
const STEPS = [1800, 2200, 1600, 2400] as const;
const centre = { x: "-50%", y: "-50%" };

export function RhythmVisual() {
  const { ref, calm, seen, live } = useLive<HTMLDivElement>();
  const phase = usePhase(STEPS, live, calm);
  const move = (duration: number, delay = 0) => ({ duration: calm ? 0 : duration, delay: calm ? 0 : delay, ease });
  const reach = phase === 0 ? 0 : phase === 1 ? (DUE - LAST) / (TODAY - LAST) : 1;

  return (
    <div className="flex flex-col gap-6" ref={ref}>
      <div className="flex items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/10 font-bold text-xs">
          SO
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-bold text-sm">Sam Okafor</p>
          <p className="truncate text-white/60 text-xs">Regular at Juniper Coffee</p>
        </div>
        <span className="shrink-0 rounded-full border border-white/10 px-2.5 py-1 text-white/80 text-xs">
          Every 9 days
        </span>
      </div>
      <p className="sr-only">
        Sam usually visits every 9 days. DealJo projected his next visit, saw it was missed and flagged him as
        drifting.
      </p>
      <div aria-hidden className="relative h-28">
        <div className="absolute inset-x-0 top-14 h-px bg-white/15" />
        <motion.div
          animate={{ scaleX: reach }}
          className="absolute top-14 h-px origin-left bg-white/55"
          initial={{ scaleX: 0 }}
          style={{ left: `${LAST}%`, width: `${TODAY - LAST}%` }}
          transition={move(phase === 0 ? 0.5 : 1.3)}
        />
        {VISITS.map((at, i) => (
          <motion.span
            animate={{ opacity: seen ? 1 : 0, scale: seen ? 1 : 0.4 }}
            className="absolute top-14 size-3.5 rounded-full bg-green"
            initial={{ opacity: 0, scale: 0.4 }}
            key={at}
            style={{ left: `${at}%`, ...centre }}
            transition={move(0.45, 0.2 + i * 0.12)}
          />
        ))}
        {live && phase === 1 ? (
          <motion.span
            animate={{ scale: [1, 2.4], opacity: [0.7, 0] }}
            className="absolute top-14 size-5 rounded-full border border-green"
            initial={{ opacity: 0 }}
            style={{ left: `${DUE}%`, ...centre }}
            transition={{ duration: 0.9, delay: 0.4, repeat: 1, ease: "easeOut" }}
          />
        ) : null}
        <motion.span
          animate={{ opacity: phase === 0 ? 0 : 1, scale: phase === 0 ? 0.6 : 1 }}
          className={cn(
            "absolute top-14 size-5 rounded-full border-2 bg-ink transition-colors duration-500",
            phase >= 2 ? "border-white/60" : "border-green",
          )}
          initial={{ opacity: 0, scale: 0.6 }}
          style={{ left: `${DUE}%`, ...centre }}
          transition={move(0.5)}
        />
        <motion.span
          animate={{ opacity: phase >= 2 ? 1 : 0 }}
          className="absolute top-14 size-1.5 rounded-full bg-white"
          initial={{ opacity: 0 }}
          style={{ left: `${TODAY}%`, ...centre }}
          transition={move(0.4, phase >= 2 ? 0.9 : 0)}
        />
        <motion.span
          animate={{ scaleY: phase === 3 ? 1 : 0 }}
          className="absolute top-7 h-7 w-px origin-bottom bg-white/40"
          initial={{ scaleY: 0 }}
          style={{ left: `${TODAY}%` }}
          transition={move(0.4)}
        />
        <motion.span
          animate={{ opacity: phase === 3 ? 1 : 0, y: phase === 3 ? 0 : 6 }}
          className="absolute top-0 right-0 inline-flex h-7 items-center gap-1.5 rounded-full bg-white px-2.5 font-bold text-ink text-xs"
          initial={{ opacity: 0, y: 6 }}
          transition={move(0.45, phase === 3 ? 0.25 : 0)}
        >
          <FlagIcon className="size-3.5" />
          Drifting
        </motion.span>
        <span className="absolute top-19 left-0 text-white/50 text-xs">Sam's visits</span>
        <motion.span
          animate={{ opacity: phase === 0 ? 0 : 1 }}
          className="absolute top-19 whitespace-nowrap text-white/80 text-xs"
          initial={{ opacity: 0 }}
          style={{ left: `${DUE}%`, x: "-50%" }}
          transition={move(0.4)}
        >
          {phase >= 2 ? "Missed" : "Expected"}
        </motion.span>
      </div>
    </div>
  );
}
