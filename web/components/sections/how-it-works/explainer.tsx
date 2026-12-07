"use client";

import { CheckIcon, CreditCardIcon, PauseIcon, PlayIcon, StoreIcon, TicketIcon } from "lucide-react";
import { MotionConfig, motion, useInView, useReducedMotion } from "motion/react";
import { memo, useEffect, useRef, useState } from "react";
import { Odometer, Tween, easeOut, money } from "@/components/app/money-parts";
import { PhoneFrame } from "@/components/sections/customer-experience/phone-frame";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress, ProgressIndicator, ProgressTrack } from "@/components/ui/progress";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/ui/tabs";
import { returningByWeek, shop, thisMonth } from "@/lib/sample-data";
import { cn } from "@/lib/utils";

const STEP_MS = 6000;
const TICK_MS = 100;

const SALE = [
  { name: "Oat flat white", price: 5.25 },
  { name: "Almond croissant", price: 4.5 },
];
const SALE_TOTAL = SALE.reduce((sum, line) => sum + line.price, 0);
const RETURN_SALE = SALE[0]?.price ?? 0;
const GAPS = [9, 9, 8, 10, 9];
const USUAL = 9;
const LAST = 16;
const SPAN = GAPS.reduce((sum, gap) => sum + gap, 0) + LAST;
const VISITS = GAPS.reduce<number[]>((days, gap) => [...days, (days[days.length - 1] ?? 0) + gap], [0]);
const LAST_VISIT = VISITS[VISITS.length - 1] ?? 0;
const pct = (day: number) => `${(day / SPAN) * 100}%`;
const peak = Math.max(...returningByWeek.map((week) => week.count));
const whole = (n: number) => String(Math.round(n));

const enter = (delay: number) => ({ duration: 0.45, delay, ease: easeOut });
const rise = { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 } };

const steps = [
  {
    id: "sale",
    tab: "Sale",
    title: "A sale rings in at the till",
    body: "Sam buys his usual. DealJo picks the sale up from your till on its own.",
    Scene: memo(SaleScene),
  },
  {
    id: "rhythm",
    tab: "Rhythm",
    title: "DealJo learns the rhythm",
    body: "Sam comes in about every 9 days. Sixteen days of silence means he is drifting.",
    Scene: memo(RhythmScene),
  },
  {
    id: "nudge",
    tab: "Nudge",
    title: "A nudge lands on his phone",
    body: "A friendly text, email or Wallet pass goes out in your shop's name.",
    Scene: memo(NudgeScene),
  },
  {
    id: "return",
    tab: "Return",
    title: "Sam returns, you see the revenue",
    body: "The visit is matched to the nudge and counted as revenue brought back.",
    Scene: memo(ReturnScene),
  },
];

function useCalm() {
  const prefers = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!prefers;
}

