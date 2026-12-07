"use client";

import { motion } from "motion/react";
import { ease, useLive, usePhase } from "@/components/sections/ai-engine/shared";
import { cn } from "@/lib/utils";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const ROWS = ["1221232", "2332343", "1221222", "0111121", "1121232", "0010121"];
const TONES = ["bg-white/[0.04]", "bg-white/[0.08]", "bg-white/[0.13]", "bg-white/[0.19]", "bg-white/[0.26]"];
const cell = (row: number, col: number) => row * DAYS.length + col;
const BEST = cell(1, 3);
const PATH = [cell(4, 5), cell(0, 6), cell(2, 1), cell(1, 5), BEST];
const STEPS = [450, 450, 450, 450, 4600] as const;
const LAST_ROW = ROWS.length - 1;

export function MomentVisual() {
  const { ref, calm, seen, live } = useLive<HTMLDivElement>();
  const phase = usePhase(STEPS, live, calm);
  const settled = phase === PATH.length - 1;
  const cursor = PATH[phase];

  return (
    <div className="flex flex-col gap-3" ref={ref}>
      <p className="sr-only">A week of sending times. Thursday morning is the best moment to reach Sam.</p>
      <div aria-hidden className="grid grid-cols-[2.5rem_repeat(7,minmax(0,1fr))] gap-1">
        <span />
        {DAYS.map((day) => (
          <span className="pb-1 text-center text-white/50 text-xs" key={day}>
            {day.charAt(0)}
          </span>
        ))}
        {ROWS.map((row, r) => (
          <div className="contents" key={row}>
            <span className="flex h-5 items-center text-white/50 text-xs">
              {r === 0 ? "Open" : r === LAST_ROW ? "Close" : ""}
            </span>
            {row.split("").map((level, c) => {
              const id = cell(r, c);
              return (
                <span
                  className={cn(
                    "h-5 rounded-md transition-[background-color,box-shadow] duration-300 motion-reduce:transition-none",
                    settled && id === BEST ? "bg-green" : TONES[Number(level)],
                    seen && !settled && id === cursor && "ring-1 ring-white/80",
                  )}
                  key={id}
                />
              );
            })}
          </div>
        ))}
      </div>
      <motion.p
        animate={{ opacity: settled ? 1 : 0 }}
        className="text-white/80 text-xs"
        initial={{ opacity: 0 }}
        transition={{ duration: calm ? 0 : 0.4, ease }}
      >
        Thursday morning suits Sam best
      </motion.p>
    </div>
  );
}
