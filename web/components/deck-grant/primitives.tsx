"use client";

import { type CSSProperties, createContext, type ReactNode, use, useLayoutEffect, useRef } from "react";
import { Logo } from "@/components/logo";
import { Card } from "@/components/ui/card";
import { deckName } from "@/lib/deck-grant-data";
import { cn } from "@/lib/utils";

export type Theme = "light" | "dark";

export const SlideContext = createContext({ active: false, index: 0, total: 1 });

export function st(i: number): CSSProperties {
  return { "--i": i } as CSSProperties;
}

export function formatNumber(value: number, decimals = 0) {
  return value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

export function CountUp({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  delay = 240,
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  delay?: number;
}) {
  const { active } = use(SlideContext);
  const root = useRef<HTMLSpanElement>(null);
  const live = useRef<HTMLSpanElement>(null);
  const final = `${prefix}${formatNumber(value, decimals)}${suffix}`;

  useLayoutEffect(() => {
    const rootEl = root.current;
    const liveEl = live.current;
    if (!active || !rootEl || !liveEl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("print").matches) return;

    const duration = 900;
    const startAt = performance.now() + delay;
    let frame = 0;
    let guard = 0;

    const finish = () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(guard);
      rootEl.removeAttribute("data-counting");
      liveEl.textContent = "";
    };

    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - startAt) / duration));
      const eased = 1 - (1 - t) ** 3;
      liveEl.textContent = `${prefix}${formatNumber(value * eased, decimals)}${suffix}`;
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        finish();
      }
    };

    guard = window.setTimeout(finish, delay + duration + 400);
    liveEl.textContent = `${prefix}${formatNumber(0, decimals)}${suffix}`;
    rootEl.setAttribute("data-counting", "true");
    frame = requestAnimationFrame(tick);
    window.addEventListener("beforeprint", finish);

    return () => {
      window.removeEventListener("beforeprint", finish);
      finish();
    };
  }, [active, value, decimals, prefix, suffix, delay]);

  return (
    <span className="dg-count tabular-nums" ref={root}>
      <span className="dg-count-final">{final}</span>
      <span aria-hidden className="dg-count-live" ref={live} />
    </span>
  );
}

export function Frame({
  theme = "light",
  tone,
  logo = true,
  backdrop,
  children,
}: {
  theme?: Theme;
  tone?: "green";
  logo?: boolean;
  backdrop?: ReactNode;
  children: ReactNode;
}) {
  const { index, total } = use(SlideContext);
  const green = tone === "green";
  return (
    <div
      className={cn(
        "dg-frame relative h-[1080px] w-[1920px] overflow-hidden",
        green ? "bg-green text-ink" : "bg-background text-foreground",
        theme === "dark" && "dark",
      )}
    >
      <div className="relative flex h-[720px] w-[1280px] flex-col [zoom:1.5]">
        {backdrop}
        <div className="relative flex min-h-0 flex-1 flex-col px-[72px] pt-10 pb-10">{children}</div>
        <footer
          className={cn(
            "relative mx-7 flex h-[62px] shrink-0 items-end justify-between border-t pb-7",
            green ? "border-ink/25" : "border-foreground/10",
          )}
        >
          {logo ? (
            <Logo
              className={
                green
                  ? "[&>span:last-child>span]:[-webkit-text-stroke-color:var(--green)]! [&>span:last-child>span]:text-green! [&>span:last-child]:bg-ink"
                  : undefined
              }
              scale={0.3}
              tone={theme}
            />
          ) : (
            <span />
          )}
          <p
            className={cn(
              "flex items-center gap-3 font-bold text-[11px] uppercase leading-4 tracking-[0.14em] tabular-nums",
              green ? "text-ink/70" : "text-muted-foreground",
            )}
          >
            <span>
              {String(index + 1).padStart(2, "0")} / {total}
            </span>
          </p>
        </footer>
      </div>
    </div>
  );
}

