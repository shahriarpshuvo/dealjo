"use client";

import { motion, MotionConfig, useInView, useReducedMotion } from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

function useReducedMotionSafe() {
  const prefers = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && Boolean(prefers);
}

export interface BentoRow {
  label: string;
  on: boolean;
  result: string;
}

export interface BentoFeature {
  title: string;
  description: string;
  rows: BentoRow[];
  span?: 2 | 3 | 4 | 6;
}

export interface FeatureBentoProps {
  title: ReactNode;
  description?: ReactNode;
  features: BentoFeature[];
  className?: string;
}

const ease = [0.23, 1, 0.32, 1] as const;

function GroupDemo({ rows, active }: { rows: BentoRow[]; active: boolean }) {
  const reduce = useReducedMotionSafe();
  const running = rows.map((row, i) => (row.on ? i : -1)).filter((i) => i >= 0);
  const [lit, setLit] = useState(-1);
  useEffect(() => {
    if (!active || running.length === 0) {
      setLit(-1);
      return;
    }
    let i = 0;
    setLit(running[0]);
    const id = window.setInterval(() => {
      i = (i + 1) % (running.length + 1);
      setLit(i === running.length ? -1 : running[i]);
    }, 650);
    return () => window.clearInterval(id);
  }, [active, rows]);

  return (
    <ul aria-label="Automations in this group" className="flex h-full flex-col justify-center gap-1.5 p-3.5">
      {rows.map((row, i) => {
        const on = lit === i && !reduce;
        return (
          <li className="flex flex-col items-start" key={row.label}>
            <motion.div
              animate={{ scale: on ? 1.02 : 1 }}
              className={cn(
                "flex min-h-8 w-full items-center gap-2 rounded-lg border bg-background px-3 py-1 text-xs leading-4 shadow-xs/5 transition-colors duration-200",
                lit === i && "border-foreground/20",
                !row.on && "text-muted-foreground",
              )}
              transition={{ duration: 0.18, ease }}
            >
              <span className="min-w-0 flex-1">{row.label}</span>
              <span className={cn("shrink-0 text-right tabular-nums", row.on ? "text-foreground" : "text-muted-foreground")}>
                {row.result}
              </span>
            </motion.div>
            {i < rows.length - 1 && (
              <span className="relative ms-[1.375rem] h-1.5 w-px overflow-hidden bg-border">
                <motion.span
                  animate={{ y: lit > i ? "0%" : "-100%" }}
                  className="absolute inset-0 bg-ink"
                  initial={false}
                  transition={{ duration: 0.2, ease }}
                />
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

const spans: Record<number, string> = {
  2: "col-span-2",
  3: "col-span-3",
  4: "col-span-4",
  6: "col-span-6",
};

function Tile({ feature, index }: { feature: BentoFeature; index: number }) {
  const reduce = useReducedMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.7 });
  const [hovered, setHovered] = useState(false);
  const active = !reduce && hovered && inView;

  return (
    <motion.article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border bg-card shadow-xs/5 transition-[border-color,box-shadow] duration-200",
        "hover:border-foreground/12 hover:shadow-md/5",
        spans[feature.span ?? 2],
      )}
      animate={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 12 }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      ref={ref}
      transition={{ duration: 0.5, ease, delay: Math.min(index, 5) * 0.04 }}
    >
      <div className="relative m-2 mb-0 h-36 overflow-hidden rounded-lg bg-muted/60 bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] [background-size:14px_14px]">
        <GroupDemo active={active} rows={feature.rows} />
      </div>
      <div className="flex flex-1 flex-col px-4 pt-3 pb-4">
        <h3 className="font-medium text-[0.9375rem]">{feature.title}</h3>
        <p className="mt-0.5 text-pretty text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
      </div>
    </motion.article>
  );
}

export function FeatureBento({ title, description, features, className }: FeatureBentoProps) {
  return (
    <MotionConfig reducedMotion="user">
      <section className={cn("mx-auto w-full max-w-[1100px]", className)}>
        <header className="flex flex-row items-end justify-between gap-4">
          <div className="max-w-xl">
            <h2 className="text-balance font-bold font-heading text-4xl leading-[1.1] tracking-tight">{title}</h2>
          </div>
          {description && (
            <p className="max-w-sm text-pretty text-end text-muted-foreground text-sm leading-relaxed">{description}</p>
          )}
        </header>
        <div className="mt-8 grid grid-cols-6 gap-3">
          {features.map((feature, i) => (
            <Tile feature={feature} index={i} key={feature.title} />
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}
