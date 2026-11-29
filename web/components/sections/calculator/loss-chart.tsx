"use client";

import { motion, useReducedMotion } from "motion/react";

interface LossChartProps {
  lost: number;
  winBackShare: number;
  formatShort: (value: number) => string;
}

const WIDTH = 480;
const HEIGHT = 200;
const PAD_TOP = 12;
const PAD_BOTTOM = 24;
const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

function buildPath(values: number[], max: number) {
  const usable = HEIGHT - PAD_TOP - PAD_BOTTOM;
  const step = WIDTH / (values.length - 1);
  const points = values.map((v, i) => [i * step, PAD_TOP + usable - (max === 0 ? 0 : (v / max) * usable)]);
  const line = points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${line} L${WIDTH},${HEIGHT - PAD_BOTTOM} L0,${HEIGHT - PAD_BOTTOM} Z`;
  return { line, area };
}

export function LossChart({ lost, winBackShare, formatShort }: LossChartProps) {
  const reduce = useReducedMotion();
  const without = Array.from({ length: 13 }, (_, i) => (lost * i) / 12);
  const withDealjo = without.map((v) => v * (1 - winBackShare));
  const max = Math.max(lost, 1);
  const a = buildPath(without, max);
  const b = buildPath(withDealjo, max);
  const transition = reduce ? { duration: 0 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <figure className="grid gap-3">
      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs text-muted-foreground">
        <span>Revenue lost, building month by month</span>
        <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="flex items-center gap-1.5">
            <span aria-hidden className="size-2.5 rounded-full bg-chart-2" />
            Without DealJo
          </span>
          <span className="flex items-center gap-1.5">
            <span aria-hidden className="size-2.5 rounded-full bg-chart-1" />
            With DealJo
          </span>
        </span>
      </figcaption>
      <svg
        aria-label={`Without DealJo you lose ${formatShort(lost)} over twelve months. With DealJo winning back one in three, you lose ${formatShort(lost * (1 - winBackShare))}.`}
        className="h-auto w-full overflow-visible"
        role="img"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      >
        {[0.25, 0.5, 0.75, 1].map((t) => {
          const y = PAD_TOP + (HEIGHT - PAD_TOP - PAD_BOTTOM) * (1 - t);
          return <line className="stroke-border" key={t} strokeDasharray="3 4" x1={0} x2={WIDTH} y1={y} y2={y} />;
        })}
        <motion.path animate={{ d: a.area }} className="fill-chart-2/10" initial={false} transition={transition} />
        <motion.path animate={{ d: a.line }} className="fill-none stroke-chart-2" initial={false} strokeWidth={2} transition={transition} />
        <motion.path animate={{ d: b.area }} className="fill-chart-1/25" initial={false} transition={transition} />
        <motion.path animate={{ d: b.line }} className="fill-none stroke-chart-1" initial={false} strokeWidth={2} transition={transition} />
        {MONTHS.map((m, i) => (
          <text
            className="fill-muted-foreground text-[11px]"
            key={`${m}-${i}`}
            textAnchor="middle"
            x={((i + 1) * WIDTH) / 12 - WIDTH / 24}
            y={HEIGHT - 6}
          >
            {m}
          </text>
        ))}
      </svg>
    </figure>
  );
}
