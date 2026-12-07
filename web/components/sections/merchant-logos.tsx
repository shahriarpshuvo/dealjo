"use client";

import {
  BedDoubleIcon,
  CoffeeIcon,
  CroissantIcon,
  FlowerIcon,
  GemIcon,
  HotelIcon,
  type LucideIcon,
  PauseIcon,
  PlayIcon,
  ScissorsIcon,
  ShirtIcon,
  ShoppingBagIcon,
  SparklesIcon,
  StoreIcon,
  TagIcon,
  WindIcon,
} from "lucide-react";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from "motion/react";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export type WordmarkStyle = "sans" | "serif" | "mono" | "caps" | "heavy" | "light";

export type WordmarkLayout = "icon" | "plain" | "tile" | "round" | "monogram" | "stacked" | "iconEnd";

export interface TickerLogo {
  name: string;
  icon: LucideIcon;
  style?: WordmarkStyle;
  layout?: WordmarkLayout;
  mark?: string;
  sub?: string;
}

export interface WordmarkTickerProps {
  logos: TickerLogo[];
  title?: string;
  rows?: number;
  speed?: number;
  className?: string;
}

const wordmarkStyles: Record<WordmarkStyle, string> = {
  sans: "text-2xl tracking-tight",
  serif: "font-serif text-[1.75rem] italic",
  mono: "font-mono text-xl lowercase",
  caps: "font-bold text-base uppercase tracking-[0.22em]",
  heavy: "font-bold text-[1.75rem] tracking-tighter",
  light: "text-2xl tracking-wide",
};

function Wordmark({ logo }: { logo: TickerLogo }) {
  const Icon = logo.icon;
  const layout = logo.layout ?? "icon";
  const stroke = logo.style === "light" ? 1.5 : 2.25;
  const text = wordmarkStyles[logo.style ?? "sans"];

  if (layout === "plain") {
    return <span className={cn("whitespace-nowrap", text)}>{logo.name}</span>;
  }

  if (layout === "stacked") {
    return (
      <span className="flex flex-col items-center gap-1.5 whitespace-nowrap leading-none">
        <span className={cn("leading-none", text)}>{logo.name}</span>
        <span className="text-[0.625rem] uppercase leading-none tracking-[0.32em]">{logo.sub}</span>
      </span>
    );
  }

  if (layout === "tile" || layout === "round") {
    return (
      <span className={cn("flex items-center gap-3 whitespace-nowrap", text)}>
        <span
          className={cn(
            "flex size-11 shrink-0 items-center justify-center bg-current",
            layout === "round" ? "rounded-full" : "rounded-xl",
          )}
        >
          <Icon className="size-6 text-background" strokeWidth={2.25} />
        </span>
        {logo.name}
      </span>
    );
  }

  if (layout === "monogram") {
    return (
      <span className={cn("flex items-center gap-3 whitespace-nowrap", text)}>
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-current font-bold text-sm tracking-normal not-italic">
          {logo.mark}
        </span>
        {logo.name}
      </span>
    );
  }

  if (layout === "iconEnd") {
    return (
      <span className={cn("flex items-center gap-2.5 whitespace-nowrap", text)}>
        {logo.name}
        <Icon className="size-7 shrink-0" strokeWidth={stroke} />
      </span>
    );
  }

  return (
    <span className={cn("flex items-center gap-2.5 whitespace-nowrap", text)}>
      <Icon className="size-7 shrink-0" strokeWidth={stroke} />
      {logo.name}
    </span>
  );
}

function TickerRow({
  logos,
  speed,
  reverse,
  paused,
}: {
  logos: TickerLogo[];
  speed: number;
  reverse: boolean;
  paused: boolean;
}) {
  const reduce = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLUListElement>(null);
  const [copyWidth, setCopyWidth] = useState(0);
  const [copies, setCopies] = useState(2);
  const x = useMotionValue(0);
  const velocity = useRef(0);
  const hovered = useRef(false);
  const drag = useRef<{ active: boolean; lastX: number; lastT: number; v: number } | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const copy = copyRef.current;
    if (!container || !copy) return;
    const measure = () => {
      const w = copy.offsetWidth;
      setCopyWidth(w);
      if (w > 0) setCopies(Math.max(2, Math.ceil(container.offsetWidth / w) + 1));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(copy);
    return () => observer.disconnect();
  }, []);

  const wrap = (value: number) => (copyWidth ? (((value % copyWidth) - copyWidth) % copyWidth) : value);

  useAnimationFrame((_, delta) => {
    if (!copyWidth || drag.current?.active) return;
    const dt = Math.min(delta, 50) / 1000;
    const cruise = reverse ? speed : -speed;
    const target = hovered.current || paused || reduce ? 0 : cruise;
    const gap = Math.abs(velocity.current - target);
    const rate = gap > speed * 3 ? 2.2 : hovered.current ? 5 : 1.6;
    velocity.current += (target - velocity.current) * (1 - Math.exp(-rate * dt));
    if (target === 0 && Math.abs(velocity.current) < 0.5) {
      velocity.current = 0;
      return;
    }
    x.set(wrap(x.get() + velocity.current * dt));
  });

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { active: true, lastX: event.clientX, lastT: event.timeStamp, v: 0 };
    velocity.current = 0;
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d?.active) return;
    const dx = event.clientX - d.lastX;
    const dt = Math.max(1, event.timeStamp - d.lastT);
    d.v = d.v * 0.5 + (dx / dt) * 1000 * 0.5;
    d.lastX = event.clientX;
    d.lastT = event.timeStamp;
    x.set(wrap(x.get() + dx));
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d?.active) return;
    const idle = event.timeStamp - d.lastT > 90;
    velocity.current = idle ? 0 : Math.max(-4000, Math.min(4000, d.v));
    drag.current = null;
  };

  return (
    <div
      className="relative cursor-grab touch-pan-y select-none overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] active:cursor-grabbing"
      onPointerCancel={onPointerUp}
      onPointerDown={onPointerDown}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") hovered.current = true;
      }}
      onPointerLeave={() => {
        hovered.current = false;
      }}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      ref={containerRef}
    >
      <motion.div className="flex w-max" style={{ x }}>
        {Array.from({ length: copies }, (_, copy) => {
          const items = logos.map((logo) => (
            <li
              className="flex h-16 items-center px-3 text-muted-foreground transition-colors duration-200 ease-out hover:text-foreground"
              key={logo.name}
            >
              <Wordmark logo={logo} />
            </li>
          ));
          return copy === 0 ? (
            <ul className="flex shrink-0 items-center gap-10 pe-10 sm:gap-16 sm:pe-16" key="main" ref={copyRef}>
              {items}
            </ul>
          ) : (
            <ul aria-hidden className="flex shrink-0 items-center gap-10 pe-10 sm:gap-16 sm:pe-16" key={copy}>
              {items}
            </ul>
          );
        })}
      </motion.div>
    </div>
  );
}

