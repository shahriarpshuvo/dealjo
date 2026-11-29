"use client";

import {
  BadgeDollarSignIcon,
  CakeIcon,
  CalendarClockIcon,
  ClockIcon,
  CrownIcon,
  GiftIcon,
  type LucideIcon,
  MailOpenIcon,
  RefreshCwIcon,
  RepeatIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  SparklesIcon,
  StarIcon,
  UserPlusIcon,
  UsersIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { BasketUplift, QuietHourBars, ReturnsArea, ReviewStars } from "@/components/sections/automations/visuals";
import { groups, shop } from "@/lib/dashboard-data";
import { cn } from "@/lib/utils";

interface Tile {
  id: string;
  title: string;
  line: string;
  tint: string;
  chip: string;
  span: string;
  automations: { name: string; icon: LucideIcon }[];
  stat: ReactNode;
  visual: ReactNode;
}

const revenue = groups.reduce((sum, group) => sum + group.revenue, 0);
const money = (n: number) => `$${n.toLocaleString("en-US")}`;
const splitTones = ["bg-green", "bg-foreground/60", "bg-foreground/30", "bg-foreground/15"];

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col">
      <span className="font-bold text-3xl tabular-nums tracking-tight">{value}</span>
      <span className="text-muted-foreground text-sm">{label}</span>
    </div>
  );
}

function RevenueSplit() {
  return (
    <div className="flex w-full flex-col gap-3">
      <div aria-hidden className="flex h-3 w-full gap-1 overflow-hidden rounded-full">
        {groups.map((group, i) => (
          <div className={cn("h-full first:rounded-s-full last:rounded-e-full", splitTones[i])} key={group.id} style={{ flexGrow: group.revenue }} />
        ))}
      </div>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
        {groups.map((group, i) => (
          <li className="flex items-center gap-2" key={group.id}>
            <span className={cn("size-2 shrink-0 rounded-full", splitTones[i])} />
            <span className="text-muted-foreground">{group.short}</span>
            <span className="ms-auto tabular-nums">{money(group.revenue)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const tiles: Tile[] = [
  {
    id: "bring-back",
    title: "Bring customers back",
    line: "Timed to each customer's own rhythm.",
    tint: "bg-muted/60",
    chip: "bg-muted text-muted-foreground",
    span: "md:col-span-2 lg:col-span-4",
    automations: [
      { name: "Rhythm nudges", icon: RepeatIcon },
      { name: "Second visit", icon: UserPlusIcon },
      { name: "Win-back ladder", icon: RefreshCwIcon },
    ],
    stat: <Stat label="customers back this month" value={String(shop.broughtBack)} />,
    visual: <ReturnsArea />,
  },
  {
    id: "fill-demand",
    title: "Fill demand",
    line: "Quiet hours, filled on purpose.",
    tint: "bg-muted/60",
    chip: "bg-muted text-muted-foreground",
    span: "lg:col-span-2",
    automations: [
      { name: "Slow-hour filler", icon: ClockIcon },
      { name: "Smart offers", icon: ShieldCheckIcon },
      { name: "Moment triggers", icon: CakeIcon },
    ],
    stat: <Stat label="from quiet hours" value={money(groups[1].revenue)} />,
    visual: <QuietHourBars />,
  },
  {
    id: "grow-basket",
    title: "Grow the basket",
    line: "The right add-on, at the right time.",
    tint: "bg-muted/60",
    chip: "bg-muted text-muted-foreground",
    span: "lg:col-span-2",
    automations: [
      { name: "Refill reminders", icon: ShoppingBagIcon },
      { name: "Upsell", icon: SparklesIcon },
      { name: "Pre-orders", icon: CalendarClockIcon },
    ],
    stat: <Stat label="added to baskets" value={money(groups[2].revenue)} />,
    visual: <BasketUplift />,
  },
  {
    id: "word-of-mouth",
    title: "Grow word of mouth",
    line: "Happy regulars spread the word.",
    tint: "bg-muted/60",
    chip: "bg-muted text-muted-foreground",
    span: "lg:col-span-2",
    automations: [
      { name: "Review routing", icon: StarIcon },
      { name: "Referrals", icon: GiftIcon },
      { name: "VIP perks", icon: CrownIcon },
    ],
    stat: <Stat label="new reviews this month" value="11" />,
    visual: <ReviewStars />,
  },
  {
    id: "prove",
    title: "Prove the results",
    line: "Measured against a holdout group.",
    tint: "bg-muted/60",
    chip: "bg-muted text-muted-foreground",
    span: "md:col-span-2 lg:col-span-2",
    automations: [
      { name: "Revenue brought back", icon: BadgeDollarSignIcon },
      { name: "Weekly brief", icon: MailOpenIcon },
    ],
    stat: <Stat label="revenue brought back" value={money(revenue)} />,
    visual: <RevenueSplit />,
  },
];

function TileCard({ tile, index }: { tile: Tile; index: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.li
      className={cn("flex flex-col gap-6 rounded-2xl border bg-card p-5 shadow-xs/5 sm:p-6", tile.span)}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: "easeOut" }}
      viewport={{ once: true, margin: "-60px" }}
      whileHover={reduce ? undefined : { y: -3 }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      <div className="flex flex-col gap-1">
        <h3 className="font-bold text-lg">{tile.title}</h3>
        <p className="text-muted-foreground text-sm">{tile.line}</p>
      </div>
      <div className={cn("flex flex-1 flex-col justify-between gap-5 rounded-xl p-4", tile.tint)}>
        {tile.stat}
        {tile.visual}
      </div>
      <ul className="flex flex-wrap gap-2">
        {tile.automations.map((automation) => (
          <li className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs", tile.chip)} key={automation.name}>
            <automation.icon aria-hidden className="size-3.5" />
            {automation.name}
          </li>
        ))}
      </ul>
    </motion.li>
  );
}

export function Automations() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-16 lg:px-8 lg:py-24" id="automations">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="max-w-xl text-balance font-bold text-3xl leading-tight tracking-tight sm:text-4xl">
          14 automations, each reporting its own result.
        </h2>
        <p className="flex max-w-sm items-center gap-2 text-base text-muted-foreground md:justify-end">
          <UsersIcon aria-hidden className="size-4 shrink-0" />
          Five jobs, one engine, every result counted.
        </p>
      </div>
      <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-6 lg:gap-6">
        {tiles.map((tile, index) => (
          <TileCard index={index} key={tile.id} tile={tile} />
        ))}
      </ul>
    </section>
  );
}
