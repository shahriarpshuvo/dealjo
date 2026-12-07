"use client";

import { marketShare } from "@/lib/deck-grant-data";
import { formatNumber, Panel, Stat, st, Text } from "../primitives";
import { DeckSlider, useSlideState } from "./shared";

function formatRevenue(amount: number) {
  return amount >= 1_000_000 ? `$${(amount / 1_000_000).toFixed(2)}M` : `$${formatNumber(amount)}`;
}

export function MarketShare() {
  const [tenths, setTenths] = useSlideState(marketShare.defaultTenths);
  const shops = Math.round((tenths * marketShare.shops) / 1000 / marketShare.roundTo) * marketShare.roundTo;
  const revenue = shops * marketShare.yearlyPerShop;
  const milestone = marketShare.milestones.find((item) => item.tenths === tenths);

  return (
    <Panel className="dg-in h-[112px] shrink-0 flex-row items-center p-0" style={st(5)}>
      <DeckSlider
        className="w-[400px] shrink-0 px-7"
        display={`${(tenths / 10).toFixed(1)}%`}
        label={marketShare.label}
        max={marketShare.maxTenths}
        min={marketShare.minTenths}
        note={milestone?.label}
        onValueChange={setTenths}
        step={1}
        value={tenths}
      />
      <div aria-live="polite" className="flex h-full flex-1 flex-col justify-center border-l px-5">
        <Stat size="md">{formatNumber(shops)}</Stat>
        <Text className="mt-1.5 whitespace-nowrap">{marketShare.shopsLabel}</Text>
      </div>
      <div aria-live="polite" className="flex h-full flex-1 flex-col justify-center border-l px-5">
        <Stat prefix={marketShare.revenuePrefix} size="md">
          {formatRevenue(revenue)}
        </Stat>
        <Text className="mt-1.5 whitespace-nowrap">{marketShare.revenueLabel}</Text>
      </div>
    </Panel>
  );
}