export function Explainer() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const calm = useCalm();
  const [paused, setPaused] = useState(false);
  const [clock, setClock] = useState({ step: 0, elapsed: 0, run: 0 });
  const running = inView && !calm && !paused;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(
      () =>
        setClock((now) =>
          now.elapsed + TICK_MS >= STEP_MS
            ? { step: (now.step + 1) % steps.length, elapsed: 0, run: now.run + 1 }
            : { ...now, elapsed: now.elapsed + TICK_MS },
        ),
      TICK_MS,
    );
    return () => clearInterval(id);
  }, [running]);

  const active = steps[clock.step] ?? steps[0];

  return (
    <MotionConfig reducedMotion="user">
      <div ref={ref}>
        <Tabs
          className="gap-4"
          onValueChange={(value) =>
            setClock((now) => ({
              step: Math.max(0, steps.findIndex((step) => step.id === value)),
              elapsed: 0,
              run: now.run + 1,
            }))
          }
          value={active.id}
        >
          <div className="mx-auto w-full max-w-xl">
            <TabsList className="w-full">
              {steps.map((step, index) => (
                <TabsTab className="gap-1.5 px-1" key={step.id} value={step.id}>
                  <span className="text-muted-foreground tabular-nums">{index + 1}</span>
                  {step.tab}
                </TabsTab>
              ))}
            </TabsList>
            <div aria-hidden className="mt-3 grid grid-cols-4 gap-1.5 px-1">
              {steps.map((step, index) => {
                const value =
                  index < clock.step ? 100 : index > clock.step ? 0 : calm ? 100 : (clock.elapsed / STEP_MS) * 100;
                return (
                  <Progress key={step.id} value={value}>
                    <ProgressTrack className="h-1">
                      <ProgressIndicator
                        className={cn("bg-green ease-linear", value === 0 ? "transition-none" : "duration-100")}
                      />
                    </ProgressTrack>
                  </Progress>
                );
              })}
            </div>
          </div>
          {steps.map((step, index) => (
            <TabsPanel key={step.id} value={step.id}>
              <div className="grid overflow-hidden rounded-2xl border bg-card shadow-xs/5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                <div className="flex min-h-72 flex-col justify-between gap-6 p-6 sm:p-8 lg:p-10">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex size-9 items-center justify-center rounded-full bg-ink font-bold text-sm text-white tabular-nums">
                      {index + 1}
                    </span>
                    {calm ? null : (
                      <Button
                        aria-label={paused ? "Play the walk through" : "Pause the walk through"}
                        onClick={() => setPaused((value) => !value)}
                        size="icon-sm"
                        variant="outline"
                      >
                        {paused ? <PlayIcon aria-hidden /> : <PauseIcon aria-hidden />}
                      </Button>
                    )}
                  </div>
                  <motion.div key={index === clock.step ? clock.run : "idle"} {...rise} transition={enter(0)}>
                    <h3 className="text-balance font-bold text-2xl leading-tight tracking-tight sm:text-3xl">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-sm text-pretty text-base text-muted-foreground leading-relaxed">
                      {step.body}
                    </p>
                  </motion.div>
                </div>
                <div className="relative flex h-[440px] items-center justify-center overflow-hidden border-t bg-muted/60 p-5 sm:p-8 lg:border-t-0 lg:border-l">
                  <step.Scene key={index === clock.step ? clock.run : "idle"} />
                </div>
              </div>
            </TabsPanel>
          ))}
        </Tabs>
      </div>
    </MotionConfig>
  );
}

function SaleScene() {
  return (
    <div className="w-full max-w-xs">
      <motion.div {...rise} className="rounded-2xl border bg-card p-5 shadow-lg/5" transition={enter(0.1)}>
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-full bg-ink text-white">
            <StoreIcon aria-hidden className="size-4" />
          </span>
          <div className="min-w-0">
            <p className="truncate font-bold text-sm">{shop.name}</p>
            <p className="truncate text-muted-foreground text-xs">Kensington, Calgary</p>
          </div>
        </div>
        <ul className="mt-4 grid gap-2.5 border-t border-dashed pt-4 text-sm">
          {SALE.map((line, index) => (
            <motion.li
              key={line.name}
              {...rise}
              className="flex items-center justify-between gap-3"
              transition={enter(0.6 + index * 0.45)}
            >
              <span>{line.name}</span>
              <span className="tabular-nums">{money(line.price)}</span>
            </motion.li>
          ))}
        </ul>
        <motion.div
          {...rise}
          className="mt-4 flex items-center justify-between gap-3 border-t border-dashed pt-4 font-bold"
          transition={enter(1.6)}
        >
          <span>Total</span>
          <span className="text-xl tabular-nums">{money(SALE_TOTAL)}</span>
        </motion.div>
        <motion.div
          {...rise}
          className="mt-3 flex items-center justify-between gap-3 text-muted-foreground text-xs"
          transition={enter(2.2)}
        >
          <span className="inline-flex items-center gap-1.5">
            <CreditCardIcon aria-hidden className="size-3.5" />
            Paid by tap
          </span>
          <Badge variant="success">Approved</Badge>
        </motion.div>
      </motion.div>
      <motion.div
        {...rise}
        className="mt-3 flex items-center gap-3 rounded-2xl border bg-card p-3 shadow-lg/5"
        transition={enter(3)}
      >
        <Avatar className="bg-muted">
          <AvatarFallback>SO</AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate font-bold text-sm">Sam Okafor</p>
          <p className="truncate text-muted-foreground text-xs">Visit logged in DealJo</p>
        </div>
        <span className="flex size-6 items-center justify-center rounded-full bg-green text-ink">
          <CheckIcon aria-hidden className="size-3.5" />
        </span>
      </motion.div>
    </div>
  );
}

