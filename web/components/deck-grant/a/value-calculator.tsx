"use client";

import { value } from "@/lib/deck-grant-data";
import { formatNumber, Panel, Stat, st } from "../primitives";
import { DeckSlider, useSlideState } from "./shared";

const { regulars: regularsRange, share: shareRange, spend: spendRange } = value.sliders;

export function ValueCalculator() {
  const [regulars, setRegulars] = useSlideState(regularsRange.value);
  const [share, setShare] = useSlideState(shareRange.value);
  const [spend, setSpend] = useSlideState(spendRange.value);

  const lost = (regulars * share * value.visitsPerYear * spend) / 100;
  const back = Math.round(lost / (value.broughtBackOneIn * 12));
  const multiple = Math.floor(back / value.plan);

  return (
    <Panel className="dg-in h-full flex-row p-0" style={st(3)}>
      <div className="flex w-[310px] shrink-0 flex-col justify-center gap-7 border-r py-7 pr-4 pl-7">
        <DeckSlider
          display={formatNumber(regulars)}
          label={regularsRange.label}
          max={regularsRange.max}
          min={regularsRange.min}
          onValueChange={setRegulars}
          step={regularsRange.step}
          value={regulars}
        />
        <DeckSlider
          display={`${share}%`}
          label={shareRange.label}
          max={shareRange.max}
          min={shareRange.min}
          onValueChange={setShare}
          step={shareRange.step}
          value={share}
        />
        <DeckSlider
          display={`$${spend}`}
          label={spendRange.label}
          max={spendRange.max}
          min={spendRange.min}
          onValueChange={setSpend}
          step={spendRange.step}
          value={spend}
        />
      </div>
      <div aria-live="polite" className="flex min-w-0 flex-1 flex-col justify-center gap-7 py-7 pr-7 pl-5">
        <div>
          <p className="whitespace-nowrap text-[15px] text-muted-foreground leading-5">{value.results.lost}</p>
          <Stat className="mt-1.5" size="md">
            ${formatNumber(lost)}
          </Stat>
        </div>
        <div>
          <p className="whitespace-nowrap text-[15px] text-muted-foreground leading-5">{value.results.back}</p>
          <Stat accent className="mt-2.5">
            ${formatNumber(back)}
          </Stat>
        </div>
        <div>
          <p className="whitespace-nowrap text-[15px] text-muted-foreground leading-5">{value.results.multiple}</p>
          <Stat className="mt-1.5" size="md">
            {formatNumber(multiple)}x
          </Stat>
        </div>
      </div>
    </Panel>
  );
}
