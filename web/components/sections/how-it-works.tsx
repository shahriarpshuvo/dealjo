import { type ReactNode } from "react";
import { CarrierBird } from "@/components/carrier-bird";
import { GrowthChart } from "@/components/growth-chart";
import { PlantProgress } from "@/components/plant-progress";
import { SyncPair } from "@/components/sync-pair";
import { Badge } from "@/components/ui/badge";
import { Card, CardAction, CardDescription, CardHeader, CardPanel, CardTitle } from "@/components/ui/card";
import { customers, returningByWeek } from "@/lib/sample-data";

const bare = "w-full max-w-none rounded-none border-0 bg-transparent p-0 shadow-none";
const clipped = "w-full max-w-none rounded-2xl border-0 bg-transparent p-0 shadow-none";

const regular = customers[0];

const steps = [
  {
    title: "It reads",
    description: "Every visit and purchase flows in from the till, so DealJo knows who the customers are, how often they come and what they buy.",
    illustration: <SyncPair className={bare} laptopLabel="The till" phoneLabel="DealJo" />,
  },
  {
    title: "It learns",
    description: "AI models each customer's normal rhythm, along with the shop's busy and quiet hours and its most valuable customers.",
    illustration: (
      <PlantProgress className={bare} label={`${regular.name}'s rhythm`} value={100}>
        <p className="text-center text-muted-foreground text-xs">Usually visits every {regular.rhythmDays} days</p>
      </PlantProgress>
    ),
  },
  {
    title: "It acts",
    description: "When a rhythm breaks or a better moment appears, an automation reaches the customer at the right time.",
    illustration: (
      <CarrierBird
        className={clipped}
        readyCaption="Sealed and timed to the moment a regular's rhythm starts to slip."
        recipient="Sam"
        sentCaption="Sent by SMS, email or a Wallet pass notification."
      />
    ),
  },
  {
    title: "It proves",
    description: "Every return is tracked back to the till, so the owner sees exactly how many customers came back and how much they spent.",
    illustration: (
      <GrowthChart
        className={bare}
        data={returningByWeek.map((week) => ({ label: week.week, value: week.count, ours: week.ours }))}
        title="Customers brought back this week"
      />
    ),
  },
];

export function HowItWorks() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 lg:px-8 py-20 md:py-28 lg:py-32" id="how-it-works">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="max-w-xl text-balance font-bold text-3xl leading-tight tracking-tight sm:text-4xl">How it works</h2>
        <p className="max-w-sm text-pretty text-base text-muted-foreground leading-relaxed md:text-end">
          DealJo plugs into the point-of-sale system the business already uses and works in four steps.
        </p>
      </div>
      <ol className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-2 lg:gap-6">
        {steps.map((step, i) => (
          <li key={step.title}>
            <Card className="h-full">
              <CardHeader className="pb-4">
                <CardAction>
                  <Badge size="sm" variant="secondary">
                    {i + 1}
                  </Badge>
                </CardAction>
                <CardTitle render={<h3 />}>{step.title}</CardTitle>
                <CardDescription>{step.description}</CardDescription>
              </CardHeader>
              <CardPanel className="pt-2">{step.illustration}</CardPanel>
            </Card>
          </li>
        ))}
      </ol>
    </section>
  );
}