export function Label({
  className,
  style,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-2.5 font-bold text-[12px] text-muted-foreground uppercase leading-4 tracking-[0.14em]",
        className,
      )}
      style={style}
    >
      {children}
    </p>
  );
}

export function Headline({
  size = "md",
  className,
  style,
  children,
}: {
  size?: "md" | "xl";
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <h2
      className={cn(
        "text-balance font-bold font-heading tracking-[-0.02em]",
        size === "md" ? "text-[44px] leading-[1.08]" : "text-[54px] leading-[1.06]",
        className,
      )}
      style={style}
    >
      {children}
    </h2>
  );
}

export function Lead({
  className,
  style,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <p className={cn("text-pretty text-[19px] text-muted-foreground leading-[1.45]", className)} style={style}>
      {children}
    </p>
  );
}

export function Text({
  className,
  style,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <p className={cn("text-[15px] text-muted-foreground leading-[1.4]", className)} style={style}>
      {children}
    </p>
  );
}

export function CardTitle({ className, children }: { className?: string; children: ReactNode }) {
  return <p className={cn("font-bold text-[19px] leading-[1.25]", className)}>{children}</p>;
}

export function Header({ title, nowrap }: { label?: string; title: ReactNode; nowrap?: boolean }) {
  return (
    <header className="shrink-0">
      <Headline className={cn("dg-in", nowrap && "whitespace-nowrap")} style={st(1)}>
        {title}
      </Headline>
    </header>
  );
}

export function Body({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mt-7 flex min-h-0 flex-1 flex-col", className)}>{children}</div>;
}

export function Panel({
  className,
  style,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <Card className={cn("min-h-0 rounded-2xl p-7 shadow-none before:hidden", className)} style={style}>
      {children}
    </Card>
  );
}

const statSizes = {
  xl: "text-[104px]",
  lg: "text-[72px]",
  md: "text-[48px]",
  sm: "text-[36px]",
};

export function Stat({
  size = "lg",
  accent,
  prefix,
  className,
  children,
}: {
  size?: keyof typeof statSizes;
  accent?: boolean;
  prefix?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex items-baseline gap-2 whitespace-nowrap font-extrabold leading-none tracking-[-0.03em] tabular-nums",
        statSizes[size],
        className,
      )}
    >
      {prefix && <span className="font-bold text-[15px] text-muted-foreground tracking-normal">{prefix}</span>}
      <span
        className={cn(
          accent &&
            "rounded-[0.16em] bg-green px-[0.12em] py-[0.03em] text-ink dark:bg-transparent dark:p-0 dark:text-green",
        )}
      >
        {children}
      </span>
    </div>
  );
}

export function Footnote({
  className,
  style,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <p className={cn("shrink-0 text-[11px] text-muted-foreground leading-4", className)} style={style}>
      {children}
    </p>
  );
}

export function Photo({
  src,
  alt,
  position = "center",
  className,
  style,
  children,
}: {
  src: string;
  alt: string;
  position?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  return (
    <div className={cn("relative overflow-hidden rounded-2xl bg-muted", className)} style={style}>
      <img
        alt={alt}
        className="absolute inset-0 size-full object-cover"
        decoding="sync"
        loading="eager"
        src={src}
        style={{ objectPosition: position }}
      />
      {children}
    </div>
  );
}

export function BrowserFrame({
  src,
  alt,
  className,
  style,
}: {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={cn("flex flex-col overflow-hidden rounded-xl border border-black/10 bg-white", className)}
      style={style}
    >
      <div className="flex h-[30px] shrink-0 items-center gap-1.5 border-black/10 border-b bg-[#f4f4f4] px-3.5">
        <span className="size-2 rounded-full bg-black/15" />
        <span className="size-2 rounded-full bg-black/15" />
        <span className="size-2 rounded-full bg-black/15" />
      </div>
      <div className="relative aspect-[16/10] w-full">
        <img
          alt={alt}
          className="absolute inset-0 size-full object-cover object-left-top"
          decoding="sync"
          loading="eager"
          src={src}
        />
      </div>
    </div>
  );
}
