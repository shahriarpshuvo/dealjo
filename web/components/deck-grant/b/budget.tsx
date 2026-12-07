"use client";

import { LayersIcon, MegaphoneIcon, RocketIcon, SparklesIcon, WalletIcon } from "lucide-react";
import { budget } from "@/lib/deck-grant-data-b";
import { cn } from "@/lib/utils";
import { CountUp, Panel, Stat, st, Text } from "../primitives";
import { focusRing, money, useSlideState } from "./shared";

const phaseIcons = [RocketIcon, LayersIcon, SparklesIcon];

export function BudgetBoard() {
  const [selected, setSelected] = useSlideState(0);
  const phase = budget.phases[selected];

  return (
    <Panel className="dg-in flex-1 justify-between" style={st(2)}>
      <div>
        <div className="grid grid-cols-6 gap-2">
          {budget.months.map((month) => (
            <p
              className="whitespace-nowrap font-bold text-[12px] text-muted-foreground uppercase leading-4 tracking-[0.14em]"
              key={month}
            >
              {month}
            </p>
          ))}
        </div>
        <div className="mt-3 grid h-[220px] grid-cols-6 gap-2">
          {budget.phases.map((item, i) => {
            const pressed = i === selected;
            const Icon = phaseIcons[i] ?? RocketIcon;
            return (
              <button
                aria-pressed={pressed}
                className={cn(
                  "dg-in flex cursor-pointer flex-col justify-between rounded-xl border p-5 text-left transition-colors duration-200",
                  focusRing,
                  item.span,
                  pressed ? "border-green bg-green text-ink" : "bg-muted hover:border-foreground/30",
                )}
                key={item.id}
                onClick={() => setSelected(i)}
                style={st(4 + i * 2)}
                type="button"
              >
                <span className="flex flex-col items-start gap-3">
                  <span
                    className={cn(
                      "flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-200",
                      pressed ? "bg-ink text-white" : "bg-card text-foreground",
                    )}
                  >
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <span className="whitespace-nowrap font-bold text-[20px] leading-7">{item.name}</span>
                </span>
                <span className="block whitespace-nowrap font-extrabold text-[26px] tabular-nums leading-none tracking-[-0.02em]">
                  {money(item.amount)}
                </span>
              </button>
            );
          })}
        </div>
        <div
          className="dg-in mt-2 flex h-[72px] items-center justify-between rounded-xl bg-foreground px-5 text-background"
          style={st(10)}
        >
          <p className="flex items-center gap-4 whitespace-nowrap">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-background/15">
              <MegaphoneIcon aria-hidden className="size-5" />
            </span>
            <span className="font-bold text-[20px] leading-7">{budget.market.name}</span>
            <span className="text-[14px] leading-5 opacity-70">{budget.market.body}</span>
          </p>
          <p className="whitespace-nowrap font-extrabold text-[26px] tabular-nums leading-none tracking-[-0.02em]">
            {money(budget.market.amount)}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_auto] items-end gap-8 border-t pt-6">
        <div>
          <p className="whitespace-nowrap font-bold text-[12px] text-muted-foreground uppercase leading-4 tracking-[0.14em]">
            {budget.shipsLabel} {phase.name}
          </p>
          <p className="mt-3 whitespace-nowrap font-bold text-[22px] leading-8">{phase.ships}</p>
        </div>
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-green text-ink">
              <WalletIcon aria-hidden className="size-6" />
            </span>
            <Stat className="items-center" size="md">
              <CountUp prefix="$" value={budget.total.value} />
            </Stat>
          </div>
          <Text className="mt-2 whitespace-nowrap">{budget.total.label}</Text>
        </div>
      </div>
    </Panel>
  );
}
