"use client";

import {
  ActivityIcon,
  ChartNoAxesColumnIcon,
  CheckIcon,
  MessageSquareTextIcon,
  PenLineIcon,
  ReceiptIcon,
  RotateCcwIcon,
  ScanLineIcon,
  StampIcon,
  UserRoundIcon,
} from "lucide-react";
import { st } from "../primitives";
import { at, Stroke, travel } from "./motion";

const shop = [
  { title: "The till", line: "Every sale", Icon: ReceiptIcon },
  { title: "The owner", line: "Sets limits, approves, sees results", Icon: UserRoundIcon },
];

const engine = [
  { title: "Reads every sale", Icon: ScanLineIcon },
  { title: "Learns each rhythm", Icon: ActivityIcon },
  { title: "Picks and writes the nudge", Icon: PenLineIcon },
  { title: "Measures the return", Icon: ChartNoAxesColumnIcon },
];

const customer = [
  { title: "Gets a message", line: "SMS, email or Wallet pass", Icon: MessageSquareTextIcon },
  { title: "Comes back", line: "Buys again at the till", Icon: RotateCcwIcon },
  { title: "Joins the membership", line: "Stamps, perks and offers", Icon: StampIcon },
];

const facts = [
  "No app for customers to install",
  "Works with the till a shop already has",
  "Every result checked against a holdout group",
];

const labels = [
  { text: "Sales", x: 343, y: 128 },
  { text: "Rules", x: 343, y: 297 },
  { text: "Results", x: 343, y: 358 },
  { text: "A message", x: 777, y: 98 },
];

const loop =
  "M248 100 V152.5 H560 V122 H972 V244 H1121 Q1129 244 1129 236 V20 Q1129 12 1121 12 H256 Q248 12 248 20 V100 Z";

const columnTitle = "h-7 whitespace-nowrap font-bold text-[20px] leading-7";
const cardTitle = "whitespace-nowrap font-bold text-[17px] leading-6";
const cardLine = "whitespace-nowrap text-[13px] text-muted-foreground leading-5";
const iconBox = "flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted";

export function SystemDiagram() {
  return (
    <div className="relative h-[416px] shrink-0">
      <svg
        aria-hidden
        className="absolute inset-0 size-full text-foreground"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 1136 416"
      >
        <g opacity="0.4">
          <Stroke d="M302 152.5 H384" delay={700} />
          <Stroke d="M377 147.5 L384 152.5 L377 157.5" delay={1000} />
          <Stroke d="M302 321 H384" delay={760} />
          <Stroke d="M377 316 L384 321 L377 326" delay={1060} />
          <Stroke d="M384 350 H302" delay={820} />
          <Stroke d="M309 345 L302 350 L309 355" delay={1120} />
          <Stroke d="M736 122 H818" delay={880} />
          <Stroke d="M811 117 L818 122 L811 127" delay={1180} />
          <Stroke d="M1120 244 H1121 Q1129 244 1129 236 V20 Q1129 12 1121 12 H256 Q248 12 248 20 V66" delay={940} />
          <Stroke d="M243 59 L248 66 L253 59" delay={1400} />
        </g>
        <circle className="dgc-dot fill-green" r="6" stroke="#121212" style={travel(loop, 26.9, 10)} />
      </svg>

      <div className="absolute top-8 left-0 w-[296px]">
        <p className={`dg-in ${columnTitle}`} style={st(2)}>
          The shop
        </p>
        <div className="mt-3 flex flex-col gap-[22px]">
          {shop.map((item, i) => (
            <div
              className="dg-in flex h-[161px] flex-col justify-between rounded-2xl border bg-card p-5"
              key={item.title}
              style={st(3 + i)}
            >
              <span className={iconBox}>
                <item.Icon className="size-5" />
              </span>
              <div>
                <p className={cardTitle}>{item.title}</p>
                <p className={cardLine}>{item.line}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute top-8 left-[390px] w-[340px]">
        <p className={`dg-in ${columnTitle}`} style={st(5)}>
          DealJo
        </p>
        <div
          className="dg-in mt-3 flex h-[344px] flex-col divide-y divide-white/12 rounded-2xl bg-[#121212] px-4 text-white"
          style={st(6)}
        >
          {engine.map((step) => (
            <div className="flex min-h-0 flex-1 items-center gap-3" key={step.title}>
              <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-green text-[#121212]">
                <step.Icon className="size-[18px]" />
              </span>
              <p className={cardTitle}>{step.title}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute top-8 left-[824px] w-[296px]">
        <p className={`dg-in ${columnTitle}`} style={st(8)}>
          The customer
        </p>
        <div className="mt-3 flex flex-col gap-[22px]">
          {customer.map((item, i) => (
            <div
              className="dg-in flex h-[100px] items-center gap-3 rounded-2xl border bg-card px-3.5"
              key={item.title}
              style={st(9 + i)}
            >
              <span className={iconBox}>
                <item.Icon className="size-5" />
              </span>
              <div className="min-w-0">
                <p className={cardTitle}>{item.title}</p>
                <p className={cardLine}>{item.line}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {labels.map((label) => (
        <p
          className="dgc-pop absolute h-4 -translate-x-1/2 whitespace-nowrap font-bold text-[12px] text-muted-foreground leading-4"
          key={label.text}
          style={at(1000, { left: label.x, top: label.y })}
        >
          {label.text}
        </p>
      ))}
      <p
        className="dgc-pop absolute top-1 left-[560px] h-4 -translate-x-1/2 whitespace-nowrap bg-background px-3 font-bold text-[12px] text-muted-foreground leading-4"
        style={at(1200)}
      >
        Back to the till
      </p>
    </div>
  );
}

export function SystemFacts() {
  return (
    <ul className="dg-in flex h-14 shrink-0 items-center justify-between rounded-2xl bg-muted px-6" style={st(13)}>
      {facts.map((fact) => (
        <li className="flex items-center gap-2.5 whitespace-nowrap font-bold text-[15px] leading-5" key={fact}>
          <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
            <CheckIcon className="size-3" strokeWidth={3} />
          </span>
          {fact}
        </li>
      ))}
    </ul>
  );
}
