"use client";

import { motion, useReducedMotion } from "motion/react";

interface LossChartProps {
  lost: number;
  winBackShare: number;
  formatShort: (value: number) => string;
}

const WIDTH = 480;
const HEIGHT = 216;
const PAD_TOP = 12;
const PAD_BOTTOM = 26;
const PAD_LEFT = 44;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const SEASON = [0.6, 0.7, 0.9, 1, 1.1, 1.2, 1.25, 1.2, 1.05, 1, 0.95, 1.05];
const SEASON_TOTAL = SEASON.reduce((sum, weight) => sum + weight, 0);

function buildPath(values: number[], max: number) {
  const usable = HEIGHT - PAD_TOP - PAD_BOTTOM;
  const step = (WIDTH - PAD_LEFT) / (values.length - 1);
  const points = values.map((v, i) => [PAD_LEFT + i * step, PAD_TOP + usable - (max === 0 ? 0 : (v / max) * usable)]);
  const line = points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${line} L${WIDTH},${HEIGHT - PAD_BOTTOM} L${PAD_LEFT},${HEIGHT - PAD_BOTTOM} Z`;
  return { line, area };
}

export function LossChart({ lost, winBackShare, formatShort }: LossChartProps) {
  const reduce = useReducedMotion();
  const without = SEASON.reduce<number[]>(
    (running, weight) => [...running, (running.at(-1) ?? 0) + (lost * weight) / SEASON_TOTAL],
    [0],
  );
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
            With 1 in 3 back
          </span>
        </span>
      </figcaption>
      <svg
        aria-label={`Without DealJo you lose ${formatShort(lost)} over twelve months. With one in three regulars back, you lose ${formatShort(lost * (1 - winBackShare))}.`}
        className="h-auto w-full overflow-visible"
        role="img"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      >
        {[0.25, 0.5, 0.75, 1].map((t) => {
          const y = PAD_TOP + (HEIGHT - PAD_TOP - PAD_BOTTOM) * (1 - t);
          return (
            <g key={t}>
              <line className="stroke-border" strokeDasharray="3 4" x1={PAD_LEFT} x2={WIDTH} y1={y} y2={y} />
              <text className="fill-muted-foreground text-[10px] tabular-nums" textAnchor="end" x={PAD_LEFT - 8} y={y + 3}>
                {formatShort(max * t)}
              </text>
            </g>
          );
        })}
        <motion.path animate={{ d: a.area }} className="fill-chart-2/10" initial={false} transition={transition} />
        <motion.path animate={{ d: a.line }} className="fill-none stroke-chart-2" initial={false} strokeWidth={2} transition={transition} />
        <motion.path animate={{ d: b.area }} className="fill-chart-1/25" initial={false} transition={transition} />
        <motion.path animate={{ d: b.line }} className="fill-none stroke-chart-1" initial={false} strokeWidth={2} transition={transition} />
        {MONTHS.map((m, i) => (
          <text
            className="fill-muted-foreground text-[10px]"
            key={m}
            textAnchor="middle"
            x={PAD_LEFT + ((i + 0.5) * (WIDTH - PAD_LEFT)) / 12}
            y={HEIGHT - 8}
          >
            {m}
          </text>
        ))}
      </svg>
    </figure>
  );
}
