"use client";

import type React from "react";
import { useId } from "react";
import { Field, FieldLabel } from "@/components/ui/field";
import { Slider, SliderValue } from "@/components/ui/slider";

interface CalculatorSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: Intl.NumberFormatOptions;
  onValueChange: (value: number) => void;
}

export function CalculatorSlider({
  label,
  value,
  min,
  max,
  step,
  format,
  onValueChange,
}: CalculatorSliderProps): React.ReactElement {
  const labelId = useId();
  const formatter = new Intl.NumberFormat("en-CA", format);

  return (
    <Field>
      <Slider
        aria-labelledby={labelId}
        format={format}
        max={max}
        min={min}
        onValueChange={(next) => onValueChange(typeof next === "number" ? next : Number(next[0]))}
        step={step}
        value={value}
      >
        <FieldLabel className="mb-3 w-full justify-between gap-3" id={labelId}>
          <span>{label}</span>
          <SliderValue className="rounded-md border bg-muted px-2 py-0.5 font-bold tabular-nums">
            {([formatted]) => formatted}
          </SliderValue>
        </FieldLabel>
      </Slider>
      <div aria-hidden className="mt-1 flex w-full justify-between text-xs text-muted-foreground tabular-nums">
        <span>{formatter.format(min)}</span>
        <span>{formatter.format(max)}</span>
      </div>
    </Field>
  );
}