function RhythmScene() {
  return (
    <motion.div
      {...rise}
      className="w-full max-w-md rounded-2xl border bg-card p-5 shadow-lg/5 sm:p-6"
      transition={enter(0.1)}
    >
      <div className="flex items-center gap-3">
        <Avatar className="bg-muted">
          <AvatarFallback>SO</AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate font-bold text-sm">Sam Okafor</p>
          <p className="truncate text-muted-foreground text-xs">Oat flat white</p>
        </div>
        <motion.div animate={{ opacity: 1, scale: 1 }} initial={{ opacity: 0, scale: 0.9 }} transition={enter(3.6)}>
          <Badge size="lg" variant="error">
            Drifting
          </Badge>
        </motion.div>
      </div>
      <div aria-hidden className="relative mx-2 mt-10 h-16">
        <div className="absolute inset-x-0 top-3 h-px bg-border" />
        <motion.div
          animate={{ scaleX: 1 }}
          className="absolute top-3 left-0 h-px origin-left bg-foreground/40"
          initial={{ scaleX: 0 }}
          style={{ width: pct(LAST_VISIT) }}
          transition={{ duration: 1.8, delay: 0.5, ease: "linear" }}
        />
        <motion.div
          animate={{ scaleX: 1 }}
          className="absolute top-3 h-0 origin-left border-destructive/70 border-t border-dashed"
          initial={{ scaleX: 0 }}
          style={{ left: pct(LAST_VISIT), width: pct(LAST) }}
          transition={{ duration: 0.9, delay: 2.7, ease: "linear" }}
        />
        {VISITS.map((day, index) => (
          <motion.span
            animate={{ opacity: 1, scale: 1 }}
            className="absolute top-3 size-3 rounded-full bg-green"
            initial={{ opacity: 0, scale: 0 }}
            key={day}
            style={{ left: pct(day), x: "-50%", y: "-50%" }}
            transition={enter(0.5 + index * 0.36)}
          />
        ))}
        <motion.span
          animate={{ opacity: 1 }}
          className="absolute top-3 size-3 rounded-full border border-foreground/40 border-dashed bg-card"
          initial={{ opacity: 0 }}
          style={{ left: pct(LAST_VISIT + USUAL), x: "-50%", y: "-50%" }}
          transition={enter(2.5)}
        />
        <motion.span
          animate={{ opacity: 1, scale: [0, 1.5, 1] }}
          className="absolute top-3 right-0 size-3 rounded-full bg-destructive"
          initial={{ opacity: 0, scale: 0 }}
          style={{ x: "50%", y: "-50%" }}
          transition={enter(3.5)}
        />
        <motion.p
          animate={{ opacity: 1 }}
          className="absolute -top-5 text-muted-foreground text-xs"
          initial={{ opacity: 0 }}
          style={{ left: pct(LAST_VISIT + USUAL), x: "-50%" }}
          transition={enter(2.5)}
        >
          Due
        </motion.p>
        <motion.p
          animate={{ opacity: 1 }}
          className="absolute top-8 right-0 translate-x-2 font-bold text-destructive text-xs"
          initial={{ opacity: 0 }}
          transition={enter(3.5)}
        >
          Today
        </motion.p>
        <p className="absolute top-8 left-0 -translate-x-2 text-muted-foreground text-xs">Visits</p>
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-3">
        <motion.div {...rise} className="rounded-xl border p-3" transition={enter(2.2)}>
          <dt className="text-muted-foreground text-xs">Usual rhythm</dt>
          <dd className="mt-1 font-bold text-lg">Every {USUAL} days</dd>
        </motion.div>
        <motion.div {...rise} className="rounded-xl border p-3" transition={enter(3.5)}>
          <dt className="text-muted-foreground text-xs">Last visit</dt>
          <dd className="mt-1 font-bold text-destructive text-lg">{LAST} days ago</dd>
        </motion.div>
      </dl>
    </motion.div>
  );
}

