import type { ReactNode } from "react";
import { GrowthChart } from "@/components/growth-chart";
import { Logo } from "@/components/logo";
import { SinceYouLeft } from "@/components/since-you-left";
import { SyncPair } from "@/components/sync-pair";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardFrame, CardHeader, CardPanel, CardTitle } from "@/components/ui/card";
import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { VersusTable } from "@/components/versus-table";
import {
  automationGroups,
  baseCaseGrowth,
  competitors,
  dashboardCallouts,
  driftRows,
  gtmPhases,
  marketCategories,
  marketCountries,
  marketStats,
  plans,
  problemPoints,
  proofSteps,
  scenarios,
  slideThemes,
  steps,
  unitMetrics,
  useOfFunds,
  versusRows,
} from "@/lib/deck-data";
import { FeatureBento } from "./feature-bento";
import { ImagePlaceholder } from "./image-placeholder";
import { Headline, Lead, Slide } from "./slide";
import { StatsBand } from "./stats-band";

function GreenDot() {
  return <span aria-hidden className="inline-block size-2 shrink-0 rounded-full bg-green" />;
}

function Note({ children }: { children: ReactNode }) {
  return (
    <Badge size="lg" variant="outline">
      {children}
    </Badge>
  );
}

function TitleSlide() {
  return (
    <Slide className="items-center justify-center pb-16 text-center" logo={false} theme={slideThemes[0]}>
      <Logo scale={1.1} tone="dark" />
      <h1 className="mt-14 text-balance font-bold font-heading text-6xl leading-[1.05] tracking-tight">
        Turn first visits into regulars.
      </h1>
      <Lead className="mt-6 text-xl">The Repeat Demand Engine for local shops.</Lead>
    </Slide>
  );
}

function ProblemSlide() {
  return (
    <Slide theme={slideThemes[1]}>
      <div className="grid flex-1 grid-cols-[1fr_26rem] items-center gap-16">
        <div>
          <Headline>Most first visits never become a second.</Headline>
          <ul className="mt-10 flex flex-col">
            {problemPoints.map((point, i) => (
              <li key={point}>
                {i > 0 && <Separator />}
                <p className="py-4 text-lg">{point}</p>
              </li>
            ))}
          </ul>
          <Lead className="mt-6">The till records every sale, but never says who is drifting away.</Lead>
        </div>
        <div className="flex flex-col items-start gap-3">
          <SinceYouLeft caption="Days since the last visit" rows={driftRows} title="Regulars drifting" />
          <Note>Sample data</Note>
        </div>
      </div>
    </Slide>
  );
}

function LoyaltySlide() {
  return (
    <Slide theme={slideThemes[2]}>
      <div className="grid flex-1 grid-cols-[1fr_28rem] items-center gap-16">
        <div>
          <Headline>Loyalty cards wait. Customers drift.</Headline>
          <Lead className="mt-6 max-w-xl">
            Loyalty tools wait for the customer to come back on their own, then stay silent for months in between.
          </Lead>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed">
            Our first model, a shared coin wallet, needed about 20 visits before a first reward.
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Shared coin wallet</CardTitle>
            <CardDescription>$0.50 a visit</CardDescription>
          </CardHeader>
          <CardPanel>
            <Progress max={20} value={1}>
              <div className="flex items-center justify-between gap-2">
                <ProgressLabel className="font-normal">Visits to a first reward</ProgressLabel>
                <ProgressValue>{() => "1 of about 20"}</ProgressValue>
              </div>
              <ProgressTrack>
                <ProgressIndicator />
              </ProgressTrack>
            </Progress>
            <Separator className="my-5" />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Messages between visits</span>
              <span className="tabular-nums">None</span>
            </div>
          </CardPanel>
        </Card>
      </div>
    </Slide>
  );
}

