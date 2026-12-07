"use client";

import { CheckIcon, XIcon } from "lucide-react";
import { Reveal } from "@/components/sections/demand-generation/loop";

const ADS = ["Pay for strangers", "Cost rises every month", "No proof they return"];
const DEALJO = ["People who already chose you", "Flat monthly price", "Every return matched to a till sale"];

export function Contrast() {
  return (
    <div className="mt-4 grid gap-4 md:grid-cols-2 lg:mt-6 lg:gap-6">
      <Reveal className="rounded-2xl border border-dashed p-5 sm:p-6">
        <h3 className="font-bold text-muted-foreground text-xl">Ads</h3>
        <ul className="mt-4 flex flex-col gap-3">
          {ADS.map((item) => (
            <li className="flex items-center gap-3 text-base text-muted-foreground" key={item}>
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted">
                <XIcon aria-hidden className="size-3.5" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal className="rounded-2xl border border-green/50 bg-green/10 p-5 sm:p-6" delay={0.1}>
        <h3 className="font-bold text-xl">DealJo</h3>
        <ul className="mt-4 flex flex-col gap-3">
          {DEALJO.map((item) => (
            <li className="flex items-center gap-3 font-bold text-base" key={item}>
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-green text-ink">
                <CheckIcon aria-hidden className="size-3.5" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
