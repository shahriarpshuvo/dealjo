import { ChevronRightIcon } from "lucide-react";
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
  blockers,
  competitors,
  dashboardCallouts,
  driftRows,
  fundingTracks,
  grantPrograms,
  grantProject,
  gtmNext,
  gtmPhases,
  impactNote,
  impactStats,
  journey,
  marketCategories,
  marketNote,
  marketStats,
  naasFlow,
  naasGuardrails,
  nextSteps,
  plans,
  pressureSource,
  pressureStats,
  problemPoints,
  proofSteps,
  scenarios,
  steps,
  unitMetrics,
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
    <Slide className="items-center justify-center pb-16 text-center" logo={false} theme="dark">
      <Logo scale={1.1} tone="dark" />
      <h1 className="mt-14 max-w-4xl text-balance font-bold font-heading text-6xl leading-[1.05] tracking-tight">
        The Repeat Demand Engine for local shops.
      </h1>
      <Lead className="mt-6 text-xl">Keeping Canada&apos;s neighbourhood shops alive, one regular at a time.</Lead>
    </Slide>
  );
}

function WhyNowSlide() {
  return (
    <Slide theme="light">
      <div className="flex flex-1 flex-col justify-center">
        <Headline className="max-w-3xl">Canada&apos;s main street is under pressure.</Headline>
        <Lead className="mt-4 max-w-3xl">
          Small businesses are 98.2% of Canadian employers and almost half of private sector jobs. Many are one slow season away from closing.
        </Lead>
        <div className="mt-10 grid grid-cols-3 gap-3">
          {pressureStats.map((stat) => (
            <Card key={stat.label}>
              <CardHeader className="gap-3 p-6">
                <CardTitle className="font-bold text-5xl tabular-nums tracking-tight">{stat.value}</CardTitle>
                <CardDescription className="text-base text-foreground leading-snug">{stat.label}</CardDescription>
                <CardDescription className="text-xs">{stat.source}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
        <p className="mt-5 text-muted-foreground text-xs">{pressureSource}</p>
      </div>
    </Slide>
  );
}

function ProblemSlide() {
  return (
    <Slide theme="light">
      <div className="grid flex-1 grid-cols-[1fr_26rem] items-center gap-16">
        <div>
          <Headline>A neighbourhood shop lives on its regulars, and has no way to bring them back.</Headline>
          <ul className="mt-8 flex flex-col">
            {problemPoints.map((point, i) => (
              <li key={point}>
                {i > 0 && <Separator />}
                <p className="py-3.5 text-lg">{point}</p>
              </li>
            ))}
          </ul>
          <Lead className="mt-5">The till records every sale, but never says who is drifting away.</Lead>
        </div>
        <div className="flex flex-col items-start gap-3">
          <SinceYouLeft caption="Days since the last visit" rows={driftRows} title="Regulars drifting" />
          <Note>Sample data</Note>
        </div>
      </div>
    </Slide>
  );
}

function BlockersSlide() {
  return (
    <Slide theme="light">
      <div className="flex flex-1 flex-col justify-center">
        <Headline className="max-w-3xl">Owners know regulars matter. They cannot act on it alone.</Headline>
        <div className="mt-10 grid grid-cols-3 gap-3">
          {blockers.map((item) => (
            <Card key={item.title}>
              <CardHeader className="gap-3 p-6">
                <CardTitle className="font-bold text-xl">{item.title}</CardTitle>
                <CardDescription className="text-base leading-relaxed">{item.body}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
        <p className="mt-8 flex items-center gap-3 text-base">
          <GreenDot />
          The shops that survive are the ones whose customers keep coming back.
        </p>
      </div>
    </Slide>
  );
}

function SolutionSlide() {
  return (
    <Slide theme="dark">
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
    <Slide theme="light">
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

function NaasSlide() {
  return (
    <Slide theme="light">
      <div className="flex flex-1 flex-col justify-center">
        <Headline>Nudge as a Service: the engine behind every return.</Headline>
        <Lead className="mt-4 max-w-3xl">
          One shared platform runs the whole loop for every shop. No marketing team, no agency, no campaign calendar.
        </Lead>
        <div className="mt-9 flex items-stretch gap-2">
          {naasFlow.map((step, i) => (
            <div className="flex min-w-0 flex-1 items-center gap-2" key={step.title}>
              <Card className="h-full flex-1">
                <CardHeader className="gap-2 p-5">
                  <Badge className="mb-1 w-fit" variant={i === naasFlow.length - 1 ? "default" : "outline"}>
                    {i + 1}
                  </Badge>
                  <CardTitle className="font-bold text-base">{step.title}</CardTitle>
                  <CardDescription className="leading-relaxed">{step.body}</CardDescription>
                </CardHeader>
              </Card>
              {i < naasFlow.length - 1 && (
                <ChevronRightIcon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
              )}
            </div>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-2">
          <span className="me-2 text-muted-foreground text-sm">Built in from day one</span>
          {naasGuardrails.map((g) => (
            <Badge key={g} size="lg" variant="secondary">
              {g}
            </Badge>
          ))}
        </div>
      </div>
    </Slide>
  );
}

function MembershipSlide() {
  return (
    <Slide theme="light">
      <div className="flex flex-1 flex-col justify-center">
        <div className="flex items-end justify-between gap-10">
          <div>
            <Headline>Every campaign ends in a membership.</Headline>
            <Lead className="mt-3">A one time visitor becomes a member, then a regular, then an advocate.</Lead>
          </div>
          <Note>Sample data</Note>
        </div>
        <ImagePlaceholder className="mt-7 w-full" id="campaigns" />
        <ol className="mt-5 grid grid-cols-5 gap-3">
          {journey.map((item, i) => (
            <li className="flex flex-col gap-1.5" key={item.stage}>
              <span className="flex items-center gap-2 font-bold text-sm">
                <Badge variant="outline">{i + 1}</Badge>
                {item.stage}
              </span>
              <span className="text-muted-foreground text-xs leading-relaxed">{item.body}</span>
            </li>
          ))}
        </ol>
      </div>
    </Slide>
  );
}

function DashboardSlide() {
  return (
    <Slide theme="light">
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
    <Slide className="justify-center" theme="light">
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
    <Slide className="pt-10 pb-2" theme="light">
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
    <Slide theme="dark">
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
    <Slide className="justify-center" theme="light">
      <StatsBand
        className="max-w-none"
        description="Canada first. Independent shops that grow on repeat customers."
        stats={marketStats}
        title="A Canadian market large enough to build on."
      />
      <div className="mt-8 flex items-center justify-between gap-8">
        <p className="max-w-xl text-muted-foreground text-xs leading-relaxed">{marketNote}</p>
        <div className="flex max-w-md flex-wrap justify-end gap-1.5">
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
    <Slide theme="light">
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
    <Slide className="justify-center pt-10" theme="light">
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
    <Slide theme="light">
      <div className="flex flex-1 flex-col justify-center">
        <Headline>Calgary first, then every Canadian main street.</Headline>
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
          {gtmNext}
        </p>
      </div>
    </Slide>
  );
}

function ScenariosSlide() {
  return (
    <Slide theme="light">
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

function ImpactSlide() {
  return (
    <Slide theme="light">
      <div className="flex flex-1 flex-col justify-center">
        <Headline className="max-w-3xl">What one shop gets back.</Headline>
        <Lead className="mt-4 max-w-3xl">
          Revenue that was already walking out the door, returned to a business that needs it to stay open.
        </Lead>
        <div className="mt-10 grid grid-cols-4 gap-3">
          {impactStats.map((stat) => (
            <Card key={stat.label}>
              <CardHeader className="gap-2 p-5">
                <CardTitle className="font-bold text-4xl tabular-nums tracking-tight">{stat.value}</CardTitle>
                <CardDescription className="text-base text-foreground leading-snug">{stat.label}</CardDescription>
                <CardDescription className="text-sm leading-relaxed">{stat.detail}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-base leading-relaxed">{impactNote}</p>
        <div className="mt-4">
          <Note>Illustration based on the sample shop</Note>
        </div>
      </div>
    </Slide>
  );
}

function FundingPlanSlide() {
  return (
    <Slide theme="light">
      <div className="flex flex-1 flex-col justify-center">
        <Headline>Three sources of funding, in this order.</Headline>
        <Lead className="mt-4 max-w-3xl">
          Grants come first because they cost no ownership and they fund exactly the work DealJo needs next.
        </Lead>
        <div className="mt-9 grid grid-cols-3 gap-3">
          {fundingTracks.map((track, i) => (
            <Card key={track.title}>
              <CardHeader className="gap-3 p-6">
                <Badge className="w-fit" variant={i === 0 ? "default" : "outline"}>
                  {track.order}
                </Badge>
                <CardTitle className="font-bold text-xl">{track.title}</CardTitle>
                <CardDescription className="font-bold text-base text-foreground">{track.amount}</CardDescription>
                <CardDescription className="leading-relaxed">{track.body}</CardDescription>
                <CardDescription className="text-xs">{track.when}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </Slide>
  );
}

function GrantsSlide() {
  return (
    <Slide theme="light">
      <div className="flex flex-1 flex-col justify-center">
        <Headline>The government programs DealJo fits.</Headline>
        <Card className="mt-8">
          <Table className="text-sm">
            <TableHeader>
              <TableRow>
                <TableHead className="ps-5">Program</TableHead>
                <TableHead>Run by</TableHead>
                <TableHead>What it pays</TableHead>
                <TableHead className="pe-5 text-right">When</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {grantPrograms.map((g) => (
                <TableRow key={g.program}>
                  <TableCell className="py-3.5 ps-5 font-bold">{g.program}</TableCell>
                  <TableCell className="py-3.5 text-muted-foreground">{g.runBy}</TableCell>
                  <TableCell className="py-3.5 whitespace-normal">{g.pays}</TableCell>
                  <TableCell className="py-3.5 pe-5 text-right">{g.fit}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
        <p className="mt-4 text-muted-foreground text-xs">
          Sources: Alberta Innovates, National Research Council of Canada, Canada Revenue Agency, Government of
          Alberta, PrairiesCan. Program terms as published in 2026.
        </p>
      </div>
    </Slide>
  );
}

function GrantProjectSlide() {
  return (
    <Slide theme="light">
      <div className="flex flex-1 flex-col justify-center">
        <Headline className="max-w-3xl">{grantProject.headline}</Headline>
        <Lead className="mt-4">{grantProject.detail}</Lead>
        <div className="mt-8 grid grid-cols-[20rem_1fr] gap-8">
          <CardFrame className="self-start">
            {grantProject.budget.map((b) => (
              <Card key={b.label}>
                <CardPanel className="flex items-center justify-between gap-4 p-5">
                  <span className="text-muted-foreground text-sm">{b.label}</span>
                  <span className="font-bold text-xl tabular-nums">{b.value}</span>
                </CardPanel>
              </Card>
            ))}
          </CardFrame>
          <div className="grid grid-cols-2 gap-3">
            {grantProject.work.map((w, i) => (
              <Card key={w.title}>
                <CardHeader className="gap-2 p-5">
                  <Badge className="mb-1 w-fit" variant="outline">
                    {i + 1}
                  </Badge>
                  <CardTitle className="font-bold text-base">{w.title}</CardTitle>
                  <CardDescription className="leading-relaxed">{w.body}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Slide>
  );
}

function AskSlide() {
  return (
    <Slide className="justify-center pb-10" logo={false} theme="dark">
      <Logo scale={0.6} tone="dark" />
      <Headline className="mt-10 max-w-4xl text-5xl">Grant first. Then angels. Then a seed round.</Headline>
      <Lead className="mt-4 max-w-3xl">
        Public money proves the engine in real Calgary shops. Private money scales what the proof shows.
      </Lead>
      <ul className="mt-9 grid max-w-4xl grid-cols-2 gap-x-10 gap-y-4 text-base">
        {nextSteps.map((step, i) => (
          <li className="flex items-start gap-3" key={step}>
            <Badge variant="outline">{i + 1}</Badge>
            {step}
          </li>
        ))}
      </ul>
      <p className="mt-10 flex items-center gap-3 text-lg">
        <GreenDot />
        Meherul Mizu, Founder, dealjo.com
      </p>
    </Slide>
  );
}

export const slides = [
  TitleSlide,
  WhyNowSlide,
  ProblemSlide,
  BlockersSlide,
  SolutionSlide,
  HowSlide,
  NaasSlide,
  MembershipSlide,
  DashboardSlide,
  AutomationsSlide,
  CustomerSlide,
  ProofSlide,
  MarketSlide,
  ModelSlide,
  CompetitionSlide,
  GoToMarketSlide,
  ScenariosSlide,
  ImpactSlide,
  FundingPlanSlide,
  GrantsSlide,
  GrantProjectSlide,
  AskSlide,
];
