"use client";

import { Check } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

type Props = {
  shopName: string;
  ownerFirstName: string;
  broughtBack: number;
  revenue: string;
  drifting: number;
};

const glass =
  "rounded-3xl border border-white/15 bg-white/10 text-white shadow-2xl shadow-black/30 backdrop-blur-xl";

export function BriefMessages({ shopName, ownerFirstName, broughtBack, revenue, drifting }: Props) {
  const [state, setState] = useState<"ask" | "sent" | "later">("ask");
  const reduce = useReducedMotion();
  const enter = reduce ? {} : { opacity: 0, y: 16 };
  const shown = { opacity: 1, y: 0 };

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <motion.div
        className={`${glass} p-4`}
        initial={enter}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        whileInView={shown}
      >
        <div className="flex items-center gap-2 text-white/70 text-xs">
          <span className="flex size-5 items-center justify-center rounded-md bg-white font-bold text-[10px] text-ink">
            DJ
          </span>
          <span>DealJo for {shopName}</span>
          <span className="ms-auto">now</span>
        </div>
        <p className="mt-2 text-pretty text-[15px] leading-relaxed">
          Hi {ownerFirstName}, {broughtBack} regulars came back this month and spent {revenue}. {drifting} are
          starting to drift. Want me to send them a little hello?
        </p>
      </motion.div>

      <motion.div
        className={`${glass} p-4`}
        initial={enter}
        transition={{ delay: reduce ? 0 : 0.25, duration: 0.5 }}
        viewport={{ once: true }}
        whileInView={shown}
      >
        <AnimatePresence initial={false} mode="wait">
          {state === "ask" ? (
            <motion.div
              animate={{ opacity: 1 }}
              className="flex flex-col gap-3"
              exit={{ opacity: 0 }}
              initial={{ opacity: 0 }}
              key="ask"
            >
              <div>
                <p className="text-white/70 text-xs">Suggested for this week</p>
                <p className="mt-1 font-bold text-base">Nudge {drifting} regulars</p>
              </div>
              <div className="flex gap-2">
                <Button className="flex-1" onClick={() => setState("sent")} variant="green">
                  Approve
                </Button>
                <Button
                  className="flex-1 text-white hover:bg-white/10 hover:text-white"
                  onClick={() => setState("later")}
                  variant="ghost"
                >
                  Not now
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              animate={{ opacity: 1, scale: 1 }}
              aria-live="polite"
              className="flex items-center gap-3"
              exit={{ opacity: 0 }}
              initial={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
              key="done"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-green text-ink">
                <Check className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-bold text-base">
                  {state === "sent" ? `Sent to ${drifting} regulars` : "Saved for later"}
                </p>
                <p className="text-sm text-white/70">
                  {state === "sent" ? "In your voice, from your shop." : "Nothing was sent."}
                </p>
              </div>
              <button
                className="shrink-0 cursor-pointer text-white/70 text-xs underline-offset-2 hover:underline"
                onClick={() => setState("ask")}
                type="button"
              >
                Undo
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
