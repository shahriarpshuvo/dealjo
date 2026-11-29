"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { easeOut } from "@/components/app/money-parts";
import { driftingCustomers } from "@/components/sections/problem-drifting";

type Row = (typeof driftingCustomers)[number];

function layout(row: Row) {
  const gaps = row.series.slice(0, -1);
  const lastSeen = row.series[row.series.length - 1] ?? 0;
  const total = gaps.reduce((a, b) => a + b, 0) + lastSeen;
  let acc = 0;
  const visits = [0, ...gaps.map((g) => (acc += g))].map((d) => (d / total) * 100);
  const last = visits[visits.length - 1] ?? 0;
  const expected = ((acc + row.usual) / total) * 100;
  return { visits, last, expected, lastSeen, late: lastSeen - row.usual };
}

function Track({ row, index, active }: { row: Row; index: number; active: boolean }) {
  const reduce = useReducedMotion();
  const { visits, last, expected, lastSeen, late } = layout(row);
  const base = reduce ? 0 : index * 0.25;
  const show = active || reduce;
  return (
    <li className="grid gap-3 py-5 sm:grid-cols-[10rem_minmax(0,1fr)_7rem] sm:items-center sm:gap-6">
      <div className="flex items-baseline justify-between gap-3 sm:block">
        <p className="font-bold text-sm">{row.label}</p>
        <p className="text-muted-foreground text-xs">Every {row.usual} days</p>
      </div>
      <div className="relative h-8" aria-hidden>
        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border" />
        <motion.div
          animate={{ scaleX: show ? 1 : 0 }}
          className="absolute top-1/2 h-px origin-left -translate-y-1/2 bg-foreground/40"
          initial={false}
          style={{ left: 0, width: `${last}%` }}
          transition={{ duration: reduce ? 0 : 0.7, delay: base, ease: easeOut }}
        />
        <motion.div
          animate={{ scaleX: show ? 1 : 0 }}
          className="absolute top-1/2 h-0 origin-left -translate-y-1/2 border-destructive/60 border-t border-dashed"
          initial={false}
          style={{ left: `${last}%`, width: `${100 - last}%` }}
          transition={{ duration: reduce ? 0 : 0.8, delay: base + 0.7, ease: easeOut }}
        />
        <div
          className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/30 border-dashed bg-background"
          style={{ left: `${expected}%` }}
        />
        {visits.map((v, i) => (
          <motion.span
            animate={{ scale: show ? 1 : 0, opacity: show ? 1 : 0 }}
            className="absolute top-1/2 size-2.5 rounded-full bg-[#1ED760]"
            initial={false}
            key={v}
            style={{ left: `${v}%`, x: "-50%", y: "-50%" }}
            transition={{ duration: reduce ? 0 : 0.3, delay: base + (i / visits.length) * 0.7 }}
          />
        ))}
        <motion.span
          animate={show && !reduce ? { scale: [1, 1.6, 1], opacity: [0.9, 0.3, 0.9] } : { scale: 1, opacity: 0.9 }}
          className="absolute top-1/2 right-0 size-2.5 translate-x-1/2 -translate-y-1/2 rounded-full bg-destructive"
          initial={false}
          transition={reduce ? { duration: 0 } : { duration: 2, delay: base + 1.5, repeat: Infinity }}
        />
      </div>
      <div className="flex items-baseline justify-between gap-3 text-sm sm:block sm:text-right">
        <p className="tabular-nums">{lastSeen} days ago</p>
        <p className="text-destructive text-xs">{late} days late</p>
      </div>
    </li>
  );
}

export function RhythmTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const active = useInView(ref, { once: true, margin: "-15% 0px" });
  return (
    <div className="rounded-2xl border bg-card p-5 shadow-xs/5 sm:p-8" ref={ref}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
        <p className="font-bold text-sm">Who is drifting at Juniper Coffee</p>
        <div className="flex flex-wrap gap-4 text-muted-foreground text-xs">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-[#1ED760]" />
            Visit
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full border border-foreground/30 border-dashed" />
            Usually back by
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-destructive" />
            Today
          </span>
        </div>
      </div>
      <ul className="divide-y">
        {driftingCustomers.map((row, i) => (
          <Track active={active} index={i} key={row.id} row={row} />
        ))}
      </ul>
    </div>
  );
}
