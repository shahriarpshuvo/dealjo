"use client";

import type { ReactNode } from "react";
import { at, halo, ring, roundRect, Stroke, travel } from "./motion";

function Art({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden
      className="size-[360px] text-ink"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="3"
      viewBox="0 0 360 360"
    >
      {children}
    </svg>
  );
}

const visits = [
  { x: 60, opacity: 1 },
  { x: 108, opacity: 0.75 },
  { x: 156, opacity: 0.5 },
  { x: 204, opacity: 0.32 },
  { x: 252, opacity: 0.18 },
  { x: 300, opacity: 0.08 },
];

export function ShopArt() {
  return (
    <Art>
      <Stroke d="M30 306 H330" />
      <Stroke d="M74 16 H286 L304 50 H56 Z" />
      <Stroke d="M127 16 L118 50" delay={120} />
      <Stroke d="M180 16 V50" delay={120} />
      <Stroke d="M233 16 L242 50" delay={120} />
      <Stroke d="M96 306 V50" delay={80} />
      <Stroke d="M264 50 V306" delay={80} />
      <Stroke d={roundRect(116, 72, 128, 132, 8)} delay={160} />
      <Stroke d={ring(242, 250, 5)} delay={240} />
      <Stroke d="M134 258 H190" delay={240} />
      <g className="dgc-swing">
        <Stroke d="M180 92 L146 124" delay={280} />
        <Stroke d="M180 92 L214 124" delay={280} />
        <g className="dgc-pop" style={at(360)}>
          <circle cx="180" cy="92" fill="currentColor" r="4" stroke="none" />
          <path d={roundRect(130, 124, 100, 46, 7)} fill="currentColor" />
          <text
            className="fill-green"
            fontSize="15"
            fontWeight="800"
            letterSpacing="0.9"
            stroke="none"
            textAnchor="middle"
            x="180.5"
            y="153"
          >
            CLOSED
          </text>
        </g>
      </g>
      <path className="dgc-pop" d="M60 336 H300" opacity="0.25" strokeWidth="2" style={at(360)} />
      {visits.map((visit, i) => (
        <circle
          className="dgc-pop"
          cx={visit.x}
          cy="336"
          fill="currentColor"
          key={visit.x}
          opacity={visit.opacity}
          r="7"
          stroke="none"
          style={at(420 + i * 60)}
        />
      ))}
    </Art>
  );
}

export function LoopArt() {
  return (
    <Art>
      <Stroke d={ring(180, 180, 120)} />
      <Stroke d="M66.7 120.3 L79.1 114.8 L80.5 128.3" delay={420} />
      <Stroke d="M185 292 L174 300 L185 308" delay={420} />
      <g className="dgc-orbit">
        <path d={ring(180, 180, 120)} stroke="none" />
        <circle className="dgc-pop" cx="283.9" cy="120" fill="currentColor" r="8" stroke="none" style={at(700)} />
      </g>
      <path className="dgc-pop" d={ring(180, 60, 42)} fill="currentColor" style={at(160)} />
      <path
        className="dgc-pop fill-green"
        d="M180 38 C182.5 52 188 57.5 202 60 C188 62.5 182.5 68 180 82 C177.5 68 172 62.5 158 60 C172 57.5 177.5 52 180 38 Z"
        stroke="none"
        style={at(320)}
      />
      <Stroke className="fill-green" d={ring(76, 240, 40)} delay={220} />
      <Stroke d={roundRect(57, 239, 38, 18, 3)} delay={360} />
      <Stroke d="M64 239 V227 Q64 223 68 223 H84 Q88 223 88 227 V239" delay={360} />
      <Stroke d="M71 231 H81" delay={440} />
      <Stroke d="M72 248 H80" delay={440} />
      <Stroke className="fill-green" d={ring(284, 240, 40)} delay={220} />
      <Stroke d={roundRect(271, 217, 26, 46, 6)} delay={360} />
      <Stroke d="M279 231 H289" delay={440} />
      <Stroke d="M279 239 H285" delay={440} />
      <Stroke d="M281 254 H287" delay={440} />
    </Art>
  );
}