export function WordmarkTicker({ logos, title = "Trusted by teams at", rows = 1, speed = 40, className }: WordmarkTickerProps) {
  const [paused, setPaused] = useState(false);
  const rowCount = Math.max(1, Math.min(rows, logos.length));
  const split = Array.from({ length: rowCount }, (_, r) => logos.filter((_, i) => i % rowCount === r));

  return (
    <section aria-label={title} className={cn("mx-auto w-full max-w-[1100px]", className)}>
      <div className="relative mb-3 flex h-8 items-center justify-center gap-3 px-10">
        <span aria-hidden className="h-px w-8 shrink bg-linear-to-r from-transparent to-border sm:w-24" />
        <h2 className="text-balance text-center text-muted-foreground text-sm">{title}</h2>
        <span aria-hidden className="h-px w-8 shrink bg-linear-to-l from-transparent to-border sm:w-24" />
        <button
          aria-label={paused ? "Resume scrolling" : "Pause scrolling"}
          aria-pressed={paused}
          className="absolute end-0 inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-muted-foreground/72 outline-none transition-[color,background-color,transform] duration-150 ease-out hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.97]"
          onClick={() => setPaused((p) => !p)}
          type="button"
        >
          {paused ? <PlayIcon className="size-3.5 translate-x-px" /> : <PauseIcon className="size-3.5" />}
        </button>
      </div>
      <div className="space-y-3">
        {split.map((rowLogos, r) => (
          <TickerRow
            key={rowLogos.map((l) => l.name).join("|")}
            logos={rowLogos}
            paused={paused}
            reverse={r % 2 === 0}
            speed={speed * (r % 2 === 0 ? 0.8 : 1)}
          />
        ))}
      </div>
    </section>
  );
}

const merchants: TickerLogo[] = [
  { name: "Juniper Coffee", icon: CoffeeIcon, style: "serif", layout: "round" },
  { name: "Harbour Lane", icon: HotelIcon, style: "caps", layout: "stacked", sub: "Hotel and rooms" },
  { name: "Fern & Fable", icon: FlowerIcon, style: "light", layout: "icon" },
  { name: "Studio Sable", icon: ScissorsIcon, style: "sans", layout: "monogram", mark: "SS" },
  { name: "Kestrel Supply Co.", icon: ShirtIcon, style: "heavy", layout: "plain" },
  { name: "little crumb", icon: CroissantIcon, style: "mono", layout: "tile" },
  { name: "The Larkspur Inn", icon: BedDoubleIcon, style: "serif", layout: "plain" },
  { name: "Maple & Moss", icon: ShoppingBagIcon, style: "sans", layout: "tile" },
  { name: "Gloss Room", icon: SparklesIcon, style: "caps", layout: "iconEnd" },
  { name: "Northside", icon: CoffeeIcon, style: "heavy", layout: "stacked", sub: "Coffee roasters" },
  { name: "Atelier Rue", icon: TagIcon, style: "light", layout: "monogram", mark: "AR" },
  { name: "Cove Boutique", icon: GemIcon, style: "serif", layout: "icon" },
  { name: "blowout bar", icon: WindIcon, style: "mono", layout: "round" },
  { name: "Saltbox", icon: HotelIcon, style: "sans", layout: "stacked", sub: "Hotel, est. 2014" },
  { name: "Thread & Thimble", icon: ShirtIcon, style: "light", layout: "plain" },
  { name: "Corner Pantry", icon: StoreIcon, style: "caps", layout: "tile" },
];

export function MerchantLogos() {
  return (
    <WordmarkTicker
      className="px-4 py-14 sm:px-8 lg:py-20"
      logos={merchants}
      rows={2}
      title="Hotels, coffee shops, boutiques, salons and fashion shops bringing regulars back"
    />
  );
}
