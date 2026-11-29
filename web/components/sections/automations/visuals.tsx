"use client";

import { StarIcon } from "lucide-react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  return { ref, show: inView || Boolean(reduce), instant: Boolean(reduce) };
}

const returnsByWeek = [6, 9, 8, 12, 11, 15, 14, 18];

export function ReturnsArea() {
  const { ref, show, instant } = useReveal();
  const w = 320;
  const h = 96;
  const max = 20;
  const pts = returnsByWeek.map((v, i) => [(i / (returnsByWeek.length - 1)) * w, h - (v / max) * h] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${line} L${w},${h} L0,${h} Z`;
  return (
    <div className="w-full" ref={ref}>
      <svg aria-hidden className="h-24 w-full overflow-visible" preserveAspectRatio="none" viewBox={`0 0 ${w} ${h}`}>
        <defs>
          <linearGradient id="returns-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--color-foreground)" stopOpacity="0.08" />
            <stop offset="100%" stopColor="var(--color-foreground)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          animate={{ opacity: show ? 1 : 0 }}
          d={area}
          fill="url(#returns-fill)"
          initial={{ opacity: 0 }}
          transition={{ duration: instant ? 0 : 0.8, delay: instant ? 0 : 0.4 }}
        />
        <motion.path
          animate={{ pathLength: show ? 1 : 0 }}
          d={line}
          fill="none"
          initial={{ pathLength: 0 }}
          stroke="var(--color-green)"
          strokeLinecap="round"
          strokeWidth="2.5"
          transition={{ duration: instant ? 0 : 1.2, ease: "easeOut" }}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="mt-2 flex justify-between text-muted-foreground text-xs">
        <span>8 weeks ago</span>
        <span>This week</span>
      </div>
    </div>
  );
}

const hours = [
  { label: "9", base: 80 },
  { label: "11", base: 70 },
  { label: "1", base: 55 },
  { label: "2", base: 22, fill: 30 },
  { label: "3", base: 26, fill: 28 },
  { label: "5", base: 64 },
];

export function QuietHourBars() {
  const { ref, show, instant } = useReveal();
  return (
    <div className="w-full" ref={ref}>
      <div aria-hidden className="flex h-24 items-end gap-2">
        {hours.map((hour, i) => (
          <div className="flex h-full flex-1 flex-col justify-end" key={hour.label}>
            {hour.fill ? (
              <motion.div
                animate={{ height: show ? `${hour.fill}%` : "0%" }}
                className="rounded-t-md bg-green"
                initial={{ height: "0%" }}
                transition={{ duration: instant ? 0 : 0.6, delay: instant ? 0 : 0.6 + i * 0.05 }}
              />
            ) : null}
            <motion.div
              animate={{ height: show ? `${hour.base}%` : "0%" }}
              className={hour.fill ? "bg-foreground/10" : "rounded-t-md bg-foreground/10"}
              initial={{ height: "0%" }}
              style={{ borderBottomLeftRadius: 6, borderBottomRightRadius: 6 }}
              transition={{ duration: instant ? 0 : 0.6, delay: instant ? 0 : i * 0.05 }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-2 text-muted-foreground text-xs">
        {hours.map((hour) => (
          <span className="flex-1 text-center" key={hour.label}>
            {hour.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function BasketUplift() {
  const { ref, show, instant } = useReveal();
  const rows = [
    { label: "Before", value: 11.4, pct: 76 },
    { label: "With DealJo", value: 13.6, pct: 100 },
  ];
  return (
    <div className="flex w-full flex-col gap-3" ref={ref}>
      {rows.map((row, i) => (
        <div className="flex flex-col gap-1.5" key={row.label}>
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">{row.label}</span>
            <span className="font-bold tabular-nums">${row.value.toFixed(2)}</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-foreground/10">
            <motion.div
              animate={{ width: show ? `${row.pct}%` : "0%" }}
              className={i ? "h-full rounded-full bg-green" : "h-full rounded-full bg-foreground/25"}
              initial={{ width: "0%" }}
              transition={{ duration: instant ? 0 : 0.8, delay: instant ? 0 : i * 0.2 }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function ReviewStars() {
  const { ref, show, instant } = useReveal();
  return (
    <div className="flex items-center gap-1" ref={ref}>
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.span
          animate={{ scale: show ? 1 : 0.4, opacity: show ? 1 : 0 }}
          initial={{ scale: 0.4, opacity: 0 }}
          key={i}
          transition={{ type: instant ? false : "spring", stiffness: 400, damping: 18, delay: instant ? 0 : i * 0.08 }}
        >
          <StarIcon aria-hidden className="size-5 fill-green text-green" />
        </motion.span>
      ))}
    </div>
  );
}
