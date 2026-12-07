"use client";

import { use, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { cn } from "@/lib/utils";
import { SlideContext } from "../primitives";

export const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function money(value: number) {
  if (value >= 1000000) return `$${(value / 1000000).toFixed(2)}M`;
  return `$${value.toLocaleString("en-US")}`;
}

export function useSlideState<T>(initial: T) {
  const { active } = use(SlideContext);
  const [value, setValue] = useState(initial);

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

export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div aria-label={label} className="flex shrink-0 gap-1 rounded-full border bg-muted p-1" role="group">
      {options.map((option) => {
        const pressed = option.value === value;
        return (
          <button
            aria-pressed={pressed}
            className={cn(
              "flex h-10 cursor-pointer items-center justify-center whitespace-nowrap rounded-full px-5 font-bold text-[14px] leading-none transition-colors duration-200",
              focusRing,
              pressed ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground",
            )}
            key={option.value}
            onClick={() => onChange(option.value)}
            type="button"
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export function Backdrop({ src, alt }: { src: string; alt: string }) {
  return (
    <>
      <img
        alt={alt}
        className="absolute inset-y-0 right-0 h-full w-[78%] object-cover"
        decoding="sync"
        loading="eager"
        src={src}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(90deg,#121212_0%,#121212_22%,rgba(18,18,18,0.88)_44%,rgba(18,18,18,0.2)_76%,rgba(18,18,18,0.4)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(0deg,rgba(18,18,18,0.85),rgba(18,18,18,0))]"
      />
    </>
  );
}
