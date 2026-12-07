"use client";

import { motion } from "motion/react";
import { ease, useLive, usePhase } from "@/components/sections/ai-engine/shared";

const STEPS = [2800, 4400] as const;
const PICK = "50%";
const LIMIT = "75%";
const SEARCH = [null, "0%", "72%", "72%", PICK];
const TIMES = [0, 0.15, 0.6, 0.75, 1];

export function OfferVisual() {
  const { ref, calm, live } = useLive<HTMLDivElement>();
  const phase = usePhase(STEPS, live, calm);
  const settled = phase === 1;
  const at = settled ? PICK : live ? SEARCH : "0%";
  const travel =
    !settled && live
      ? { duration: 2.6, times: TIMES, ease: "easeInOut" as const }
      : { duration: calm ? 0 : 0.4, ease };
  const fade = { duration: calm ? 0 : 0.4, ease };

  return (
    <div className="flex flex-1 flex-col justify-center gap-5" ref={ref}>
      <p className="sr-only">The AI chose 10% off for Sam. Your maximum is 15%.</p>
      <div aria-hidden className="relative h-12">
        <motion.p
          animate={{ opacity: settled ? 0 : 1 }}
          className="absolute inset-x-0 bottom-0 text-sm text-white/60"
          initial={false}
          transition={fade}
        >
          Weighing an offer for Sam
        </motion.p>
        <motion.p
          animate={{ opacity: settled ? 1 : 0 }}
          className="absolute inset-x-0 bottom-0 flex items-baseline gap-2"
          initial={false}
          transition={fade}
        >
          <span className="font-bold text-4xl leading-none tracking-tight">10%</span>
          <span className="text-sm text-white/60">off, picked for Sam</span>
        </motion.p>
      </div>
      <div aria-hidden className="flex flex-col gap-3">
        <div className="relative h-5">
          <div className="absolute inset-y-1.5 left-0 rounded-l-full bg-white/10" style={{ width: LIMIT }} />
          <div
            className="absolute inset-y-1.5 right-0 rounded-r-full border border-white/20 border-dashed"
            style={{ left: LIMIT }}
          />
          <motion.div
            animate={{ width: at }}
            className="absolute inset-y-1.5 left-0 rounded-l-full bg-white/45"
            initial={{ width: "0%" }}
            transition={travel}
          />
          <span className="absolute inset-y-0 w-px bg-white/70" style={{ left: LIMIT }} />
          <motion.span
            animate={{ left: at }}
            className="absolute top-0 size-5 rounded-full bg-green ring-4 ring-ink"
            initial={{ left: "0%" }}
            style={{ x: "-50%" }}
            transition={travel}
          />
        </div>
        <div className="relative h-4 text-white/60 text-xs">
          <span className="absolute left-0">No offer</span>
          <span className="absolute whitespace-nowrap" style={{ left: LIMIT, transform: "translateX(-50%)" }}>
            Your max 15%
          </span>
        </div>
      </div>
    </div>
  );
}
