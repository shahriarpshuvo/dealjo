"use client";

import { useId } from "react";
import { Slider } from "@/components/ui/slider";
import { breakEven } from "@/lib/deck-grant-data-b";
import { Label, Panel, st, Text } from "../primitives";
import { shopsAtMonth, solveBreakEven } from "./model";
import { money, useSlideState } from "./shared";

type Inputs = { cost: number; win: number; price: number };
type InputKey = keyof Inputs;

const initial: Inputs = {
  cost: breakEven.sliders.cost.initial,
  win: breakEven.sliders.win.initial,
  price: breakEven.sliders.price.initial,
};

const order: InputKey[] = ["cost", "win", "price"];

const W = 700;
const H = 420;
const X0 = 64;
const X1 = 688;
const YT = 48;
const YB = 376;
const FLAG = 176;
const months = [1, 3, 6, 9, 12, 15, 18, 21, 24];
const ticks = [0, 10000, 20000, 30000, 40000];
const nodes = [1, breakEven.growth.start, breakEven.growth.mid, breakEven.growth.end];

function x(month: number) {
  return X0 + ((month - 1) / (breakEven.growth.end - 1)) * (X1 - X0);
}

function y(value: number) {
  return YB - (value / breakEven.axisMax) * (YB - YT);
}

function Chart({ cost, contribution, shops, reached, at, month }: ReturnType<typeof solveBreakEven> & { cost: number }) {
  const clip = useId();
  const line = nodes.map((m) => `${x(m)},${y(shopsAtMonth(m) * contribution)}`).join(" ");
  const after = nodes.filter((m) => m > at).map((m) => `${x(m)},${y(shopsAtMonth(m) * contribution)}`);
  const area = [`${x(at)},${y(cost)}`, ...after, `${X1},${y(cost)}`].join(" ");
  const flagX = Math.min(X1 - FLAG, Math.max(X0, x(at) - FLAG / 2));

  return (
    <svg
      aria-label="Monthly contribution from paying shops against the monthly running cost, months 1 to 24"
      className="dg-fade block w-full shrink-0"
      role="img"
      style={st(4)}
      viewBox={`0 0 ${W} ${H}`}
    >
      <defs>
        <clipPath id={clip}>
          <rect height={YB - YT + 3} width={X1 - X0 + 3} x={X0} y={YT} />
        </clipPath>
      </defs>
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
            {money(tick)}
          </text>
        </g>
      ))}
      {months.map((m) => (
        <text className="fill-muted-foreground" fontSize={11} key={m} textAnchor="middle" x={x(m)} y={YB + 22}>
          {m === 1 ? "Month 1" : m}
        </text>
      ))}
      <g clipPath={`url(#${clip})`}>
        {reached && <polygon className="fill-green" fillOpacity={0.16} points={area} />}
        <line className="stroke-foreground" strokeWidth={2} x1={X0} x2={X1} y1={y(cost)} y2={y(cost)} />
        <polyline
          className="stroke-green"
          fill="none"
          points={line}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={4}
        />
      </g>
      {reached && (
        <g>
          <line
            className="stroke-foreground"
            strokeDasharray="3 4"
            strokeOpacity={0.5}
            x1={x(at)}
            x2={x(at)}
            y1={38}
            y2={YB}
          />
          <circle className="fill-green stroke-card" cx={x(at)} cy={y(cost)} r={7} strokeWidth={3} />
          <rect className="fill-foreground" height={30} rx={15} width={FLAG} x={flagX} y={8} />
          <text
            className="fill-background"
            fontSize={12}
            fontWeight={700}
            textAnchor="middle"
            x={flagX + FLAG / 2}
            y={27}
          >
            Month {month}, {shops.toLocaleString("en-US")} shops
          </text>
        </g>
      )}
    </svg>
  );
}

export function BreakEvenBoard() {
  const [inputs, setInputs] = useSlideState<Inputs>(initial);
  const result = solveBreakEven(inputs.cost, inputs.win, inputs.price);

  return (
    <div className="grid min-h-0 flex-1 grid-cols-[1fr_360px] grid-rows-1 gap-5">
      <Panel className="dg-in h-full justify-between" style={st(2)}>
        <div className="flex h-5 shrink-0 items-center justify-between">
          <Label>{breakEven.chartLabel}</Label>
          <div className="flex items-center gap-5 whitespace-nowrap text-[13px] text-muted-foreground leading-5">
            <span className="flex items-center gap-2">
              <span aria-hidden className="h-1 w-5 rounded-full bg-green" />
              {breakEven.legend.contribution}
            </span>
            <span className="flex items-center gap-2">
              <span aria-hidden className="h-0.5 w-5 rounded-full bg-foreground" />
              {breakEven.legend.cost}
            </span>
          </div>
        </div>
        <Chart cost={inputs.cost} {...result} />
      </Panel>
      <div className="flex min-h-0 flex-col gap-5">
        <Panel className="dg-in h-[180px] shrink-0 justify-between p-6" style={st(3)}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="whitespace-nowrap font-extrabold text-[48px] tabular-nums leading-none tracking-[-0.03em]">
                {result.shops.toLocaleString("en-US")}
              </p>
              <p className="mt-2 whitespace-nowrap text-[14px] text-muted-foreground leading-5">
                {breakEven.outputs.shops}
              </p>
            </div>
            <div>
              <p className="whitespace-nowrap font-extrabold text-[48px] tabular-nums leading-none tracking-[-0.03em]">
                {result.reached ? result.month : breakEven.outputs.beyond}
              </p>
              <p className="mt-2 whitespace-nowrap text-[14px] text-muted-foreground leading-5">
                {breakEven.outputs.month}
              </p>
            </div>
          </div>
          <Text className="h-10 text-[14px] leading-5">
            {breakEven.note.before} <span className="font-bold text-foreground">{money(result.contribution)}</span>{" "}
            {breakEven.note.after}
          </Text>
        </Panel>
        <Panel className="dg-in flex-1 justify-between p-6" style={st(4)}>
          {order.map((key) => {
            const slider = breakEven.sliders[key];
            return (
              <div key={key}>
                <div className="flex h-6 items-center justify-between whitespace-nowrap text-[14px] leading-6">
                  <span className="font-bold">{slider.label}</span>
                  <span className="font-bold tabular-nums">{money(inputs[key])}</span>
                </div>
                <Slider
                  className="[&_[data-slot=slider-control]]:h-10 [&_[data-slot=slider-control]]:items-center [&_[data-slot=slider-thumb]]:size-5"
                  getAriaLabel={() => slider.label}
                  max={slider.max}
                  min={slider.min}
                  onValueChange={(next) =>
                    setInputs({ ...inputs, [key]: Array.isArray(next) ? next[0] : next })
                  }
                  step={slider.step}
                  value={inputs[key]}
                />
              </div>
            );
          })}
        </Panel>
      </div>
    </div>
  );
}
