"use client";

import { ActivityIcon, ReceiptIcon, RotateCcwIcon, SendIcon, SparklesIcon } from "lucide-react";
import { how } from "@/lib/deck-grant-data";
import { cn } from "@/lib/utils";
import { CardTitle, Panel, st } from "../primitives";
import { holdButtonKeys, useSlideState } from "./shared";

const icons = [ReceiptIcon, ActivityIcon, SparklesIcon, SendIcon, RotateCcwIcon];

export function HowLoop() {
  const [step, setStep] = useSlideState(how.defaultStep);
  const current = how.steps[step];
  return (
    <>
      <Panel className="dg-in flex-1 justify-center px-10 py-0" style={st(2)}>
        <div className="relative grid grid-cols-5">
          <span
            aria-hidden
            className="dg-grow-x absolute top-[60px] right-[105px] left-[105px] h-[2px] bg-foreground/15"
            style={st(5)}
          />
          {how.steps.map((item, i) => {
            const Icon = icons[i];
            const on = i === step;
            return (
              <button
                aria-pressed={on}
                className="group dg-in relative flex flex-col items-center text-center outline-none"
                key={item.title}
                onClick={() => setStep(i)}
                onKeyDown={holdButtonKeys}
                style={st(5 + i * 3)}
                type="button"
              >
                <span className="relative block size-[120px]">
                  {on && <span aria-hidden className="dg-pulse absolute inset-0 rounded-full bg-green" />}
                  <span
                    className={cn(
                      "relative flex size-full items-center justify-center rounded-full border transition-colors group-focus-visible:ring-2 group-focus-visible:ring-ring/60 group-focus-visible:ring-offset-4 group-focus-visible:ring-offset-card",
                      on ? "border-green bg-green text-ink" : "bg-card text-foreground group-hover:border-foreground/40",
                    )}
                  >
                    <Icon className="size-10" strokeWidth={1.6} />
                  </span>
                </span>
                <span className="mt-5 block font-bold text-[11px] text-muted-foreground uppercase leading-4 tracking-[0.14em]">
                  Step {i + 1}
                </span>
                <span className="mt-1 block whitespace-nowrap font-bold text-[19px] leading-6">{item.title}</span>
              </button>
            );
          })}
        </div>
        <div className="dg-fade relative mt-7 h-[58px]" style={st(22)}>
          <svg
            aria-hidden
            className="absolute inset-0 size-full text-foreground/35"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 1000 58"
          >
            <path
              d="M900 0 V26 Q900 40 886 40 H114 Q100 40 100 26 V6"
              stroke="currentColor"
              strokeDasharray="5 6"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M94 12 L100 3 L106 12"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <p className="absolute top-[40px] left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-card px-4 font-bold text-[13px] text-muted-foreground leading-5">
            {how.loop}
          </p>
        </div>
      </Panel>
      <Panel className="dg-in h-[104px] shrink-0 flex-row items-center gap-8 px-10 py-0" style={st(24)}>
        <div aria-live="polite" className="w-[176px] shrink-0">
          <p className="font-bold text-[11px] text-muted-foreground uppercase leading-4 tracking-[0.14em]">
            Step {step + 1}
          </p>
          <CardTitle className="mt-1 whitespace-nowrap leading-6">{current.title}</CardTitle>
        </div>
        <span aria-hidden className="h-12 w-px shrink-0 bg-border" />
        <p className="dg-fade min-w-0 truncate text-[19px] leading-7" key={current.title} style={st(0)}>
          {current.example}
        </p>
      </Panel>
    </>
  );
}
