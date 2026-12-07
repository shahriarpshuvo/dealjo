"use client";

import { CheckIcon } from "lucide-react";
import { pricing } from "@/lib/deck-grant-data-b";
import { cn } from "@/lib/utils";
import { Panel, st } from "../primitives";
import { Segmented, useSlideState } from "./shared";

type Billing = "yearly" | "monthly";

const options: { value: Billing; label: string }[] = [
  { value: "yearly", label: pricing.billing.yearly },
  { value: "monthly", label: pricing.billing.monthly },
];

export function PricingBoard() {
  const [billing, setBilling] = useSlideState<Billing>("yearly");

  return (
    <div className="flex min-h-0 flex-1 flex-col justify-center gap-6">
      <div className="dg-in flex h-12 shrink-0 items-center justify-center" style={st(2)}>
        <Segmented label="Billing period" onChange={setBilling} options={options} value={billing} />
      </div>
      <div className="grid h-[384px] shrink-0 grid-cols-4 grid-rows-1 gap-4">
        {pricing.plans.map((plan, i) => (
          <Panel
            className={cn("dg-in h-full justify-between p-5", plan.key && "border-2 border-green p-[19px]")}
            key={plan.id}
            style={st(3 + i)}
          >
            <div className="flex h-7 items-center justify-between">
              <p className="whitespace-nowrap font-bold text-[22px] leading-7">{plan.name}</p>
              {plan.key && (
                <span className="flex h-7 items-center whitespace-nowrap rounded-full bg-green px-3 font-bold text-[12px] text-ink leading-none">
                  {pricing.badge}
                </span>
              )}
            </div>
            <p className="flex items-baseline gap-1.5 whitespace-nowrap">
              <span className="font-extrabold text-[56px] tabular-nums leading-none tracking-[-0.03em]">
                {plan[billing]}
              </span>
              <span className="font-bold text-[15px] text-muted-foreground leading-none">{plan.per}</span>
            </p>
            <ul className="border-t">
              {plan.features.map((feature, f) => (
                <li
                  className={cn(
                    "flex h-12 items-center gap-2.5 whitespace-nowrap text-[15px] leading-5",
                    f > 0 && "border-t",
                  )}
                  key={feature}
                >
                  <CheckIcon aria-hidden className="size-4 shrink-0" strokeWidth={3} />
                  {feature}
                </li>
              ))}
            </ul>
          </Panel>
        ))}
      </div>
    </div>
  );
}
