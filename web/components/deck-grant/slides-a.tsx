"use client";

import {
  ActivityIcon,
  CheckIcon,
  ClockIcon,
  DatabaseIcon,
  DoorClosedIcon,
  HourglassIcon,
  ReceiptIcon,
  ScaleIcon,
  SparklesIcon,
  TrendingDownIcon,
} from "lucide-react";
import Image from "next/image";
import { Logo } from "@/components/logo";
import {
  competitors,
  how,
  innovation,
  market,
  problem,
  problemStory,
  product,
  solution,
  titleSlide,
  value,
  whyNow,
} from "@/lib/deck-grant-data";
import { cn } from "@/lib/utils";
import { CompetitorBoard } from "./a/competitor-board";
import { HowLoop } from "./a/how-loop";
import { MarketShare } from "./a/market-share";
import { ProblemTimelines } from "./a/problem-timelines";
import { ProductTabs } from "./a/product-tabs";
import { Lines } from "./a/shared";
import { ValueCalculator } from "./a/value-calculator";
import {
  Body,
  BrowserFrame,
  CardTitle,
  CountUp,
  Footnote,
  Frame,
  formatNumber,
  Header,
  Headline,
  Label,
  Lead,
  Panel,
  Stat,
  st,
  Text,
} from "./primitives";

export function Backdrop({
  src,
  alt,
  mode,
  imageClassName,
}: {
  src: string;
  alt: string;
  mode: "right" | "full";
  imageClassName?: string;
}) {
  return (
    <>
      <img
        alt={alt}
        className={cn(
          "absolute inset-y-0 right-0 h-full object-cover",
          mode === "right" ? "w-[78%]" : "w-full opacity-70",
          imageClassName,
        )}
        decoding="sync"
        loading="eager"
        src={src}
      />
      <div
        aria-hidden
        className={cn(
          "absolute inset-0",
          mode === "right"
            ? "bg-[linear-gradient(90deg,#121212_0%,#121212_22%,rgba(18,18,18,0.88)_44%,rgba(18,18,18,0.2)_76%,rgba(18,18,18,0.4)_100%)]"
            : "bg-[linear-gradient(90deg,#121212_0%,rgba(18,18,18,0.9)_40%,rgba(18,18,18,0.3)_100%)]",
        )}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(0deg,rgba(18,18,18,0.85),rgba(18,18,18,0))]"
      />
    </>
  );
}

