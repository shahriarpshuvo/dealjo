"use client";

import { ArrowRightIcon } from "lucide-react";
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
    <ul aria-label="Automations in this group" className="flex h-full flex-col justify-center gap-2 p-4 sm:p-5">
      {rows.map((row, i) => {
        const on = lit === i && !reduce;
        return (
          <li className="flex flex-col items-start" key={row.label}>
            <motion.div
              animate={{ scale: on ? 1.02 : 1 }}
              className={cn(
                "flex min-h-9 w-full items-center gap-2 rounded-lg border bg-background px-3 py-1.5 text-xs leading-4 shadow-xs/5 transition-colors duration-200",
                lit === i && "border-foreground/20",
                !row.on && "text-muted-foreground",
              )}
              transition={{ duration: 0.18, ease }}
            >
              <span className="min-w-0 flex-1">{row.label}</span>
              <span className="shrink-0">{row.on ? "On" : "Off"}</span>
              <span className={cn("shrink-0 text-right tabular-nums", row.on ? "text-foreground" : "text-muted-foreground")}>
                {row.result}
              </span>
            </motion.div>
            {i < rows.length - 1 && (
              <span className="relative ms-[1.375rem] h-2.5 w-px overflow-hidden bg-border">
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
  2: "md:col-span-2",
  3: "md:col-span-3",
  4: "sm:col-span-2 md:col-span-4",
  6: "sm:col-span-2 md:col-span-6",
};

function Tile({ feature, index }: { feature: BentoFeature; index: number }) {
  const reduce = useReducedMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.7 });
  const [hovered, setHovered] = useState(false);
  const [touch, setTouch] = useState(false);
  useEffect(() => {
    setTouch(window.matchMedia("(hover: none)").matches);
  }, []);
  const active = !reduce && (hovered || (touch && inView));

  return (
    <motion.article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border bg-card shadow-xs/5 transition-[border-color,box-shadow] duration-200",
        "hover:border-foreground/12 hover:shadow-md/5",
        spans[feature.span ?? 2],
      )}
      initial={{ opacity: 0, y: 12 }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      ref={ref}
      transition={{ duration: 0.5, ease, delay: Math.min(index, 5) * 0.04 }}
      viewport={{ once: true, amount: 0.3 }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      <div className="relative m-2 mb-0 h-48 overflow-hidden rounded-lg bg-muted/60 bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] [background-size:14px_14px]">
        <GroupDemo active={active} rows={feature.rows} />
      </div>
      <div className="flex flex-1 flex-col p-5 pt-4">
        <h3 className="font-medium text-[0.9375rem]">{feature.title}</h3>
        <p className="mt-1 text-pretty text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
      </div>
    </motion.article>
  );
}

export function FeatureBento({ title, description, features, className }: FeatureBentoProps) {
  return (
    <MotionConfig reducedMotion="user">
      <section className={cn("mx-auto w-full max-w-[1100px]", className)}>
        <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-balance font-heading font-semibold text-3xl tracking-tight sm:text-4xl">{title}</h2>
          </div>
          {description && (
            <p className="max-w-sm text-pretty text-muted-foreground text-sm leading-relaxed md:text-end">
              {description}
              <span className="mt-1 hidden items-center gap-1 text-foreground/70 text-xs md:flex md:justify-end [@media(hover:none)]:hidden">
                Hover a tile to see it work <ArrowRightIcon className="size-3" />
              </span>
            </p>
          )}
        </header>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 md:grid-cols-6 md:gap-4">
          {features.map((feature, i) => (
            <Tile feature={feature} index={i} key={feature.title} />
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}
