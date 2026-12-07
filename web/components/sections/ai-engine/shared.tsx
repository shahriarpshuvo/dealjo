"use client";

import { MotionConfig, animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export const ease = [0.22, 1, 0.36, 1] as const;

export function useCalm() {
  const prefers = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && Boolean(prefers);
}

export function useLive<T extends Element>(amount = 0.3) {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { amount });
  const entered = useInView(ref, { once: true, amount });
  const calm = useCalm();
  return { ref, calm, seen: entered || calm, live: inView && !calm };
}

export function usePhase(steps: readonly number[], live: boolean, calm: boolean) {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    if (!live) return;
    const id = setTimeout(() => setPhase((now) => (now + 1) % steps.length), steps[phase]);
    return () => clearTimeout(id);
  }, [live, phase, steps]);
  return calm ? steps.length - 1 : phase;
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const calm = useCalm();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      transition={{ duration: calm ? 0 : 0.6, ease }}
      viewport={{ once: true, margin: "-80px" }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      {children}
    </motion.div>
  );
}

interface TileProps {
  title: string;
  line: string;
  index: number;
  className?: string;
  children: ReactNode;
}

export function Tile({ title, line, index, className, children }: TileProps) {
  const calm = useCalm();
  return (
    <MotionConfig reducedMotion="user">
      <motion.li
        className={cn(
          "flex flex-col gap-6 overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-6",
          className,
        )}
        initial={{ opacity: 0, y: 20 }}
        transition={{ duration: calm ? 0 : 0.6, delay: calm ? 0 : index * 0.07, ease }}
        viewport={{ once: true, margin: "-60px" }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <div className="flex flex-col gap-1">
          <h3 className="font-bold text-lg text-white leading-snug">{title}</h3>
          <p className="text-pretty text-sm text-white/60 leading-relaxed">{line}</p>
        </div>
        <div className="flex flex-1 flex-col justify-end">{children}</div>
      </motion.li>
    </MotionConfig>
  );
}

interface CountUpProps {
  value: number;
  start: boolean;
  prefix?: string;
  delay?: number;
  duration?: number;
}

export function CountUp({ value, start, prefix = "", delay = 0, duration = 0.7 }: CountUpProps) {
  const calm = useCalm();
  const count = useMotionValue(0);
  const format = (n: number) => `${prefix}${Math.round(n).toLocaleString("en-CA")}`;
  const text = useTransform(count, format);
  useEffect(() => {
    if (calm) {
      count.set(value);
      return;
    }
    if (!start) return;
    const controls = animate(count, value, { duration, delay, ease });
    return () => controls.stop();
  }, [calm, start, value, delay, duration, count]);
  return (
    <span className="relative inline-block tabular-nums">
      <span className="sr-only">{format(value)}</span>
      <span aria-hidden className="invisible">
        {format(value)}
      </span>
      <motion.span aria-hidden className="absolute inset-0">
        {text}
      </motion.span>
    </span>
  );
}

export function RhythmLine({ marks, className }: { marks: readonly boolean[]; className?: string }) {
  return (
    <span aria-hidden className={cn("relative flex h-2 shrink-0 items-center justify-between", className)}>
      <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/20" />
      {marks.map((on, i) => (
        <span
          className={cn("relative size-1.5 rounded-full", on ? "bg-white/75" : "border border-white/60 bg-ink")}
          key={i}
        />
      ))}
    </span>
  );
}
