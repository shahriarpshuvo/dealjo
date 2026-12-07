"use client";

import Image from "next/image";
import { useState } from "react";
import { type Currency, MoneyInput } from "@/components/money-input";
import { AnimatedNumber } from "@/components/sections/calculator/animated-number";
import { LossChart } from "@/components/sections/calculator/loss-chart";
import { StatTile } from "@/components/sections/calculator/stat-tile";
import { CalculatorSlider } from "@/components/sections/calculator-slider";
import { Reveal } from "@/components/sections/lower/reveal";
import { Card, CardPanel } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const CAD: Currency = { code: "CAD", locale: "en-CA", name: "Canadian dollar" };
const CURRENCIES = [CAD];
const WHOLE_DOLLARS = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 });
const SHORT_DOLLARS = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  notation: "compact",
  maximumFractionDigits: 1,
});
const WHOLE = new Intl.NumberFormat("en-CA", { maximumFractionDigits: 0 });
const COUNT = { style: "decimal", maximumFractionDigits: 0 } as const;
const PERCENT = { style: "unit", unit: "percent", maximumFractionDigits: 0 } as const;
const WIN_BACK = 1 / 3;

const formatDollars = (v: number) => WHOLE_DOLLARS.format(Math.round(v));
const formatWhole = (v: number) => WHOLE.format(Math.round(v));
const formatShort = (v: number) => SHORT_DOLLARS.format(v);

export function LostRegularCalculator() {
  const [spend, setSpend] = useState<number | null>(14);
  const [visits, setVisits] = useState(30);
  const [regulars, setRegulars] = useState(400);
  const [share, setShare] = useState(20);

  const regularsLost = regulars * (share / 100);
  const visitsLost = regularsLost * visits;
  const lost = Math.max(0, (spend ?? 0) * visitsLost);
  const winBack = lost * WIN_BACK;

  return (
    <section className="scroll-mt-14 py-20 md:py-28 lg:py-32" id="calculator">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">What does a lost regular cost?</h2>
          <p className="mt-4 text-pretty text-base text-muted-foreground sm:text-lg">
            Set your numbers and see what quiet drift costs in a year.
          </p>
        </Reveal>

        <Reveal className="mt-12 grid gap-6 lg:mt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8" delay={0.08}>
          <Card className="min-w-0">
            <CardPanel className="grid gap-6">
              <div className="grid gap-1">
                <p className="font-bold">Your numbers</p>
                <p className="text-sm text-muted-foreground">Drag the sliders to match your shop.</p>
              </div>
              <MoneyInput
                currencies={CURRENCIES}
                currency="CAD"
                label="Average spend per visit"
                onValueChange={setSpend}
                value={spend}
              />
              <Separator />
              <CalculatorSlider format={COUNT} label="Visits a year per regular" max={150} min={1} onValueChange={setVisits} step={1} value={visits} />
              <CalculatorSlider format={COUNT} label="Number of regulars" max={2000} min={10} onValueChange={setRegulars} step={10} value={regulars} />
              <CalculatorSlider format={PERCENT} label="Share who slip away in a year" max={50} min={5} onValueChange={setShare} step={5} value={share} />
              <div className="relative mt-auto hidden aspect-[3/2] overflow-hidden rounded-xl lg:block">
                <Image
                  alt="A regular chatting with the owner across a cafe counter"
                  className="object-cover"
                  fill
                  sizes="(min-width: 1024px) 420px, 100vw"
                  src="/images/calculator/regular-at-counter.jpg"
                />
                <p className="absolute inset-x-3 bottom-3 rounded-lg bg-foreground/85 px-3 py-2 text-xs text-background">
                  Every regular has a name, an order and a habit worth keeping.
                </p>
              </div>
            </CardPanel>
          </Card>

          <Card className="min-w-0">
            <CardPanel className="grid gap-6">
              <div className="grid gap-1">
                <p className="text-sm text-muted-foreground">Revenue lost in a year</p>
                <p aria-live="polite" className="text-4xl font-bold tracking-tight tabular-nums wrap-anywhere sm:text-5xl lg:text-6xl">
                  <AnimatedNumber format={formatDollars} value={lost} />
                </p>
                <p className="text-sm text-muted-foreground">
                  Bring back 1 in 3 drifting regulars and you keep{" "}
                  <span className="font-bold text-foreground tabular-nums">
                    <AnimatedNumber format={formatDollars} value={winBack} />
                  </span>
                  .
                </p>
              </div>

              <LossChart formatShort={formatShort} lost={lost} winBackShare={WIN_BACK} />

              <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-3">
                <StatTile label="Regulars lost">
                  <AnimatedNumber format={formatWhole} value={regularsLost} />
                </StatTile>
                <StatTile label="Visits lost">
                  <AnimatedNumber format={formatWhole} value={visitsLost} />
                </StatTile>
                <StatTile label="Kept if 1 in 3 return">
                  <AnimatedNumber format={formatDollars} value={winBack} />
                </StatTile>
              </div>

              <div className="relative aspect-[16/9] overflow-hidden rounded-xl lg:hidden">
                <Image
                  alt="A regular chatting with the owner across a cafe counter"
                  className="object-cover"
                  fill
                  sizes="100vw"
                  src="/images/calculator/regular-at-counter.jpg"
                />
              </div>

              <p className="text-xs text-muted-foreground">An estimate from the numbers you set.</p>
            </CardPanel>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
