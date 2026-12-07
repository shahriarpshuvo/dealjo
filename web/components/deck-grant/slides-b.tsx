"use client";

import {
  ActivityIcon,
  CheckIcon,
  DoorClosedIcon,
  LandmarkIcon,
  LayersIcon,
  PlugIcon,
  ReceiptIcon,
  ScaleIcon,
  ShieldAlertIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StoreIcon,
  TrendingUpIcon,
  UserRoundIcon,
  UsersIcon,
  WrenchIcon,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { Separator } from "@/components/ui/separator";
import {
  benefit,
  breakEven,
  budget,
  canvas,
  closing,
  funding,
  gtm,
  plan,
  pricing,
  swot,
  team,
  unit,
} from "@/lib/deck-grant-data-b";
import { cn } from "@/lib/utils";
import { BreakEvenBoard } from "./b/break-even";
import { BudgetBoard } from "./b/budget";
import { CanvasGrid } from "./b/canvas";
import { GtmBoard } from "./b/gtm";
import { PlanBoard } from "./b/plan";
import { PricingBoard } from "./b/pricing";
import { Backdrop, money } from "./b/shared";
import { Body, CountUp, Footnote, Frame, Header, Headline, Label, Lead, Panel, Stat, st, Text } from "./primitives";

const swotBoxes = [
  {
    id: "strengths",
    title: "Strengths",
    icon: ShieldCheckIcon,
    key: true,
    rows: [
      { icon: ActivityIcon, text: "Times each customer's own rhythm" },
      { icon: ReceiptIcon, text: "Proves revenue at the till" },
      { icon: PlugIcon, text: "Works with the till a shop has" },
    ],
  },
  {
    id: "weaknesses",
    title: "Weaknesses, and our plan",
    icon: WrenchIcon,
    key: false,
    rows: [
      { icon: StoreIcon, text: "No paying shops yet", answer: "10 pilot shops" },
      { icon: PlugIcon, text: "Needs till connections", answer: "QR backup" },
      { icon: UsersIcon, text: "A small team", answer: "Lean build" },
    ],
  },
  {
    id: "opportunities",
    title: "Opportunities",
    icon: TrendingUpIcon,
    key: false,
    rows: [
      { icon: StoreIcon, text: "48,600 Canadian shops" },
      { icon: SparklesIcon, text: "AI now affordable for small shops" },
      { icon: LandmarkIcon, text: "Public funding for small business" },
    ],
  },
  {
    id: "threats",
    title: "Threats, and our answer",
    icon: ShieldAlertIcon,
    key: false,
    rows: [
      { icon: LayersIcon, text: "Tills add own tools", answer: "Works on any till" },
      { icon: ScaleIcon, text: "Anti-spam rules", answer: "Consent built in" },
      { icon: DoorClosedIcon, text: "Shops may close", answer: "Free to start" },
    ],
  },
];

export function SwotSlide() {
  return (
    <Frame>
      <Header nowrap title="Our strengths, and an answer for every risk." />
      <Body className="gap-3">
        <div className="grid min-h-0 flex-1 grid-cols-[1fr_250px] grid-rows-1 gap-4">
        <div className="grid min-h-0 grid-cols-2 grid-rows-2 gap-4">
        {swotBoxes.map((box, i) => (
          <Panel className="dg-in h-full justify-between gap-0 px-5 py-5" key={box.id} style={st(2 + i * 2)}>
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-xl",
                  box.key ? "bg-green text-ink" : "bg-foreground text-background",
                )}
              >
                <box.icon className="size-5" />
              </span>
              <p className="whitespace-nowrap font-bold text-[19px] leading-7">{box.title}</p>
            </div>
            <ul className="flex flex-col gap-2">
              {box.rows.map((row) => (
                <li
                  className="flex h-[38px] items-center gap-3 whitespace-nowrap rounded-xl bg-muted pr-2 pl-2.5 text-[15px] leading-5"
                  key={row.text}
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-card text-foreground">
                    <row.icon className="size-3.5" />
                  </span>
                  <span className="min-w-0 flex-1 truncate">{row.text}</span>
                  {"answer" in row && row.answer && (
                    <span className="flex h-[26px] shrink-0 items-center gap-1.5 rounded-full bg-card px-2.5 font-bold text-[13px] leading-none">
                      <span className="flex size-3.5 items-center justify-center rounded-full bg-green text-ink">
                        <CheckIcon className="size-2.5" strokeWidth={3.5} />
                      </span>
                      {row.answer}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </Panel>
        ))}
        </div>
        <figure className="dg-in relative min-h-0 overflow-hidden rounded-2xl bg-muted" style={st(9)}>
          <img
            alt="A cafe owner serving at her counter"
            className="absolute inset-0 size-full object-cover"
            decoding="sync"
            loading="eager"
            src="/images/deck-grant/owner-portrait2.jpg"
          />
        </figure>
        </div>
        <Footnote className="dg-in whitespace-nowrap" style={st(10)}>
          SWOT analysis of the DealJo business model.
        </Footnote>
      </Body>
    </Frame>
  );
}

export function CanvasSlide() {
  return (
    <Frame>
      <Header nowrap title={canvas.title} />
      <Body className="gap-3">
        <CanvasGrid />
        <Footnote className="dg-in whitespace-nowrap" style={st(12)}>
          Business Model Canvas, from Business Model Generation by Osterwalder and Pigneur.
        </Footnote>
      </Body>
    </Frame>
  );
}

export function PricingSlide() {
  return (
    <Frame>
      <Header nowrap title={pricing.title} />
      <Body>
        <PricingBoard />
      </Body>
    </Frame>
  );
}

export function UnitSlide() {
  const costTotal = unit.costs.reduce((sum, cost) => sum + cost.amount, 0);
  return (
    <Frame>
      <Header nowrap title={unit.title} />
      <Body className="grid grid-cols-[250px_1fr] grid-rows-1 gap-4">
        <figure className="dg-in relative min-h-0 overflow-hidden rounded-2xl bg-muted" style={st(1)}>
          <img
            alt="A florist smiling in her shop, holding a vase of flowers"
            className="absolute inset-0 size-full object-cover"
            decoding="sync"
            loading="eager"
            src="/images/deck-grant/florist-centre.jpg"
          />
        </figure>
        <div className="flex min-h-0 flex-col gap-4">
        <Panel className="dg-in flex-1 justify-between" style={st(2)}>
          <div className="flex h-5 items-center justify-between">
            <Label>{unit.cardLabel}</Label>
            <p className="whitespace-nowrap font-bold text-[15px] leading-5">{unit.revenue}</p>
          </div>
          <div className="flex items-end gap-[3px]">
            <div style={{ flexGrow: costTotal, flexBasis: 0 }}>
              <p className="whitespace-nowrap font-bold text-[14px] leading-5">{unit.costLabel}</p>
              <span aria-hidden className="mt-1.5 block h-1.5 border-foreground/40 border-x border-t" />
              <div className="mt-1.5 flex h-[128px] gap-[3px]">
                {unit.costs.map((cost, i) => (
                  <span
                    aria-hidden
                    className={cn(
                      "dg-grow-x h-full",
                      cost.tone,
                      i === 0 && "rounded-l-xl rounded-r-[3px]",
                      i > 0 && "rounded-[3px]",
                    )}
                    key={cost.label}
                    style={{ flexGrow: cost.amount, flexBasis: 0, ...st(4 + i * 2) }}
                  />
                ))}
              </div>
            </div>
            <div
              className="relative flex h-[128px] items-baseline gap-3 overflow-hidden rounded-r-xl rounded-l-[3px] px-7 pt-[38px] text-ink"
              style={{ flexGrow: unit.profit.amount, flexBasis: 0 }}
            >
              <span aria-hidden className="dg-grow-x absolute inset-0 bg-green" style={st(12)} />
              <span className="relative font-extrabold text-[52px] tabular-nums leading-none tracking-[-0.03em]">
                ${unit.profit.amount}
              </span>
              <span className="relative whitespace-nowrap font-bold text-[17px] leading-none">{unit.profit.label}</span>
            </div>
          </div>
          <ul className="flex h-6 items-center gap-6">
            {unit.costs.map((cost) => (
              <li className="flex items-center gap-2.5 whitespace-nowrap text-[14px] leading-6" key={cost.label}>
                <span aria-hidden className={cn("size-3 shrink-0 rounded-[3px]", cost.tone)} />
                <span className="font-bold tabular-nums">${cost.amount}</span>
                <span className="text-muted-foreground">{cost.label}</span>
              </li>
            ))}
          </ul>
        </Panel>
        <div className="grid h-[150px] shrink-0 grid-cols-3 gap-4">
          {unit.figures.map((figure, i) => (
            <Panel className="dg-in h-full justify-center px-5 py-0" key={figure.label} style={st(4 + i)}>
              <Stat prefix={figure.prefix || undefined} size="sm">
                <CountUp prefix={figure.money ? "$" : ""} suffix={figure.suffix} value={figure.value} />
              </Stat>
              <Text className="mt-2 whitespace-nowrap">{figure.label}</Text>
            </Panel>
          ))}
        </div>
        </div>
      </Body>
    </Frame>
  );
}

export function BreakEvenSlide() {
  return (
    <Frame>
      <Header nowrap title={breakEven.title} />
      <Body>
        <BreakEvenBoard />
      </Body>
    </Frame>
  );
}

export function GtmSlide() {
  return (
    <Frame>
      <Header nowrap title={gtm.title} />
      <Body>
        <GtmBoard />
      </Body>
    </Frame>
  );
}

export function PlanSlide() {
  return (
    <Frame>
      <Header nowrap title={plan.title} />
      <Body>
        <PlanBoard />
      </Body>
    </Frame>
  );
}

export function BudgetSlide() {
  return (
    <Frame>
      <Header nowrap title={budget.title} />
      <Body>
        <BudgetBoard />
      </Body>
    </Frame>
  );
}

export function FundingSlide() {
  return (
    <Frame>
      <Header nowrap title={funding.title} />
      <Body className="grid grid-cols-[1fr_250px] grid-rows-1 gap-4">
        <Panel className="dg-in h-full justify-between" style={st(2)}>
          <div className="flex items-end gap-4">
            <Stat>
              <CountUp prefix="$" value={funding.total.value} />
            </Stat>
            <Text className="whitespace-nowrap pb-2 text-[17px]">{funding.total.label}</Text>
          </div>
          <div>
            <Label>{funding.sourcesLabel}</Label>
            <div className="mt-3 flex h-[112px] gap-1">
              {funding.sources.map((source, i) => (
                <div
                  className={cn(
                    "relative flex items-center justify-between overflow-hidden rounded-xl px-6",
                    source.key ? "text-ink" : "text-white",
                  )}
                  key={source.label}
                  style={{ flexGrow: source.key ? 3 : 2, flexBasis: 0 }}
                >
                  <span
                    aria-hidden
                    className={cn("dg-grow-x absolute inset-0", source.key ? "bg-green" : "bg-ink")}
                    style={st(5 + i * 6)}
                  />
                  <div className="relative">
                    <p className="font-extrabold text-[30px] tabular-nums leading-none tracking-[-0.02em]">
                      {money(source.amount)}
                    </p>
                    <p className="mt-2 whitespace-nowrap font-bold text-[14px] leading-5">{source.label}</p>
                  </div>
                  <p className="relative font-bold text-[22px] tabular-nums leading-none opacity-60">{source.share}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <Label>{funding.usesLabel}</Label>
            <div className="mt-3 flex h-14 gap-1">
              {funding.uses.map((item) => (
                <div
                  className="flex items-center justify-between gap-3 whitespace-nowrap rounded-lg border bg-muted px-3 text-[14px] leading-5"
                  key={item.name}
                  style={{ flexGrow: 1, flexBasis: 0 }}
                >
                  <span className="font-bold">{item.name}</span>
                  <span className="text-muted-foreground tabular-nums">{money(item.amount)}</span>
                </div>
              ))}
            </div>
          </div>
          <ul className="flex gap-8 border-t pt-5">
            {funding.facts.map((fact) => (
              <li className="flex h-6 items-center gap-2.5 whitespace-nowrap font-bold text-[14px] leading-6" key={fact}>
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
                  <CheckIcon aria-hidden className="size-3" strokeWidth={3.5} />
                </span>
                {fact}
              </li>
            ))}
          </ul>
        </Panel>
        <figure className="dg-in relative min-h-0 overflow-hidden rounded-2xl bg-muted" style={st(3)}>
          <img
            alt="A baker shaping loaves in his bakery"
            className="absolute inset-0 size-full object-cover"
            decoding="sync"
            loading="eager"
            src="/images/deck-grant/baker-shop.jpg"
          />
        </figure>
      </Body>
    </Frame>
  );
}

function BenefitBar({
  label,
  value,
  width,
  accent,
  i,
}: {
  label: string;
  value: number;
  width: number;
  accent: boolean;
  i: number;
}) {
  return (
    <div>
      <div className="flex items-end justify-between">
        <p className="font-bold text-[15px] leading-5">{label}</p>
        <Stat size="sm">
          <CountUp prefix="$" value={value} />
        </Stat>
      </div>
      <div className="mt-2.5 h-7 overflow-hidden rounded-lg bg-muted">
        <div
          className={cn("dg-grow-x h-full rounded-lg", accent ? "bg-green" : "bg-foreground")}
          style={{ width: `${width}%`, ...st(i) }}
        />
      </div>
    </div>
  );
}

export function BenefitSlide() {
  return (
    <Frame>
      <Header nowrap title={benefit.title} />
      <Body className="gap-3">
        <div className="grid min-h-0 flex-1 grid-cols-[1fr_400px] grid-rows-1 gap-5">
          <Panel className="dg-in h-full justify-between" style={st(2)}>
            <Label>{benefit.cardLabel}</Label>
            <div className="flex flex-col gap-5">
              <BenefitBar
                accent={false}
                i={5}
                label={benefit.cost.label}
                value={benefit.cost.value}
                width={(benefit.cost.value / benefit.back.value) * 100}
              />
              <BenefitBar accent i={8} label={benefit.back.label} value={benefit.back.value} width={100} />
            </div>
            <div>
              <Separator />
              <div className="grid grid-cols-2 gap-6 pt-5">
                <div>
                  <Stat size="md">
                    <CountUp prefix="$" value={benefit.yearly.value} />
                  </Stat>
                  <Text className="mt-2">{benefit.yearly.label}</Text>
                </div>
                <div>
                  <Stat size="md">
                    <CountUp suffix="x" value={benefit.multiple.value} />
                  </Stat>
                  <Text className="mt-2">{benefit.multiple.label}</Text>
                </div>
              </div>
            </div>
          </Panel>
          <div className="flex min-h-0 flex-col gap-5">
            <figure
              className="dg-in relative isolate flex min-h-0 flex-1 flex-col justify-end overflow-hidden rounded-2xl bg-[#121212] p-7 text-white"
              style={st(4)}
            >
              <img
                alt="People walking along a main street in downtown Calgary"
                className="absolute inset-0 -z-10 size-full object-cover"
                decoding="sync"
                loading="eager"
                src="/images/canada/stephen-avenue-calgary.jpg"
              />
              <span
                aria-hidden
                className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(18,18,18,0.25)_0%,rgba(18,18,18,0.6)_45%,rgba(18,18,18,0.94)_100%)]"
              />
              <Stat className="text-white">
                <CountUp prefix="$" suffix="M" value={benefit.national.value} />
              </Stat>
              <p className="mt-3 text-[16px] text-white/85 leading-6">{benefit.national.label}</p>
            </figure>
            <figure
              className="dg-in relative isolate flex h-[168px] shrink-0 flex-col justify-end overflow-hidden rounded-2xl bg-[#121212] p-7 text-white"
              style={st(6)}
            >
              <img
                alt="A barista serving at a wooden cafe counter"
                className="absolute inset-0 -z-10 size-full object-cover object-[center_30%]"
                decoding="sync"
                loading="eager"
                src="/photos/cafe2.jpg"
              />
              <span
                aria-hidden
                className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(18,18,18,0.45)_0%,rgba(18,18,18,0.75)_50%,rgba(18,18,18,0.95)_100%)]"
              />
              <Stat className="text-white" size="sm">
                {benefit.jobs.value}
              </Stat>
              <p className="mt-2 text-[14px] text-white/85 leading-5">{benefit.jobs.label}</p>
            </figure>
          </div>
        </div>
        <Footnote className="dg-in" style={st(12)}>
          {benefit.footnote}
        </Footnote>
      </Body>
    </Frame>
  );
}

export function TeamSlide() {
  return (
    <Frame>
      <Header nowrap title={team.title} />
      <Body className="grid grid-cols-[380px_1fr] grid-rows-1 gap-5">
        <Panel className="dg-in h-full items-center justify-center" style={st(2)}>
          <img
            alt={team.founder.name}
            className="size-[200px] shrink-0 rounded-full border border-foreground/15 object-cover"
            decoding="sync"
            height={200}
            loading="eager"
            src={team.founder.photo}
            width={200}
          />
          <p className="mt-7 whitespace-nowrap font-bold text-[30px] leading-9">{team.founder.name}</p>
          <span className="mt-3 flex h-8 items-center whitespace-nowrap rounded-full bg-green px-4 font-bold text-[14px] text-ink leading-none">
            {team.founder.role}
          </span>
        </Panel>
        <div className="flex min-h-0 flex-col gap-4">
          {team.roles.map((member, i) => (
            <Panel className="dg-in flex-1 flex-row items-center gap-6 py-0" key={member.role} style={st(3 + i * 2)}>
              {member.photo ? (
                <img
                  alt={member.name}
                  className="size-[96px] shrink-0 rounded-full border border-foreground/15 object-cover"
                  decoding="sync"
                  height={88}
                  loading="eager"
                  src={member.photo}
                  width={88}
                />
              ) : (
                <span
                  aria-hidden
                  className="flex size-[88px] shrink-0 items-center justify-center rounded-full border bg-muted text-foreground/30"
                >
                  <UserRoundIcon className="size-10" strokeWidth={1.5} />
                </span>
              )}
              <div className="min-w-0">
                <p className="flex items-center gap-3 whitespace-nowrap">
                  <span className="font-bold text-[22px] leading-7">{member.name || member.role}</span>
                  {member.name && (
                    <span className="flex h-7 items-center rounded-full bg-muted px-3 font-bold text-[13px] leading-none">
                      {member.role}
                    </span>
                  )}
                </p>
                <Text className="mt-1.5 whitespace-nowrap text-[17px]">{member.body}</Text>
              </div>
            </Panel>
          ))}
        </div>
      </Body>
    </Frame>
  );
}

export function ClosingSlide() {
  return (
    <Frame backdrop={<Backdrop alt={closing.photoAlt} src={closing.photo} />} logo={false} theme="dark">
      <div className="flex min-h-0 max-w-[640px] flex-1 flex-col justify-between">
        <div className="dg-in" style={st(0)}>
          <Logo scale={0.62} tone="dark" />
        </div>
        <div>
          <Headline className="dg-in whitespace-nowrap" size="xl" style={st(2)}>
            {closing.title}
          </Headline>
          <Lead className="dg-in mt-5 whitespace-nowrap text-white/75" style={st(4)}>
            {closing.line}
          </Lead>
        </div>
        <div className="dg-in" style={st(6)}>
          <Separator className="bg-white/15" />
          <div className="flex items-center gap-3.5 pt-5">
            <img
              alt={closing.name}
              className="size-14 shrink-0 rounded-full object-cover ring-2 ring-white/20"
              decoding="sync"
              height={56}
              loading="eager"
              src={closing.founderPhoto}
              width={56}
            />
            <p className="flex flex-col whitespace-nowrap leading-tight">
              <span className="font-bold text-[18px] text-white">{closing.name}</span>
              <span className="text-[14px] text-white/65">{closing.role}</span>
            </p>
            <p className="ml-auto whitespace-nowrap font-bold text-[19px] text-green leading-7">{closing.site}</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}