export function TitleSlide() {
  return (
    <Frame
      backdrop={
        <Backdrop alt={titleSlide.photoAlt} imageClassName="translate-x-[5%]" mode="right" src={titleSlide.photo} />
      }
      logo={false}
      theme="dark"
    >
      <div className="flex min-h-0 flex-1 flex-col justify-between">
        <div className="dg-in" style={st(0)}>
          <Logo scale={0.62} tone="dark" />
        </div>
        <div className="max-w-[680px]">
          <Headline className="dg-in" size="xl" style={st(2)}>
            {titleSlide.title} <span className="text-green">{titleSlide.titleAccent}</span>
          </Headline>
          <Lead className="dg-in mt-5 max-w-[560px] text-white/75" style={st(4)}>
            {titleSlide.body[0]}
          </Lead>
        </div>
        <div>
          <div className="dg-in flex items-center gap-3.5" style={st(6)}>
            <Image
              alt="Meherul Mizu"
              className="size-14 shrink-0 rounded-full object-cover ring-2 ring-white/20"
              height={112}
              src="/images/deck-grant/founder-4.jpg"
              width={112}
            />
            <p className="flex flex-col leading-tight">
              <span className="font-bold text-lg text-white">Meherul Mizu</span>
              <span className="text-sm text-white/65">Founder</span>
            </p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

const problemIcons = [ClockIcon, DatabaseIcon, HourglassIcon];

export function ProblemSlide() {
  return (
    <Frame>
      <Header nowrap title={problemStory.title} />
      <Body className="justify-center gap-5">
        <div className="grid h-[320px] shrink-0 grid-cols-4 gap-4">
          {problemStory.scenes.map((scene, i) => (
            <figure
              className="dg-in relative isolate flex min-h-0 flex-col justify-between overflow-hidden rounded-2xl bg-[#121212] p-5 text-white"
              key={scene.title}
              style={st(2 + i * 2)}
            >
              <img
                alt={scene.alt}
                className="absolute inset-0 -z-10 size-full object-cover"
                decoding="sync"
                loading="eager"
                src={scene.src}
              />
              <div
                aria-hidden
                className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(18,18,18,0.25)_0%,rgba(18,18,18,0.1)_40%,rgba(18,18,18,0.88)_100%)]"
              />
              <span className="flex h-8 w-fit items-center gap-2 whitespace-nowrap rounded-full bg-white px-3.5 font-bold text-[#121212] text-[14px] leading-none">
                {i === 0 && <span aria-hidden className="size-2 rounded-full bg-green" />}
                {scene.chip}
              </span>
              <figcaption>
                <p className="whitespace-nowrap font-bold text-[22px] leading-7">{scene.title}</p>
                <p className="mt-1 whitespace-nowrap text-[15px] text-white/80 leading-6">{scene.line}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="dg-in grid h-[84px] shrink-0 grid-cols-3 divide-x rounded-2xl border" style={st(10)}>
          {problemStory.reasons.map((reason, i) => {
            const Icon = problemIcons[i];
            return (
              <div className="flex items-center gap-4 px-6" key={reason.title}>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-muted">
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="whitespace-nowrap font-bold text-[17px] leading-6">{reason.title}</p>
                  <p className="truncate text-[13px] text-muted-foreground leading-5">{reason.line}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Body>
    </Frame>
  );
}

function Meter({ value: width, accent, i }: { value: number; accent: boolean; i: number }) {
  return (
    <div className="h-3 overflow-hidden rounded-full bg-muted">
      <div
        className={cn("dg-grow-x h-full rounded-full", accent ? "bg-green" : "bg-foreground")}
        style={{ width: `${width}%`, ...st(i) }}
      />
    </div>
  );
}

function Compare({ value: rise, i }: { value: number; i: number }) {
  const rows = [
    { label: whyNow.compare.before, width: (100 / (100 + rise)) * 100, tone: "bg-foreground/25" },
    { label: whyNow.compare.after, width: 100, tone: "bg-foreground" },
  ];
  return (
    <div className="flex flex-col gap-2">
      {rows.map((row, k) => (
        <div className="grid grid-cols-[92px_1fr] items-center gap-3" key={row.label}>
          <span className="whitespace-nowrap text-[12px] text-muted-foreground leading-3">{row.label}</span>
          <div className="h-3">
            <div
              className={cn("dg-grow-x h-full rounded-full", row.tone)}
              style={{ width: `${row.width}%`, ...st(i + k * 3) }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

const pressureIcons = [DoorClosedIcon, TrendingDownIcon, ScaleIcon];

export function WhyNowSlide() {
  return (
    <Frame>
      <Header nowrap title={whyNow.title} />
      <Body className="gap-4">
        <div className="grid min-h-0 flex-1 grid-cols-[460px_1fr] grid-rows-1 gap-5">
          <figure
            className="dg-in relative isolate flex min-h-0 flex-col justify-end overflow-hidden rounded-2xl bg-[#121212] p-7 text-white"
            style={st(2)}
          >
            <img
              alt="People walking along Stephen Avenue in downtown Calgary"
              className="absolute inset-0 -z-10 size-full object-cover"
              decoding="sync"
              loading="eager"
              src="/images/canada/stephen-avenue-calgary.jpg"
            />
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(18,18,18,0.1)_0%,rgba(18,18,18,0.2)_45%,rgba(18,18,18,0.9)_100%)]"
            />
            <figcaption>
              <p className="font-bold text-[26px] leading-8">Almost every Canadian employer is a small business.</p>
              <p className="mt-2 whitespace-nowrap text-[16px] text-white/80 leading-6">
                And nearly half of private sector jobs.
              </p>
            </figcaption>
          </figure>
          <div className="flex min-h-0 flex-col gap-4">
            {whyNow.stats.map((stat, i) => {
              const Icon = pressureIcons[i];
              return (
                <Panel className="dg-in flex-1 flex-row items-center gap-6 py-0" key={stat.label} style={st(3 + i * 2)}>
                  <span
                    className={cn(
                      "flex size-14 shrink-0 items-center justify-center rounded-2xl",
                      i === 0 ? "bg-green text-[#121212]" : "bg-muted text-foreground",
                    )}
                  >
                    <Icon className="size-6" />
                  </span>
                  <p className="w-[150px] shrink-0 whitespace-nowrap font-extrabold font-heading text-[48px] leading-none tracking-[-0.03em]">
                    {formatNumber(stat.value, stat.decimals)}%
                  </p>
                  <p className="whitespace-nowrap text-[18px] leading-6">{stat.short}</p>
                </Panel>
              );
            })}
          </div>
        </div>
        <Footnote className="dg-in whitespace-nowrap" style={st(9)}>
          {whyNow.source}
        </Footnote>
      </Body>
    </Frame>
  );
}

export function SolutionSlide() {
  return (
    <Frame backdrop={<Backdrop alt={solution.photoAlt} mode="full" src={solution.photo} />} theme="dark">
      <div className="grid min-h-0 flex-1 grid-cols-[490px_1fr] grid-rows-1 items-center gap-10">
        <div>
          <Headline className="dg-in whitespace-nowrap" size="xl" style={st(1)}>
            DealJo,
            <br />
            <span className="text-green">AI Repeat</span>
            <br />
            <span className="text-green">Demand</span> Engine.
          </Headline>
          <Lead className="dg-in mt-5 text-white/75" style={st(3)}>
            {solution.body[0]}
          </Lead>
          <ul className="mt-7 flex flex-col gap-3">
            {solution.points.map((point, i) => (
              <li
                className="dg-in flex items-center gap-3 whitespace-nowrap font-bold text-[17px] leading-6"
                key={point}
                style={st(5 + i)}
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-white/12 text-white">
                  <CheckIcon className="size-3.5" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>
        <BrowserFrame alt={solution.screenshotAlt} className="dg-in" src={solution.screenshot} style={st(4)} />
      </div>
    </Frame>
  );
}

export function HowSlide() {
  return (
    <Frame>
      <Header nowrap title={how.title} />
      <Body className="gap-5">
        <HowLoop />
      </Body>
    </Frame>
  );
}

const innovationCards = [
  { title: "Timing to each rhythm", prove: "Accuracy from 8 to 12 weeks of data" },
  { title: "AI messages in your voice", prove: "Owners approve messages unedited" },
  { title: "Revenue against a holdout", prove: "Enough customers for a clear result" },
];

function RhythmVisual() {
  return (
    <div className="flex h-full flex-col justify-between">
      <p className="flex items-center justify-between whitespace-nowrap text-[13px] leading-5">
        <span className="font-bold">Sam Okafor</span>
        <span className="text-muted-foreground">Usually every 9 days</span>
      </p>
      <div className="relative flex items-center justify-between">
        <span aria-hidden className="absolute inset-x-2 top-1/2 h-px bg-foreground/20" />
        {[0, 1, 2, 3, 4].map((dot) => (
          <span className="relative size-4 rounded-full bg-foreground" key={dot} />
        ))}
        <span className="relative size-6 rounded-full border-2 border-green border-dashed bg-card" />
      </div>
      <p className="flex items-center justify-between whitespace-nowrap text-[13px] leading-5">
        <span className="text-muted-foreground">Five visits on rhythm</span>
        <span className="rounded-full bg-foreground px-2.5 py-0.5 font-bold text-[12px] text-background">
          Day 23, drifting
        </span>
      </p>
    </div>
  );
}

function VoiceVisual() {
  return (
    <div className="flex h-full flex-col justify-between">
      <p className="whitespace-nowrap text-[13px] text-muted-foreground leading-5">Text from Juniper Coffee</p>
      <p className="rounded-2xl rounded-bl-md bg-foreground px-4 py-3 text-[14px] text-background leading-5">
        Hi Sam, your flat white misses you. The next one is on us this week.
      </p>
      <p className="flex items-center gap-2 whitespace-nowrap text-[13px] leading-5">
        <span className="flex size-5 items-center justify-center rounded-full bg-green text-[#121212]">
          <CheckIcon className="size-3" strokeWidth={3} />
        </span>
        Approved by Maya, the owner
      </p>
    </div>
  );
}

function HoldoutVisual() {
  return (
    <div className="flex h-full flex-col justify-between">
      <p className="flex items-baseline gap-2 whitespace-nowrap leading-none">
        <span className="font-extrabold font-heading text-[30px] tracking-[-0.03em]">$3,120</span>
        <span className="text-[13px] text-muted-foreground">brought back</span>
      </p>
      <div className="flex flex-col gap-3">
        {[
          { label: "Nudged", base: 58, extra: 30 },
          { label: "Holdout", base: 58, extra: 0 },
        ].map((row) => (
          <div className="flex items-center gap-3" key={row.label}>
            <span className="w-16 shrink-0 whitespace-nowrap text-[13px] text-muted-foreground leading-5">
              {row.label}
            </span>
            <span className="flex h-3 flex-1 overflow-hidden rounded-full bg-foreground/10">
              <span className="h-full bg-foreground" style={{ width: `${row.base}%` }} />
              {row.extra > 0 && <span className="h-full bg-green" style={{ width: `${row.extra}%` }} />}
            </span>
          </div>
        ))}
      </div>
      <p className="whitespace-nowrap text-[13px] text-muted-foreground leading-5">Only the difference counts</p>
    </div>
  );
}

const innovationVisuals = [RhythmVisual, VoiceVisual, HoldoutVisual];

export function InnovationSlide() {
  return (
    <Frame>
      <Header nowrap title={innovation.title} />
      <Body className="justify-center">
        <div className="grid h-[400px] grid-cols-3 gap-5">
          {innovationCards.map((card, i) => {
            const Visual = innovationVisuals[i];
            return (
              <Panel className="dg-in h-full gap-0 p-6" key={card.title} style={st(2 + i * 2)}>
                <div className="h-[176px] shrink-0 rounded-2xl bg-muted p-5">
                  <Visual />
                </div>
                <p className="mt-6 whitespace-nowrap font-bold text-[22px] leading-7">{card.title}</p>
                <div className="mt-auto border-t pt-4">
                  <p className="whitespace-nowrap text-[13px] text-muted-foreground leading-5">What the pilot will prove</p>
                  <p className="mt-1 whitespace-nowrap text-[16px] leading-6">{card.prove}</p>
                </div>
              </Panel>
            );
          })}
        </div>
      </Body>
    </Frame>
  );
}

export function ProductSlide() {
  return (
    <Frame>
      <Header
        nowrap
        title={
          <>
            One dashboard.
            <br />
            No new app to download for customers.
          </>
        }
      />
      <Body>
        <ProductTabs />
      </Body>
    </Frame>
  );
}

const proofSteps = [
  { title: "A holdout group gets no messages." },
  { title: "Every return is matched to a sale." },
  { title: "Only the difference counts." },
];

export function ValueSlide() {
  return (
    <Frame>
      <Header nowrap title={value.title} />
      <Body className="gap-3">
        <div className="grid min-h-0 flex-1 grid-cols-[400px_1fr] grid-rows-1 gap-5">
          <div className="flex min-h-0 flex-col gap-4">
            {proofSteps.map((step, i) => (
              <Panel className="dg-in flex-1 justify-center gap-0 px-5 py-4" key={step.title} style={st(2 + i)}>
                <p className="whitespace-nowrap font-bold text-[17px] leading-6">{step.title}</p>
                <div className="mt-3 flex h-[60px] items-center rounded-xl bg-muted px-4">
                  {i === 0 && (
                    <span className="flex w-full items-center justify-between gap-3">
                      <span className="flex items-center gap-1.5">
                        {Array.from({ length: 12 }, (_, dot) => (
                          <span
                            className={cn(
                              "size-2.5 rounded-full",
                              dot < 10 ? "bg-foreground" : "border border-foreground/50 border-dashed",
                            )}
                            key={dot}
                          />
                        ))}
                      </span>
                      <span className="whitespace-nowrap text-[12px] text-muted-foreground leading-4">
                        10 nudged, 2 held out
                      </span>
                    </span>
                  )}
                  {i === 1 && (
                    <span className="flex w-full items-center gap-3">
                      <span className="whitespace-nowrap rounded-full bg-card px-3 py-1 font-bold text-[12px] leading-4">
                        Sam returns
                      </span>
                      <span className="h-px flex-1 bg-foreground/25" />
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-green text-[#121212]">
                        <CheckIcon className="size-3" strokeWidth={3} />
                      </span>
                      <span className="h-px flex-1 bg-foreground/25" />
                      <span className="whitespace-nowrap rounded-full bg-card px-3 py-1 font-bold text-[12px] leading-4">
                        $9.75 at the till
                      </span>
                    </span>
                  )}
                  {i === 2 && (
                    <span className="flex w-full items-center gap-4">
                      <span className="flex min-w-0 flex-1 flex-col gap-2">
                        {[
                          { label: "Nudged", extra: true },
                          { label: "Holdout", extra: false },
                        ].map((row) => (
                          <span className="flex items-center gap-2.5" key={row.label}>
                            <span className="w-[52px] shrink-0 whitespace-nowrap text-[12px] text-muted-foreground leading-4">
                              {row.label}
                            </span>
                            <span className="flex h-2.5 flex-1 overflow-hidden rounded-full bg-foreground/10">
                              <span className="h-full w-[56%] bg-foreground" />
                              {row.extra && <span className="h-full w-[34%] bg-green" />}
                            </span>
                          </span>
                        ))}
                      </span>
                      <span className="flex shrink-0 flex-col items-end leading-none">
                        <span className="whitespace-nowrap rounded-full bg-green px-2.5 py-1 font-bold text-[#121212] text-[13px] leading-4">
                          +$3,120
                        </span>
                        <span className="mt-1 whitespace-nowrap text-[11px] text-muted-foreground leading-4">the difference</span>
                      </span>
                    </span>
                  )}
                </div>
              </Panel>
            ))}
          </div>
          <ValueCalculator />
        </div>
        <Footnote className="dg-in whitespace-nowrap" style={st(6)}>
          {value.footnote}
        </Footnote>
      </Body>
    </Frame>
  );
}

export function MarketSlide() {
  const max = market.categories[0].count;
  return (
    <Frame>
      <Header nowrap title={market.title} />
      <Body className="gap-3">
        <div className="flex min-h-0 flex-1 flex-col gap-5">
          <div className="grid min-h-0 flex-1 grid-cols-[290px_1fr_290px] grid-rows-1 gap-5">
            <div className="flex min-h-0 flex-col gap-5">
              {market.stats.slice(0, 2).map((stat, i) => (
                <Panel className="dg-in flex-1 justify-center px-6 py-4" key={stat.label} style={st(2 + i)}>
                  <Stat accent={stat.key} prefix={stat.prefix || undefined} size="md">
                    <CountUp prefix={stat.money ? "$" : ""} suffix={stat.suffix} value={stat.value} />
                  </Stat>
                  <Text className="mt-3 whitespace-nowrap">{stat.label}</Text>
                </Panel>
              ))}
            </div>
            <Panel className="dg-in h-full" style={st(3)}>
              <Label>{market.chartLabel}</Label>
              <div className="mt-4 flex min-h-0 flex-1 flex-col justify-between">
                {market.categories.map((category, i) => (
                  <div className="grid grid-cols-[158px_1fr_50px] items-center gap-3" key={category.name}>
                    <p className="whitespace-nowrap font-bold text-[14px] leading-6">{category.name}</p>
                    <div className="h-5">
                      <div
                        className="dg-grow-x h-full rounded-md bg-foreground"
                        style={{ width: `${(category.count / max) * 100}%`, ...st(6 + i) }}
                      />
                    </div>
                    <p className="text-right text-[14px] text-muted-foreground tabular-nums leading-6">
                      {formatNumber(category.count)}
                    </p>
                  </div>
                ))}
              </div>
            </Panel>
            <figure
              className="dg-in relative isolate flex min-h-0 flex-col justify-end overflow-hidden rounded-2xl bg-[#121212] p-5 text-white"
              style={st(4)}
            >
              <img
                alt="Two smiling shop owners standing behind the counter of their cafe"
                className="absolute inset-0 -z-10 size-full object-cover object-top"
                decoding="sync"
                loading="eager"
                src="/images/deck-grant/market-owners.jpg"
              />
              <div
                aria-hidden
                className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(18,18,18,0)_45%,rgba(18,18,18,0.88)_100%)]"
              />
              <figcaption>
                <p className="whitespace-nowrap font-bold text-[17px] leading-6">Every number is an owner.</p>
                <p className="whitespace-nowrap text-[14px] text-white/80 leading-5">Independent and local.</p>
              </figcaption>
            </figure>
          </div>
          <MarketShare />
        </div>
        <Footnote className="dg-in whitespace-nowrap" style={st(14)}>
          {market.source}
        </Footnote>
      </Body>
    </Frame>
  );
}

export function CompetitorSlide() {
  return (
    <Frame>
      <Header nowrap title={competitors.title} />
      <Body className="justify-between">
        <CompetitorBoard />
        <Footnote className="dg-in whitespace-nowrap" style={st(12)}>
          {competitors.source}
        </Footnote>
      </Body>
    </Frame>
  );
}
