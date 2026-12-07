"use client";

import { LayoutDashboardIcon, SendIcon, SmartphoneIcon } from "lucide-react";
import { product } from "@/lib/deck-grant-data";
import { cn } from "@/lib/utils";
import { BrowserFrame, st } from "../primitives";
import { focusRing, holdButtonKeys, Lines, picked, useSlideState } from "./shared";

const icons = { home: LayoutDashboardIcon, campaigns: SendIcon, customer: SmartphoneIcon };

type TabId = keyof typeof icons;

export function ProductTabs() {
  const [tab, setTab] = useSlideState<string>(product.defaultTab);
  return (
    <div className="grid min-h-0 flex-1 grid-cols-[1fr_340px] grid-rows-1 gap-5">
      <div
        className="dg-in relative flex h-full items-center justify-center overflow-hidden rounded-2xl border bg-muted"
        id="dg-product-stage"
        role="tabpanel"
        style={st(2)}
      >
        <BrowserFrame
          alt={product.dashboardAlt}
          className={cn("w-[726px]", tab !== "home" && "hidden")}
          src={product.dashboard}
        />
        <img
          alt={product.campaignsAlt}
          className={cn("h-auto w-[728px] rounded-[13px]", tab !== "campaigns" && "hidden")}
          decoding="sync"
          height={290}
          loading="eager"
          src={product.campaigns}
          width={1164}
        />
        <img
          alt={product.customerAlt}
          className={cn(
            "h-[484px] w-[516px] rounded-xl border border-black/10 bg-white object-cover",
            tab !== "customer" && "hidden",
          )}
          decoding="sync"
          height={600}
          loading="eager"
          src={product.customer}
          width={640}
        />
      </div>
      <div aria-orientation="vertical" className="flex min-h-0 flex-col gap-4" role="tablist">
        {product.tabs.map((item, i) => {
          const Icon = icons[item.id as TabId];
          const on = item.id === tab;
          return (
            <button
              aria-controls="dg-product-stage"
              aria-selected={on}
              className={cn(
                "dg-in flex min-h-0 flex-1 items-center gap-4 rounded-2xl border px-6 text-left transition-colors",
                focusRing,
                on ? picked : "bg-card hover:bg-muted/40",
              )}
              key={item.id}
              onClick={() => setTab(item.id)}
              onKeyDown={holdButtonKeys}
              role="tab"
              style={st(3 + i)}
              type="button"
            >
              <span
                className={cn(
                  "flex size-12 shrink-0 items-center justify-center rounded-full transition-colors",
                  on ? "bg-green text-ink" : "bg-muted text-foreground",
                )}
              >
                <Icon className="size-5" />
              </span>
              <span className="block">
                <span className="block whitespace-nowrap font-bold text-[19px] leading-6">{item.title}</span>
                <span className="mt-1.5 block text-[15px] text-muted-foreground leading-[1.4]">
                  <Lines lines={item.lines} />
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