function NudgeScene() {
  return (
    <>
      <motion.div
        animate={{ opacity: 1 }}
        className="absolute inset-x-0 top-4 z-10 flex justify-center gap-1.5"
        initial={{ opacity: 0 }}
        transition={enter(0.2)}
      >
        <Badge size="lg">SMS</Badge>
        <Badge size="lg" variant="outline">
          Email
        </Badge>
        <Badge size="lg" variant="outline">
          Wallet pass
        </Badge>
      </motion.div>
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="absolute inset-x-0 top-14 flex justify-center"
        initial={{ opacity: 0, y: 40 }}
        transition={{ duration: 0.6, delay: 0.1, ease: easeOut }}
      >
        <PhoneFrame className="w-[240px]" label="Text message from Juniper Coffee on Sam's phone">
          <div className="flex items-center gap-2 border-b px-3 pt-12 pb-2.5">
            <span className="flex size-7 items-center justify-center rounded-full bg-ink font-bold text-white text-xs">
              JC
            </span>
            <p className="font-bold text-xs">{shop.name}</p>
          </div>
          <div className="flex flex-col gap-2 p-3 text-xs leading-snug">
            <motion.p {...rise} className="mr-6 rounded-2xl rounded-bl-md bg-muted px-3 py-2" transition={enter(0.9)}>
              Hi Sam, we have missed you at Juniper. Come by this week and the croissant is on us.
            </motion.p>
            <motion.div
              {...rise}
              className="mr-6 flex items-center gap-2 rounded-2xl rounded-bl-md border px-3 py-2"
              transition={enter(2)}
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-green text-ink">
                <TicketIcon aria-hidden className="size-3.5" />
              </span>
              <span>
                <span className="block font-bold">Free almond croissant</span>
                <span className="block text-muted-foreground">With any coffee this week</span>
              </span>
            </motion.div>
            <motion.p
              {...rise}
              className="ml-auto rounded-2xl rounded-br-md bg-green px-3 py-2 font-medium text-ink"
              transition={enter(3.6)}
            >
              See you Saturday!
            </motion.p>
          </div>
        </PhoneFrame>
      </motion.div>
    </>
  );
}

function ReturnScene() {
  const [back, setBack] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setBack(true), 1800);
    return () => clearTimeout(id);
  }, []);
  return (
    <div className="w-full max-w-sm">
      <motion.div
        {...rise}
        className="flex items-center gap-3 rounded-2xl border bg-card p-3 shadow-lg/5"
        transition={enter(0.5)}
      >
        <Avatar className="bg-muted">
          <AvatarFallback>SO</AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="truncate font-bold text-sm">Sam Okafor is back</p>
          <p className="truncate text-muted-foreground text-xs">Oat flat white, croissant on the house</p>
        </div>
        <Badge size="lg" variant="success">
          +{money(RETURN_SALE)}
        </Badge>
      </motion.div>
      <motion.div {...rise} className="mt-3 rounded-2xl border bg-card p-5 shadow-lg/5" transition={enter(0.1)}>
        <p className="text-muted-foreground text-xs">Revenue brought back this month</p>
        <p className="mt-2 font-bold text-4xl tracking-tight">
          <Odometer format={money} value={thisMonth.revenueBroughtBack - (back ? 0 : RETURN_SALE)} />
        </p>
        <div aria-hidden className="mt-5 flex h-20 items-end gap-1.5">
          {returningByWeek.map((week, index) => (
            <motion.span
              animate={{ scaleY: 1 }}
              className={cn("flex-1 origin-bottom rounded-t-sm", week.ours ? "bg-green" : "bg-border")}
              initial={{ scaleY: 0 }}
              key={week.week}
              style={{ height: `${(week.count / peak) * 100}%` }}
              transition={enter(0.4 + index * 0.08)}
            />
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between gap-3 border-t pt-4 text-sm">
          <span className="text-muted-foreground">Customers brought back</span>
          <span className="font-bold">
            <Tween format={whole} value={thisMonth.customersBroughtBack - (back ? 0 : 1)} />
          </span>
        </div>
      </motion.div>
    </div>
  );
}
