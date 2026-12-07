"use client";

import { BarsArt, BreakEvenArt, LoopArt, RouteArt, ShopArt } from "./c/chapter-art";
import { ChapterSlide } from "./c/chapter-slide";
import { MotionStyles } from "./c/motion";
import { SystemDiagram, SystemFacts } from "./c/system-diagram";
import { Body, Frame, Header } from "./primitives";

export function ChapterProblemSlide() {
  return (
    <ChapterSlide
      art={<ShopArt />}
      contents={["Canada's main street", "The story of one regular"]}
      line="Why neighbourhood shops are closing."
      number="01"
      title="The problem"
    />
  );
}

export function ChapterProductSlide() {
  return (
    <ChapterSlide
      art={<LoopArt />}
      contents={["The engine", "How the system works", "What is new", "The product"]}
      line="How DealJo brings regulars back."
      number="02"
      title="The product"
    />
  );
}

export function ChapterProofSlide() {
  return (
    <ChapterSlide
      art={<BarsArt />}
      contents={["Proof", "Market", "Competition"]}
      line="What it returns, and who needs it."
      number="03"
      title="The proof and the market"
    />
  );
}

export function ChapterBusinessSlide() {
  return (
    <ChapterSlide
      art={<BreakEvenArt />}
      contents={["Strengths and risks", "Business model", "Pricing", "Unit economics", "Break-even"]}
      line="How it earns, and when it breaks even."
      number="04"
      title="The business"
    />
  );
}

export function ChapterPlanSlide() {
  return (
    <ChapterSlide
      art={<RouteArt />}
      contents={["Go to market", "Three year plan", "Budget", "Funding", "Public benefit", "Team"]}
      line="How we build it, fund it and launch it."
      number="05"
      title="The plan"
    />
  );
}

export function SystemSlide() {
  return (
    <Frame>
      <MotionStyles />
      <Header nowrap title="How the whole system works." />
      <Body className="justify-center gap-[22px]">
        <SystemDiagram />
        <SystemFacts />
      </Body>
    </Frame>
  );
}
