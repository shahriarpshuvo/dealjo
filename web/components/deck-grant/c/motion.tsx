"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

const css = `
@keyframes dgc-draw {
  from { stroke-dasharray: 1 3; stroke-dashoffset: 1.1; }
  to { stroke-dasharray: 1 3; stroke-dashoffset: 0; }
}
@keyframes dgc-pop {
  from { opacity: 0; }
}
@keyframes dgc-rise {
  from { transform: scaleY(0); }
}
@keyframes dgc-swing {
  0%, 100% { transform: rotate(0deg); }
  25% { transform: rotate(3.5deg); }
  75% { transform: rotate(-3.5deg); }
}
@keyframes dgc-orbit {
  to { transform: rotate(360deg); }
}
@keyframes dgc-halo {
  0%, 100% { transform: scale(var(--s0, 1.6)); opacity: var(--o0, 0.3); }
  50% { transform: scale(var(--s1, 2.3)); opacity: var(--o1, 0.08); }
}
@keyframes dgc-travel {
  0% { offset-distance: 0%; opacity: 0; }
  4% { opacity: 1; }
  96% { opacity: 1; }
  100% { offset-distance: 100%; opacity: 0; }
}
.dgc-rise {
  transform-box: fill-box;
  transform-origin: 50% 100%;
}
.dgc-swing {
  transform-box: fill-box;
  transform-origin: 50% 0%;
}
.dgc-orbit {
  transform-box: fill-box;
  transform-origin: 50% 50%;
}
.dgc-halo {
  transform-box: fill-box;
  transform-origin: 50% 50%;
  transform: scale(var(--s0, 1.6));
  opacity: var(--o0, 0.3);
}
.dgc-dot {
  offset-rotate: 0deg;
}
@supports not (offset-path: path("M0 0 H1")) {
  .dgc-dot { display: none; }
}
.dg-page[data-active="true"] .dgc-draw {
  animation: dgc-draw 640ms cubic-bezier(0.65, 0, 0.35, 1) backwards;
  animation-delay: calc(var(--d, 0) * 1ms);
}
.dg-page[data-active="true"] .dgc-pop {
  animation: dgc-pop 320ms ease-out backwards;
  animation-delay: calc(var(--d, 0) * 1ms);
}
.dg-page[data-active="true"] .dgc-rise {
  animation: dgc-rise 640ms cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
  animation-delay: calc(var(--d, 0) * 1ms);
}
.dg-page[data-active="true"] .dgc-swing {
  animation: dgc-swing 5s ease-in-out 1200ms infinite;
}
.dg-page[data-active="true"] .dgc-orbit {
  animation: dgc-orbit 6s linear 1200ms infinite;
}
.dg-page[data-active="true"] .dgc-halo {
  animation: dgc-halo 4.8s ease-in-out 1200ms infinite;
}
.dg-page[data-active="true"] .dgc-dot {
  animation: dgc-travel var(--t, 6s) linear 1200ms infinite backwards;
}
@media print, (prefers-reduced-motion: reduce) {
  .dgc-draw,
  .dgc-pop,
  .dgc-rise,
  .dgc-swing,
  .dgc-orbit,
  .dgc-halo,
  .dgc-dot {
    animation: none !important;
  }
}
`;

export function MotionStyles() {
  return (
    <style href="dgc-motion" precedence="default">
      {css}
    </style>
  );
}

export function at(ms: number, extra?: CSSProperties): CSSProperties {
  return { "--d": ms, ...extra } as CSSProperties;
}

export function halo(s0: number, s1: number, o0: number, o1: number): CSSProperties {
  return { "--s0": s0, "--s1": s1, "--o0": o0, "--o1": o1 } as CSSProperties;
}

export function travel(path: string, rest: number, seconds: number): CSSProperties {
  return { offsetPath: `path("${path}")`, offsetDistance: `${rest}%`, "--t": `${seconds}s` } as CSSProperties;
}

export function roundRect(x: number, y: number, w: number, h: number, r: number) {
  return `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`;
}

export function ring(cx: number, cy: number, r: number) {
  return `M${cx - r} ${cy} A${r} ${r} 0 1 1 ${cx + r} ${cy} A${r} ${r} 0 1 1 ${cx - r} ${cy} Z`;
}

export function Stroke({ d, delay = 0, className }: { d: string; delay?: number; className?: string }) {
  return <path className={cn("dgc-draw", className)} d={d} pathLength={1} style={at(delay)} />;
}
