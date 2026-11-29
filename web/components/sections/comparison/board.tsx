"use client";

import { Check, Minus } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";
import { comparisonRows } from "./rows";

function Tick({ index, reduce }: { index: number; reduce: boolean | null }) {
  return (
    <motion.span
      aria-hidden
      className="flex size-6 shrink-0 items-center justify-center rounded-full bg-green text-ink shadow-[0_0_16px] shadow-green/50"
      initial={reduce ? false : { scale: 0, opacity: 0 }}
      transition={{ type: "spring", stiffness: 520, damping: 18, delay: 0.25 + index * 0.09 }}
      viewport={{ once: true, amount: 0.6 }}
      whileInView={{ scale: 1, opacity: 1 }}
    >
      <Check className="size-3.5" strokeWidth={3} />
    </motion.span>
  );
}

function Cross() {
  return (
    <span aria-hidden className="flex size-6 shrink-0 items-center justify-center rounded-full bg-grey-100 text-grey-400">
      <Minus className="size-3.5" strokeWidth={3} />
    </span>
  );
}

export function ComparisonBoard() {
  const reduce = useReducedMotion();
  const rise: Variants = {
    hidden: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 } }),
  };

  return (
    <>
      <div className="relative hidden md:grid md:grid-cols-[1fr_1fr_1.15fr]" role="table" aria-label="DealJo compared with loyalty tools">
        <motion.div
          aria-hidden
          className="pointer-events-none relative col-start-3 -my-4 overflow-hidden rounded-3xl bg-ink shadow-2xl shadow-ink/25"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          style={{ gridRow: `1 / ${comparisonRows.length + 2}` }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.3 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <div className="absolute -top-24 left-1/2 size-56 -translate-x-1/2 rounded-full bg-green/25 blur-3xl" />
        </motion.div>

        <div className="contents" role="row">
          <div className="col-start-1 row-start-1" role="columnheader">
            <span className="sr-only">Topic</span>
          </div>
          <div className="col-start-2 row-start-1 flex items-end px-6 pb-6 pt-8" role="columnheader">
            <span className="text-base text-grey-500">Loyalty tools</span>
          </div>
          <div className="relative col-start-3 row-start-1 flex items-end px-8 pb-6 pt-8" role="columnheader">
            <Logo scale={0.5} tone="dark" />
          </div>
        </div>

        {comparisonRows.map((row, i) => {
          const Icon = row.icon;
          const gridRow = { gridRowStart: i + 2 };
          return (
            <div className="contents" key={row.label} role="row">
              <motion.div
                className="col-start-1 flex items-center gap-3 border-t border-grey-100 py-6 pr-6"
                custom={i}
                initial="hidden"
                role="rowheader"
                style={gridRow}
                variants={rise}
                viewport={{ once: true, amount: 0.6 }}
                whileInView="show"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-grey-50 text-ink">
                  <Icon className="size-5" />
                </span>
                <span className="text-base font-bold text-ink">{row.label}</span>
              </motion.div>
              <motion.div
                className="col-start-2 flex items-center gap-3 border-t border-grey-100 px-6 py-6"
                custom={i}
                initial="hidden"
                role="cell"
                style={gridRow}
                variants={rise}
                viewport={{ once: true, amount: 0.6 }}
                whileInView="show"
              >
                <Cross />
                <span className="text-base leading-snug text-grey-500">{row.loyalty}</span>
              </motion.div>
              <div
                className={cn("relative col-start-3 flex items-center gap-3 px-8 py-6", i > 0 && "border-t border-white/10")}
                role="cell"
                style={gridRow}
              >
                <Tick index={i} reduce={reduce} />
                <span className="text-base font-bold leading-snug text-white">{row.dealjo}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col gap-4 md:hidden">
        {comparisonRows.map((row, i) => {
          const Icon = row.icon;
          return (
            <motion.div
              className="overflow-hidden rounded-2xl border border-grey-100 bg-background"
              custom={i}
              initial="hidden"
              key={row.label}
              variants={rise}
              viewport={{ once: true, amount: 0.4 }}
              whileInView="show"
            >
              <div className="flex items-center gap-3 px-5 pb-4 pt-5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-grey-50 text-ink">
                  <Icon className="size-4.5" />
                </span>
                <h3 className="text-base font-bold text-ink">{row.label}</h3>
              </div>
              <div className="relative mx-2 overflow-hidden rounded-xl bg-ink px-4 py-4">
                <div aria-hidden className="absolute -right-10 -top-10 size-28 rounded-full bg-green/20 blur-2xl" />
                <div className="relative flex items-start gap-3">
                  <Tick index={0} reduce={reduce} />
                  <div className="flex flex-col gap-1.5">
                    <Logo scale={0.26} tone="dark" />
                    <span className="text-base font-bold leading-snug text-white">{row.dealjo}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 px-6 py-4">
                <Cross />
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-grey-400">Loyalty tools</span>
                  <span className="text-sm leading-snug text-grey-500">{row.loyalty}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </>
  );
}
