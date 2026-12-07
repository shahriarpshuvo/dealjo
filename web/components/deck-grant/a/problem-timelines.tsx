"use client";

import { problem } from "@/lib/deck-grant-data";
import { cn } from "@/lib/utils";
import { st } from "../primitives";
import { focusRing, holdButtonKeys, picked, useSlideState } from "./shared";

function DriftRow({
  row,
  base,
  on,
  onPick,
}: {
  row: (typeof problem.rows)[number];
  base: number;
  on: boolean;
  onPick: () => void;
}) {
  const total = row.gaps.reduce((sum, gap) => sum + gap, 0);
  const visits = row.gaps.map((_, k) => row.gaps.slice(0, k).reduce((sum, gap) => sum + gap, 0));
  const last = visits[visits.length - 1];
  const late = row.gaps[row.gaps.length - 1];
  const pct = (value: number) => `${(value / total) * 100}%`;
  return (
    <button
      aria-pressed={on}
      className={cn(
        "flex min-h-0 flex-1 flex-col justify-center rounded-xl border px-5 text-left transition-colors",
        focusRing,
        on ? picked : "bg-card",
      )}
      onClick={onPick}
      onFocus={onPick}
      onKeyDown={holdButtonKeys}
      onMouseEnter={onPick}
      type="button"
    >
      <span className="flex items-center justify-between">
        <span className="whitespace-nowrap font-bold text-[17px] leading-6">{row.label}</span>
        <span className="flex items-center gap-3 whitespace-nowrap text-[14px] text-muted-foreground leading-6">
          Usually every {row.usual} days
          <span
            className={cn(
              "rounded-full bg-foreground px-2.5 py-1 font-bold text-[12px] text-background leading-none transition-opacity print:opacity-100",
              on ? "opacity-100" : "opacity-0",
            )}
          >
            {late} days since last visit
          </span>
        </span>
      </span>
      <span className="relative mx-2 mt-3.5 block h-10">
        <span
          aria-hidden
          className="dg-grow-x absolute top-1/2 left-0 h-[2px] -translate-y-1/2 bg-foreground/20"
          style={{ width: pct(last), ...st(base) }}
        />
        <span
          aria-hidden
          className={cn(
            "dg-fade absolute top-1/2 right-0 -translate-y-1/2 border-t-2 border-dashed transition-colors",
            on ? "border-foreground" : "border-foreground/40",
          )}
          style={{ left: pct(last), ...st(base + visits.length + 2) }}
        />
        {visits.map((visit, k) => (
          <span
            aria-hidden
            className="dg-in absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-green"
            key={visit}
            style={{ left: pct(visit), ...st(base + 1 + k) }}
          />
        ))}
        <span
          aria-hidden
          className="dg-fade absolute top-1/2 right-0 size-[18px] translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-foreground border-dashed bg-card"
          style={st(base + visits.length + 2)}
        />
      </span>
    </button>
  );
}

export function ProblemTimelines() {
  const [row, setRow] = useSlideState<number>(0);
  return (
    <div className="mt-5 flex min-h-0 flex-1 flex-col gap-4">
      {problem.rows.map((item, i) => (
        <DriftRow base={5 + i * 4} key={item.label} on={i === row} onPick={() => setRow(i)} row={item} />
      ))}
    </div>
  );
}