function SolutionSlide() {
  return (
    <Slide theme={slideThemes[3]}>
      <div className="grid flex-1 grid-cols-[1fr_36rem] items-center gap-12">
        <div>
          <Headline>DealJo is the Repeat Demand Engine.</Headline>
          <Lead className="mt-6">
            It connects to the till a shop already uses, learns how often each customer visits, and brings them back
            when they start to drift.
          </Lead>
          <p className="mt-8 flex items-center gap-3 text-base">
            <GreenDot />
            More returning customers, more revenue, every month.
          </p>
        </div>
        <ImagePlaceholder className="w-full" id="homepage-hero" />
      </div>
    </Slide>
  );
}

function HowSlide() {
  return (
    <Slide theme={slideThemes[4]}>
      <div className="flex flex-1 flex-col justify-center">
        <div className="flex items-center justify-between gap-12">
          <div>
            <Headline>Four steps. No campaigns to design.</Headline>
            <Lead className="mt-4">The owner approves, sets limits, reads results.</Lead>
          </div>
          <SyncPair className="max-w-[22rem] shrink-0" laptopLabel="The till" phoneLabel="Customer" />
        </div>
        <div className="mt-10 grid grid-cols-4 gap-3">
          {steps.map((step, i) => (
            <Card key={step.title}>
              <CardHeader>
                <Badge className="mb-3 w-fit" variant="outline">
                  {i + 1}
                </Badge>
                <CardTitle className="font-bold text-base">{step.title}</CardTitle>
                <CardDescription className="leading-relaxed">{step.body}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </Slide>
  );
}

function DashboardSlide() {
  return (
    <Slide theme={slideThemes[5]}>
      <Headline>Three questions, answered every month.</Headline>
      <div className="mt-8 flex min-h-0 flex-1 items-start gap-6">
        <ImagePlaceholder className="h-[27rem] shrink-0" id="dashboard" />
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          {dashboardCallouts.map((item) => (
            <Card key={item.label}>
              <CardHeader className="gap-2 p-5">
                <CardDescription className="flex items-center gap-2">
                  {item.key && <GreenDot />}
                  {item.label}
                </CardDescription>
                <CardTitle className="font-bold text-3xl tabular-nums tracking-tight">{item.value}</CardTitle>
                {item.detail && <CardDescription>{item.detail}</CardDescription>}
              </CardHeader>
            </Card>
          ))}
          <div>
            <Note>Sample data</Note>
          </div>
        </div>
      </div>
    </Slide>
  );
}

function AutomationsSlide() {
  return (
    <Slide className="justify-center" theme={slideThemes[6]}>
      <FeatureBento
        className="max-w-none"
        features={automationGroups}
        title="14 automations, working while the shop is busy."
      />
    </Slide>
  );
}

function CustomerSlide() {
  return (
    <Slide className="pt-10 pb-2" theme={slideThemes[7]}>
      <div className="grid min-h-0 flex-1 grid-cols-[1fr_auto] items-center gap-20">
        <div>
          <Headline>The shop&apos;s own page. No app to install.</Headline>
          <Lead className="mt-6 max-w-xl">
            Customers scan a QR code at the counter and join in seconds. They see rewards, progress and offers, and
            add a pass to Apple Wallet or Google Wallet. All in the shop&apos;s logo, colours and voice.
          </Lead>
          <Card className="mt-8 max-w-sm">
            <CardPanel className="p-5">
              <Progress max={10} value={8}>
                <ProgressLabel className="font-normal">Two more visits to your free coffee</ProgressLabel>
                <ProgressTrack>
                  <ProgressIndicator />
                </ProgressTrack>
              </Progress>
            </CardPanel>
          </Card>
        </div>
        <ImagePlaceholder className="h-[33rem]" id="phone" />
      </div>
    </Slide>
  );
}

function ProofSlide() {
  return (
    <Slide theme={slideThemes[8]}>
      <div className="grid flex-1 grid-cols-[1fr_26rem] items-center gap-16">
        <div>
          <Headline>Every return is proven, not assumed.</Headline>
          <Lead className="mt-6 max-w-xl">
            Revenue brought back is measured against a holdout group that received no messages, and tracked to the
            till.
          </Lead>
        </div>
        <Card>
          <CardHeader>
            <CardDescription>Revenue brought back this month</CardDescription>
            <CardTitle className="mt-2 font-bold text-6xl text-green tabular-nums tracking-tight">$3,120</CardTitle>
            <CardDescription className="mt-2 text-base text-foreground">
              from 64 customers brought back
            </CardDescription>
          </CardHeader>
          <CardPanel>
            <Separator className="mb-4" />
            <ol className="flex flex-col gap-2.5 text-muted-foreground text-sm">
              {proofSteps.map((step, i) => (
                <li className="flex items-center gap-3" key={step}>
                  <Badge variant="outline">{i + 1}</Badge>
                  {step}
                </li>
              ))}
            </ol>
            <div className="mt-5">
              <Note>Sample data</Note>
            </div>
          </CardPanel>
        </Card>
      </div>
    </Slide>
  );
}

function MarketSlide() {
  return (
    <Slide className="justify-center" theme={slideThemes[9]}>
      <StatsBand
        className="max-w-none"
        description="Estimates from the DealJo business audit."
        stats={marketStats}
        title="About 500,000 shops that grow on regulars."
      />
      <div className="mt-8 flex items-center justify-between gap-8">
        <p className="flex gap-6 text-sm">
          {marketCountries.map((c) => (
            <span key={c.name}>
              <span className="text-muted-foreground">{c.name}</span> <span className="tabular-nums">{c.count}</span>
            </span>
          ))}
        </p>
        <div className="flex flex-wrap justify-end gap-1.5">
          {marketCategories.map((c) => (
            <Badge key={c} size="lg" variant="secondary">
              {c}
            </Badge>
          ))}
        </div>
      </div>
    </Slide>
  );
}

function ModelSlide() {
  return (
    <Slide theme={slideThemes[10]}>
      <div className="grid flex-1 grid-cols-[1fr_24rem] items-center gap-16">
        <div>
          <Headline>Simple plans, healthy margins.</Headline>
          <div className="mt-10 grid grid-cols-2 gap-3">
            {unitMetrics.map((m) => (
              <Card key={m.label}>
                <CardHeader className="gap-2 p-5">
                  <CardTitle className="font-bold text-3xl tabular-nums tracking-tight">
                    <span className="me-1.5 align-baseline text-lg text-muted-foreground">{m.prefix}</span>
                    {m.value}
                  </CardTitle>
                  <CardDescription>{m.label}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
          <p className="mt-5 text-muted-foreground text-sm">
            Projections. Assumes a 3 to 1 Grow to Pro split and 4% monthly churn.
          </p>
        </div>
        <CardFrame>
          {plans.map((plan) => (
            <Card key={plan.name}>
              <CardPanel className="flex items-center justify-between gap-4 p-5">
                <span className="font-bold">{plan.name}</span>
                <span className="text-muted-foreground text-sm">{plan.price}</span>
              </CardPanel>
            </Card>
          ))}
        </CardFrame>
      </div>
    </Slide>
  );
}

function CompetitionSlide() {
  return (
    <Slide className="justify-center pt-10" theme={slideThemes[11]}>
      <VersusTable
        className="max-w-[60rem] [&_h2]:font-bold [&_h2]:text-4xl [&>div]:mt-8"
        description="One flat price, no contracts, no surprise bills."
        groups={[
          {
            rows: versusRows.map((row) => ({
              label: row.label,
              values: { dealjo: row.dealjo, loyalty: row.loyalty },
            })),
          },
        ]}
        them={[{ id: "loyalty", name: "Loyalty tools" }]}
        title="Loyalty tools sell points. DealJo brings customers back."
        us={{ id: "dealjo", name: "DealJo" }}
      />
      <div className="mx-auto mt-6 flex w-full max-w-[60rem] flex-col gap-2 text-sm">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="me-2 w-16 text-muted-foreground">Loyalty</span>
          {competitors.loyalty.map((c) => (
            <Badge key={c} variant="secondary">
              {c}
            </Badge>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="me-2 w-16 text-muted-foreground">Reviews</span>
          {competitors.reviews.map((c) => (
            <Badge key={c} variant="secondary">
              {c}
            </Badge>
          ))}
        </div>
      </div>
    </Slide>
  );
}

function GoToMarketSlide() {
  return (
    <Slide theme={slideThemes[12]}>
      <div className="flex flex-1 flex-col justify-center">
        <Headline>One shop at a time, through the marketplace.</Headline>
        <Lead className="mt-4">Every shop gets value on day one, with no network to build.</Lead>
        <div className="mt-10 grid grid-cols-3 gap-3">
          {gtmPhases.map((phase) => (
            <Card key={phase.weeks}>
              <CardHeader>
                <Badge className="mb-3 w-fit" variant="outline">
                  {phase.weeks}
                </Badge>
                <CardTitle className="font-bold text-base">{phase.title}</CardTitle>
                <CardDescription className="leading-relaxed">{phase.body}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
        <Separator className="mt-8" />
        <p className="mt-5 text-muted-foreground text-sm">
          Then Lightspeed Retail, Clover or Square, the US, and the UK and Australia in year two.
        </p>
      </div>
    </Slide>
  );
}

function ScenariosSlide() {
  return (
    <Slide theme={slideThemes[13]}>
      <div className="grid flex-1 grid-cols-[1fr_24rem] items-center gap-14">
        <div>
          <Headline>Three paths to year three.</Headline>
          <Card className="mt-10">
            <Table className="text-sm">
              <TableHeader>
                <TableRow>
                  <TableHead className="ps-5">Scenario</TableHead>
                  <TableHead className="text-right">Year 1</TableHead>
                  <TableHead className="text-right">Year 2</TableHead>
                  <TableHead className="text-right">Year 3</TableHead>
                  <TableHead className="pe-5 text-right">Recurring revenue, year 3</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {scenarios.map((s) => (
                  <TableRow key={s.name}>
                    <TableCell className="py-4 ps-5">{s.name}</TableCell>
                    {s.years.map((y, i) => (
                      <TableCell className="py-4 text-right tabular-nums" key={i}>
                        {y}
                      </TableCell>
                    ))}
                    <TableCell className="py-4 pe-5 text-right tabular-nums">{s.arr}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
          <p className="mt-4 text-muted-foreground text-sm">
            Projections. Paying businesses at the end of each year.
          </p>
        </div>
        <GrowthChart
          className="max-w-none"
          data={baseCaseGrowth}
          title="Base case, paying businesses"
        />
      </div>
    </Slide>
  );
}

function AskSlide() {
  return (
    <Slide className="justify-center pb-16" logo={false} theme={slideThemes[14]}>
      <Logo scale={0.6} tone="dark" />
      <Headline className="mt-12 text-5xl">Raising $750,000 to bring regulars back.</Headline>
      <div className="mt-12 grid max-w-3xl grid-cols-3 gap-3">
        {useOfFunds.map((f) => (
          <Card key={f.label}>
            <CardHeader className="gap-2 p-5">
              <CardTitle className="font-bold text-2xl tabular-nums">{f.share}</CardTitle>
              <CardDescription>{f.label}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
      <p className="mt-12 flex items-center gap-3 text-lg">
        <GreenDot />
        Meherul Mizu, Founder, dealjo.com
      </p>
    </Slide>
  );
}

export const slides = [
  TitleSlide,
  ProblemSlide,
  LoyaltySlide,
  SolutionSlide,
  HowSlide,
  DashboardSlide,
  AutomationsSlide,
  CustomerSlide,
  ProofSlide,
  MarketSlide,
  ModelSlide,
  CompetitionSlide,
  GoToMarketSlide,
  ScenariosSlide,
  AskSlide,
];
