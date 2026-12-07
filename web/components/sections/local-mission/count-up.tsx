"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

function format(value: number, decimals: number) {
  return value.toLocaleString("en-CA", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export function CountUp({
  value,
  decimals = 0,
  suffix = "",
}: {
  value: number;
  decimals?: number;
  suffix?: string;
}) {
  const frame = useRef<HTMLSpanElement>(null);
  const digits = useRef<HTMLSpanElement>(null);
  const inView = useInView(frame, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const final = format(value, decimals);

  useEffect(() => {
    const el = digits.current;
    if (!el) return;
    if (reduce) {
      el.textContent = final;
      return;
    }
    if (!inView) {
      el.textContent = format(0, decimals);
      return;
    }
    const controls = animate(0, value, {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        el.textContent = format(latest, decimals);
      },
      onComplete: () => {
        el.textContent = final;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, decimals, final]);

  return (
    <span className="relative inline-grid tabular-nums" ref={frame}>
      <span className="sr-only">
        {final}
        {suffix}
      </span>
      <span aria-hidden className="invisible col-start-1 row-start-1">
        {final}
        {suffix}
      </span>
      <span aria-hidden className="col-start-1 row-start-1">
        <span ref={digits}>{final}</span>
        {suffix}
      </span>
    </span>
  );
}
