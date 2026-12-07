"use client";

import { type KeyboardEvent, type ReactNode, use, useEffect, useId, useState } from "react";
import { flushSync } from "react-dom";
import { Slider } from "@/components/ui/slider";
import { SlideContext } from "../primitives";

export const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export const picked = "border-foreground/25 bg-muted/60";

const sliderKeys = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

export function holdSliderKeys(event: KeyboardEvent) {
  if (sliderKeys.has(event.key)) event.stopPropagation();
}

export function holdButtonKeys(event: KeyboardEvent<HTMLElement>) {
  if (event.key === " " && event.currentTarget.matches(":focus-visible")) event.stopPropagation();
}

export function useSlideState<T extends string | number | null>(initial: T) {
  const { active } = use(SlideContext);
  const [value, setValue] = useState<T>(initial);

  useEffect(() => {
    if (!active) setValue(initial);
  }, [active, initial]);

  useEffect(() => {
    const reset = () => flushSync(() => setValue(initial));
    window.addEventListener("beforeprint", reset);
    return () => window.removeEventListener("beforeprint", reset);
  }, [initial]);

  return [value, setValue] as const;
}

export function Lines({ lines }: { lines: readonly string[] }) {
  return lines.map((line) => (
    <span className="block whitespace-nowrap" key={line}>
      {line}
    </span>
  ));
}

export function DeckSlider({
  label,
  note,
  display,
  value,
  min,
  max,
  step,
  onValueChange,
  className,
}: {
  label: string;
  note?: ReactNode;
  display: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onValueChange: (value: number) => void;
  className?: string;
}) {
  const labelId = useId();
  return (
    <div className={className} onKeyDown={holdSliderKeys}>
      <Slider
        aria-labelledby={labelId}
        className="[&_[data-slot=slider-control]]:h-10 [&_[data-slot=slider-control]]:items-center"
        max={max}
        min={min}
        onValueChange={(next) => onValueChange(typeof next === "number" ? next : Number(next[0]))}
        step={step}
        value={value}
      >
        <div className="flex h-6 items-center justify-between gap-3">
          <span className="whitespace-nowrap font-bold text-[14px] leading-6" id={labelId}>
            {label}
          </span>
          {note && <span className="min-w-0 flex-1 truncate text-[13px] text-muted-foreground leading-6">{note}</span>}
          <span
            aria-live="polite"
            className="shrink-0 whitespace-nowrap rounded-md border bg-muted px-2 font-bold text-[13px] leading-[22px] tabular-nums"
          >
            {display}
          </span>
        </div>
      </Slider>
    </div>
  );
}
