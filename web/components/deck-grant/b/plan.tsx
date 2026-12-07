"use client";

import { plan, type ScenarioId } from "@/lib/deck-grant-data-b";
import { Label, Panel, st } from "../primitives";
import { scenarioBreakEven, scenarioPoints, sharePercent } from "./model";
import { money, Segmented, useSlideState } from "./shared";

const W = 720;
const H = 400;
const X0 = 56;
const X1 = 692;
const YT = 44;
const YB = 356;
const MAX = 2600;
const FLAG = 172;
const ticks = [0, 600, 1200, 1800, 2400];
const yearMonths = [12, 24, 36];

const options = plan.scenarios.map((scenario) => ({ value: scenario.id, label: scenario.name }));

function x(month: number) {
  return X0 + (month / 36) * (X1 - X0);
}

function y(shops: number) {
  return YB - (shops / MAX) * (YB - YT);
}

function path(shops: [number, number, number]) {
  return scenarioPoints(shops)
    .map((point) => `${x(point.month)},${y(point.shops)}`)
    .join(" ");
}

function Chart({ selected }: { selected: ScenarioId }) {
  const current = plan.scenarios.find((scenario) => scenario.id === selected) ?? plan.scenarios[1];
  const even = scenarioBreakEven(current.shops);
  const flagX = even ? Math.min(X1 - FLAG, Math.max(4, x(even.at) - FLAG / 2)) : 0;

  return (
    <svg
      aria-label="Paying shops at the end of each year for the conservative, base and strong plans"
      className="dg-fade block w-full shrink-0"
      role="img"
      style={st(4)}
      viewBox={`0 0 ${W} ${H}`}
    >
      {ticks.map((tick) => (
        <g key={tick}>
          <line
            className="stroke-foreground"
            strokeOpacity={tick === 0 ? 0.3 : 0.08}
            x1={X0}
            x2={X1}
            y1={y(tick)}
            y2={y(tick)}
          />
          <text className="fill-muted-foreground" fontSize={11} textAnchor="end" x={X0 - 10} y={y(tick) + 4}>
            {tick.toLocaleString("en-US")}
          </text>
        </g>
      ))}
      {yearMonths.map((month, i) => (
        <text
          className="fill-muted-foreground"
          fontSize={12}
          fontWeight={700}
          key={month}
          textAnchor="middle"
          x={x(month)}
          y={YB + 24}
        >
          {plan.years[i]}
        </text>
      ))}
      {plan.scenarios
        .filter((scenario) => scenario.id !== selected)
        .map((scenario) => (
          <polyline
            className="stroke-foreground"
            fill="none"
            key={scenario.id}
            points={path(scenario.shops)}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity={0.16}
            strokeWidth={2}
          />
        ))}
      <polygon
        className="fill-green"
        fillOpacity={0.14}
        points={`${path(current.shops)} ${x(36)},${y(0)} ${x(0)},${y(0)}`}
      />
      <polyline
        className="stroke-green"
        fill="none"
        points={path(current.shops)}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={4}
      />
      {even && (
        <g>
          <line
            className="stroke-foreground"
            strokeDasharray="3 4"
            strokeOpacity={0.5}
            x1={x(even.at)}
            x2={x(even.at)}
            y1={34}
            y2={YB}
          />
          <rect className="fill-foreground" height={30} rx={15} width={FLAG} x={flagX} y={4} />
          <text
            className="fill-background"
            fontSize={12}
            fontWeight={700}
            textAnchor="middle"
            x={flagX + FLAG / 2}
            y={23}
          >
            {plan.breakEven} {even.month}
          </text>
          <circle
            className="fill-foreground stroke-card"
            cx={x(even.at)}
            cy={y(plan.breakEvenShops)}
            r={5}
            strokeWidth={2}
          />
        </g>
      )}
      {yearMonths.map((month, i) => (
        <g key={month}>
          <circle className="fill-green stroke-card" cx={x(month)} cy={y(current.shops[i])} r={7} strokeWidth={3} />
          <text
            className="fill-foreground stroke-card"
            fontSize={14}
            fontWeight={700}
            paintOrder="stroke"
            strokeLinejoin="round"
            strokeWidth={5}
            textAnchor="end"
            x={x(month) - 12}
            y={y(current.shops[i]) - 10}
          >
            {current.shops[i].toLocaleString("en-US")}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function PlanBoard() {
  const [selected, setSelected] = useSlideState<ScenarioId>(plan.initial);
  const current = plan.scenarios.find((scenario) => scenario.id === selected) ?? plan.scenarios[1];

  return (
    <div className="grid min-h-0 flex-1 grid-cols-[1fr_340px] grid-rows-1 gap-5">
      <Panel className="dg-in h-full justify-between" style={st(2)}>
        <div className="flex h-12 shrink-0 items-center justify-between">
          <Label>{plan.chartLabel}</Label>
          <Segmented label="Plan" onChange={setSelected} options={options} value={selected} />
        </div>
        <Chart selected={selected} />
      </Panel>
      <div className="flex min-h-0 flex-col gap-4">
        {current.shops.map((shops, i) => (
          <Panel className="dg-in flex-1 justify-between px-6 py-4" key={plan.years[i]} style={st(3 + i)}>
            <div>
              <p className="font-bold text-[12px] text-muted-foreground uppercase leading-4 tracking-[0.14em]">
                {plan.years[i]}
              </p>
              <p className="mt-2 flex items-baseline gap-2 whitespace-nowrap">
                <span className="font-extrabold text-[36px] tabular-nums leading-none tracking-[-0.03em]">
                  {shops.toLocaleString("en-US")}
                </span>
                <span className="text-[15px] text-muted-foreground leading-none">{plan.captions.shops}</span>
              </p>
            </div>
            <div className="grid grid-cols-[1fr_auto] gap-4 border-t pt-3">
              <div>
                <p className="whitespace-nowrap font-bold text-[17px] tabular-nums leading-[22px]">
                  {money(shops * plan.revenuePerShop)}
                </p>
                <p className="whitespace-nowrap text-[12px] text-muted-foreground leading-4">
                  {plan.captions.revenue}
                </p>
              </div>
              <div>
                <p className="whitespace-nowrap font-bold text-[17px] tabular-nums leading-[22px]">
                  {sharePercent(shops)}
                </p>
                <p className="whitespace-nowrap text-[12px] text-muted-foreground leading-4">{plan.captions.share}</p>
              </div>
            </div>
          </Panel>
        ))}
      </div>
    </div>
  );
}
