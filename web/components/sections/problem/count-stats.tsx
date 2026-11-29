"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import { money0, Tween } from "@/components/app/money-parts";

const plain = (n: number) => String(Math.round(n));

const stats = [
  { value: 3, format: (n: number) => `1 in ${plain(n)}`, label: "first-time customers never come back, as a rough rule of thumb" },
  { value: 23, format: plain, label: "regulars drifting right now at Juniper Coffee, our example shop" },
  { value: 3120, format: money0, label: "brought back this month from 64 returning regulars" },
];

export function CountStats() {
  const ref = useRef<HTMLDListElement>(null);
  const active = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <dl className="grid divide-y rounded-2xl border bg-muted/40 sm:grid-cols-3 sm:divide-x sm:divide-y-0" ref={ref}>
      {stats.map((s) => (
        <div className="flex flex-col gap-2 p-6 text-center sm:p-8" key={s.label}>
          <dt className="sr-only">{s.label}</dt>
          <dd className="flex justify-center whitespace-pre font-bold tabular-nums text-4xl tracking-tight sm:text-5xl">
            <Tween format={s.format} value={active ? s.value : 0} />
          </dd>
          <dd className="mx-auto max-w-56 text-pretty text-muted-foreground text-sm">{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}
