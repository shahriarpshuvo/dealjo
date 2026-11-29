"use client";

import { HeartIcon, type LucideIcon, RotateCcwIcon, ShoppingBagIcon, SunriseIcon } from "lucide-react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect } from "react";
import type { GroupId } from "@/lib/dashboard-data";

export const spring = { type: "spring", stiffness: 520, damping: 46, mass: 1 } as const;
export const roll = { type: "spring", stiffness: 210, damping: 30, mass: 1 } as const;
export const easeOut = [0.23, 1, 0.32, 1] as const;
export const press = "transition-[color,background-color,box-shadow,scale,opacity] duration-150 ease-out active:scale-[0.97]";
export const card = "rounded-2xl border bg-card shadow-xs/5";

export const groupStyle: Record<GroupId, { icon: LucideIcon; dot: string; stroke: string }> = {
  winback: { icon: RotateCcwIcon, dot: "bg-chart-2", stroke: "stroke-chart-2" },
  demand: { icon: SunriseIcon, dot: "bg-chart-3", stroke: "stroke-chart-3" },
  basket: { icon: ShoppingBagIcon, dot: "bg-chart-4", stroke: "stroke-chart-4" },
  word: { icon: HeartIcon, dot: "bg-green", stroke: "stroke-green" },
};

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const usd0 = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
export const money = (n: number) => usd.format(n);
export const money0 = (n: number) => usd0.format(Math.round(n));

export function Odometer({ value, format }: { value: number; format: (n: number) => string }) {
  const text = format(value);
  const chars = text.split("");
  return (
    <span className="inline-flex items-center tabular-nums leading-none">
      <span className="sr-only">{text}</span>
      {chars.map((ch, i) => {
        const key = chars.length - i;
        return /\d/.test(ch) ? (
          <Digit digit={Number(ch)} key={`d${key}`} />
        ) : (
          <span aria-hidden className="flex h-[1.15em] items-center" key={`c${key}${ch}`}>
            {ch}
          </span>
        );
      })}
    </span>
  );
}

function Digit({ digit }: { digit: number }) {
  const reduce = useReducedMotion();
  return (
    <span
      aria-hidden
      className="relative inline-flex h-[1.15em] items-center overflow-hidden [mask-image:linear-gradient(transparent,black_18%,black_82%,transparent)]"
    >
      <span className="invisible">0</span>
      <motion.span
        animate={{ y: `${-digit * 1.15}em` }}
        className="absolute inset-x-0 top-0 flex flex-col items-center"
        initial={false}
        transition={reduce ? { duration: 0 } : roll}
      >
        {Array.from({ length: 10 }, (_, n) => (
          <span className="flex h-[1.15em] items-center" key={n}>
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

export function Tween({ value, format = money }: { value: number; format?: (n: number) => string }) {
  const reduce = useReducedMotion();
  const mv = useMotionValue(value);
  const text = useTransform(mv, format);
  useEffect(() => {
    if (reduce) {
      mv.set(value);
      return;
    }
    const controls = animate(mv, value, { type: "spring", stiffness: 160, damping: 26 });
    return () => controls.stop();
  }, [value, reduce, mv]);
  return <motion.span className="tabular-nums">{text}</motion.span>;
}
