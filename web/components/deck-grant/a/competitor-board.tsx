"use client";

import { BrainIcon, CheckIcon, ClockIcon, PlugIcon, ReceiptIcon, StoreIcon, TagIcon } from "lucide-react";
import { Logo } from "@/components/logo";
import { competitors } from "@/lib/deck-grant-data";
import { cn } from "@/lib/utils";
import { st } from "../primitives";
import { holdButtonKeys, useSlideState } from "./shared";

const icons = [StoreIcon, PlugIcon, ClockIcon, BrainIcon, ReceiptIcon, TagIcon];

type RivalId = keyof (typeof competitors.rows)[number]["them"];

const quiet = new Set(competitors.quiet);

export function CompetitorBoard() {
  const [rival, setRival] = useSlideState<string | null>(null);
  const tone = (id: string) => (rival === null ? "" : rival === id ? "bg-muted/70" : "opacity-30");
  const lastRow = competitors.rows.length - 1;

  return (
    <div
      className="dg-in relative my-[12px] grid shrink-0 grid-cols-[164px_1.7fr_repeat(4,1fr)] rounded-3xl border bg-card py-2"
      style={st(2)}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-[-14px] left-[164px] w-[calc((100%-164px)*1.7/5.7)] rounded-3xl bg-[#121212] bg-[radial-gradient(110%_55%_at_50%_0%,rgba(30,215,96,0.3),transparent_62%)] shadow-2xl/25"
      />
      <div />
      <div className="relative flex h-[58px] flex-col justify-center gap-1.5 px-6">
        <Logo scale={0.4} tone="dark" />
        <span className="whitespace-nowrap text-[12px] text-white/60 leading-4">{competitors.tagline}</span>
      </div>
      {competitors.rivals.map((item) => (
        <button
          aria-pressed={rival === item.id}
          className={cn(
            "flex h-[58px] min-w-0 flex-col justify-center gap-1 rounded-t-xl px-3.5 text-left outline-none transition-[opacity,background-color] hover:bg-muted/70 focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-inset",
            tone(item.id),
          )}
          key={item.id}
          onClick={() => setRival(rival === item.id ? null : item.id)}
          onKeyDown={holdButtonKeys}
          type="button"
        >
          <span className="block truncate font-bold text-[14px] leading-5">{item.name}</span>
          <span className="block truncate text-[12px] text-muted-foreground leading-4">{item.kind}</span>
        </button>
      ))}
      {competitors.rows.map((row, i) => {
        const Icon = icons[i];
        return (
          <div className="dg-in col-span-full grid grid-cols-subgrid" key={row.label} style={st(4 + i)}>
            <div className="flex h-16 items-center gap-2.5 border-t pl-4 font-bold text-[14px] leading-5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <Icon aria-hidden className="size-4" />
              </span>
              <span className="whitespace-nowrap">{row.label}</span>
            </div>
            <div className="relative flex h-16 items-center gap-3 border-white/10 border-t px-6 text-[14px] text-white leading-5">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-green text-[#121212]">
                <CheckIcon aria-hidden className="size-3.5" strokeWidth={3} />
              </span>
              <span className="whitespace-nowrap font-bold">{row.dealjo}</span>
            </div>
            {competitors.rivals.map((item) => {
              const cell = row.them[item.id as RivalId];
              return (
                <div
                  className={cn(
                    "flex h-16 min-w-0 items-center border-t px-3.5 text-[13px] leading-5 transition-[opacity,background-color]",
                    quiet.has(cell) ? "text-muted-foreground/70" : "text-foreground/80",
                    i === lastRow && "rounded-b-xl",
                    tone(item.id),
                  )}
                  key={item.id}
                >
                  <span className="truncate">{cell}</span>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