const bars = [
  { x: 56, top: 244 },
  { x: 122, top: 198 },
  { x: 188, top: 152 },
  { x: 254, top: 106 },
];

function bar(x: number, top: number) {
  return `M${x} 310 V${top + 6} Q${x} ${top} ${x + 6} ${top} H${x + 38} Q${x + 44} ${top} ${x + 44} ${top + 6} V310`;
}

export function BarsArt() {
  return (
    <Art>
      <Stroke d="M40 310 H320" />
      {bars.map((item, i) => (
        <path
          className="dgc-rise"
          d={i === bars.length - 1 ? `${bar(item.x, item.top)} Z` : bar(item.x, item.top)}
          fill={i === bars.length - 1 ? "currentColor" : "none"}
          key={item.x}
          style={at(100 + i * 70)}
        />
      ))}
      <Stroke d="M62 225 L238 102" delay={300} />
      <Stroke d="M222.7 102.8 L238 102 L231.9 116" delay={640} />
      <path
        className="dgc-halo"
        d={ring(276, 56, 26)}
        fill="currentColor"
        stroke="none"
        style={halo(1.2, 1.5, 0.14, 0.04)}
      />
      <Stroke d={ring(276, 56, 26)} delay={380} />
      <Stroke d="M264 57 L273 66 L289 47" delay={620} />
    </Art>
  );
}

function rim(y: number) {
  return `M242 ${y} A30 9 0 0 0 302 ${y}`;
}

export function BreakEvenArt() {
  return (
    <Art>
      <Stroke d="M50 40 V310 H330" />
      <path className="dgc-pop" d="M50 190 H330" opacity="0.7" strokeDasharray="0.1 11" style={at(200)} />
      <Stroke d="M242 250 A30 9 0 1 1 302 250 A30 9 0 1 1 242 250 Z" delay={300} />
      <Stroke d="M242 250 V292" delay={380} />
      <Stroke d="M302 250 V292" delay={380} />
      <Stroke d={rim(264)} delay={440} />
      <Stroke d={rim(278)} delay={440} />
      <Stroke d={rim(292)} delay={440} />
      <Stroke d="M50 290 C130 285 170 240 210 190 S290 96 318 66" delay={200} />
      <Stroke d="M303.3 70 L318 66 L315 81" delay={720} />
      <path
        className="dgc-halo"
        d={ring(210, 190, 9)}
        fill="currentColor"
        stroke="none"
        style={halo(1.7, 2.6, 0.28, 0.06)}
      />
      <path className="dgc-pop" d={ring(210, 190, 9)} fill="currentColor" stroke="none" style={at(560)} />
    </Art>
  );
}

const route = "M70 300 H220 A40 40 0 0 0 220 220 H140 A35 35 0 0 1 140 150 H280";

export function RouteArt() {
  return (
    <Art>
      <Stroke d={route} delay={160} />
      <Stroke d="M70 300 C70 300 42 274 42 252 A28 28 0 0 1 98 252 C98 274 70 300 70 300 Z" />
      <Stroke d={ring(70, 252, 10)} delay={120} />
      <Stroke className="fill-green" d={ring(145, 300, 6)} delay={420} />
      <Stroke className="fill-green" d={ring(210, 150, 6)} delay={560} />
      <Stroke d="M280 150 V58" delay={520} />
      <path className="dgc-pop" d="M280 60 H328 L316 79 L328 98 H280 Z" fill="currentColor" style={at(700)} />
      <path className="dgc-pop fill-green" d={ring(280, 150, 6)} style={at(700)} />
      <circle className="dgc-dot" fill="currentColor" r="8" stroke="none" style={travel(route, 50, 6)} />
    </Art>
  );
}
