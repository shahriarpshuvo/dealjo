"use client";

import { SparklesIcon, Undo2Icon, UserMinusIcon } from "lucide-react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { type ReactNode, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;
const WIDE = "(min-width: 768px)";
const TRAVEL = 5;
const LANES = [-6, 4, 0, -3, 7, -8, 2, 5, -2];

const STAGES = [
  {
    id: "slipping",
    value: 182,
    label: "regulars slipping",
    detail: "Now past their usual gap between visits.",
    icon: UserMinusIcon,
    node: "border bg-background text-muted-foreground",
    dots: 9,
    solid: false,
  },
  {
    id: "nudged",
    value: 182,
    label: "nudges sent",
    detail: "Written by AI and timed to each person.",
    icon: SparklesIcon,
    node: "bg-ink text-white",
    dots: 3,
    solid: true,
  },
  {
    id: "back",
    value: 64,
    label: "came back",
    detail: "Each one matched to a sale at your till.",
    icon: Undo2Icon,
    node: "bg-green text-ink",
    dots: 2,
    solid: true,
  },
];
const LAST_STAGE = STAGES.length - 1;

function useCalm() {
  const prefers = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && Boolean(prefers);
}

function watchWidth(notify: () => void) {
  const query = window.matchMedia(WIDE);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

function useWide() {
  return useSyncExternalStore(
    watchWidth,
    () => window.matchMedia(WIDE).matches,
    () => false,
  );
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const calm = useCalm();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      transition={{ duration: calm ? 0 : 0.6, delay: calm ? 0 : delay, ease }}
      viewport={{ once: true, margin: "-80px" }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      {children}
    </motion.div>
  );
}

interface CountUpProps {
  value: number;
  start: boolean;
  calm: boolean;
  prefix?: string;
  delay?: number;
  duration?: number;
}

function CountUp({ value, start, calm, prefix = "", delay = 0, duration = 0.7 }: CountUpProps) {
  const count = useMotionValue(0);
  const format = (n: number) => `${prefix}${Math.round(n).toLocaleString("en-CA")}`;
  const text = useTransform(count, format);
  useEffect(() => {
    if (calm) {
      count.set(value);
      return;
    }
    if (!start) return;
    const controls = animate(count, value, { duration, delay, ease });
    return () => controls.stop();
  }, [calm, start, value, delay, duration, count]);
  return (
    <span className="relative inline-block tabular-nums">
      <span className="sr-only">{format(value)}</span>
      <span aria-hidden className="invisible">
        {format(value)}
      </span>
      <motion.span aria-hidden className="absolute inset-0">
        {text}
      </motion.span>
    </span>
  );
}

interface StreamProps {
  dots: number;
  solid: boolean;
  wide: boolean;
  live: boolean;
  calm: boolean;
  lead: number;
}

function Stream({ dots, solid, wide, live, calm, lead }: StreamProps) {
  if (!live && !calm) return null;
  const axis = wide ? "left" : "top";
  const tone = solid ? "bg-green" : "border border-foreground/50 bg-card";
  return LANES.slice(0, dots).map((lane, i) => {
    const cross = { [wide ? "top" : "left"]: `calc(50% + ${lane}px)` };
    const dot = cn("absolute -mt-1 -ml-1 size-2 rounded-full", tone);
    if (calm) {
      return <span className={dot} key={lane} style={{ ...cross, [axis]: `${((i + 0.5) / dots) * 100}%` }} />;
    }
    const loop = {
      duration: TRAVEL,
      delay: lead + (i / dots) * TRAVEL,
      repeat: Number.POSITIVE_INFINITY,
      ease: "linear" as const,
    };
    return (
      <motion.span
        animate={{ [axis]: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
        className={dot}
        initial={{ [axis]: "0%", opacity: 0 }}
        key={`${axis}${lane}`}
        style={cross}
        transition={{ [axis]: loop, opacity: { ...loop, times: [0, 0.12, 0.88, 1] } }}
      />
    );
  });
}

export function DemandLoop() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const entered = useInView(ref, { once: true, amount: 0.25 });
  const calm = useCalm();
  const wide = useWide();
  const live = inView && !calm;
  const seen = entered || calm;

  return (
    <div className="rounded-3xl border bg-card p-5 sm:p-6 lg:p-8" ref={ref}>
      <ol className="grid md:grid-cols-3 lg:grid-cols-[repeat(3,minmax(0,1fr))_minmax(0,1.3fr)]">
        {STAGES.map((stage, index) => (
          <li className="flex gap-4 md:block" key={stage.id}>
            <div aria-hidden className="flex w-10 shrink-0 flex-col items-center md:w-auto md:flex-row">
              <span
                className={cn(
                  "relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full",
                  stage.node,
                )}
              >
                <stage.icon className="size-4" />
              </span>
              <div
                className={cn(
                  "relative min-h-10 w-full flex-1 md:h-10 md:min-h-0 md:w-auto",
                  index === LAST_STAGE && "md:max-lg:hidden",
                )}
              >
                <span className="absolute bg-border max-md:inset-y-0 max-md:left-1/2 max-md:w-px md:inset-x-0 md:top-1/2 md:h-px" />
                <Stream
                  calm={calm}
                  dots={stage.dots}
                  lead={index * 0.5}
                  live={live}
                  solid={stage.solid}
                  wide={wide}
                />
              </div>
            </div>
            <div className="min-w-0 flex-1 pt-0.5 pb-8 md:pt-5 md:pr-5 md:pb-0">
              <p className="font-bold text-4xl leading-none tracking-tight lg:text-5xl">
                <CountUp calm={calm} delay={index * 0.3} start={seen} value={stage.value} />
              </p>
              <p className="mt-2 truncate font-bold text-base leading-snug">{stage.label}</p>
              <p className="mt-1 line-clamp-2 min-h-[2lh] text-muted-foreground text-sm leading-relaxed">{stage.detail}</p>
            </div>
          </li>
        ))}
        <li className="md:col-span-4 md:mt-8 lg:col-span-1 lg:mt-0">
          <div className="flex h-full flex-col justify-between gap-6 rounded-2xl bg-ink p-5 text-white md:max-lg:flex-row md:max-lg:items-end">
            <div>
              <p className="font-bold text-4xl leading-none tracking-tight xl:text-5xl">
                <CountUp calm={calm} delay={1.4} duration={1.2} prefix="$" start={seen} value={3120} />
              </p>
              <p className="mt-2 font-bold text-base leading-snug">brought back this month</p>
            </div>
            <p className="flex items-center gap-2 text-sm text-white/70 leading-snug">
              <span aria-hidden className="size-2 shrink-0 rounded-full bg-green" />
              Proven against a holdout group
            </p>
          </div>
        </li>
      </ol>
    </div>
  );
}
