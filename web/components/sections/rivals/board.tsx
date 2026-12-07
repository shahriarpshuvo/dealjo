"use client";

import {
  BrainIcon,
  CheckIcon,
  ClockIcon,
  FileTextIcon,
  GlobeIcon,
  MessageSquareIcon,
  PlugIcon,
  ReceiptIcon,
  SmartphoneIcon,
  StoreIcon,
  TagIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const rivals = [
  { id: "owner", name: "Owner.com", kind: "Restaurant platform" },
  { id: "square", name: "Square Loyalty", kind: "Loyalty add-on" },
  { id: "tapmango", name: "TapMango", kind: "Loyalty platform" },
  { id: "kangaroo", name: "Kangaroo", kind: "Rewards platform" },
] as const;

type RivalId = (typeof rivals)[number]["id"];

const rows: { icon: typeof StoreIcon; label: string; dealjo: string; them: Record<RivalId, string> }[] = [
  {
    icon: StoreIcon,
    label: "Built for",
    dealjo: "Every local shop",
    them: { owner: "Restaurants", square: "Shops on Square", tapmango: "Food and retail", kangaroo: "Retail, services" },
  },
  {
    icon: PlugIcon,
    label: "Connects to",
    dealjo: "The till you have",
    them: { owner: "Its own ordering", square: "Square only", tapmango: "Major tills", kangaroo: "Selected tills" },
  },
  {
    icon: ClockIcon,
    label: "Reaches out",
    dealjo: "Each customer's rhythm",
    them: {
      owner: "Auto follow-ups",
      square: "Set-up campaigns",
      tapmango: "Rules you set once",
      kangaroo: "AI picks timing",
    },
  },
  {
    icon: BrainIcon,
    label: "AI does",
    dealjo: "Predicts, writes, sends",
    them: {
      owner: "Search, ordering",
      square: "Writes promotions",
      tapmango: "Not published",
      kangaroo: "Churn prediction",
    },
  },
  {
    icon: ReceiptIcon,
    label: "Proof",
    dealjo: "Holdout group proof",
    them: {
      owner: "None published",
      square: "None published",
      tapmango: "None published",
      kangaroo: "None published",
    },
  },
  {
    icon: MessageSquareIcon,
    label: "Channels",
    dealjo: "SMS, email, Wallet",
    them: {
      owner: "Email, SMS, push",
      square: "Email and SMS",
      tapmango: "SMS, email, push",
      kangaroo: "Email, SMS, push",
    },
  },
  {
    icon: SmartphoneIcon,
    label: "App",
    dealjo: "No app needed",
    them: { owner: "Branded app", square: "Not published", tapmango: "Branded app", kangaroo: "Branded app" },
  },
  {
    icon: FileTextIcon,
    label: "Contract",
    dealjo: "No contract",
    them: {
      owner: "Month to month",
      square: "Not published",
      tapmango: "Reviewed on call",
      kangaroo: "Not published",
    },
  },
  {
    icon: GlobeIcon,
    label: "Market",
    dealjo: "Canada first",
    them: {
      owner: "United States",
      square: "Five countries",
      tapmango: "Canada, UK, US",
      kangaroo: "Not published",
    },
  },
  {
    icon: TagIcon,
    label: "Price",
    dealjo: "Free, then $67/month",
    them: { owner: "From $299/month", square: "Paid add-ons", tapmango: "Demo first", kangaroo: "From US$79/month" },
  },
];

const quiet = new Set(["None published", "Not published", "Demo first"]);

export function RivalsBoard() {
  const reduce = useReducedMotion();
  const [picked, setPicked] = useState<RivalId>("owner");

  return (
    <div>
      <div className="hidden lg:block">
        <div className="relative grid grid-cols-[10.5rem_1.85fr_repeat(4,1fr)] rounded-3xl border bg-card py-2">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-[-14px] left-[10.5rem] w-[calc((100%-10.5rem)*1.85/5.85)] rounded-3xl bg-[#121212] bg-[radial-gradient(110%_55%_at_50%_0%,rgba(30,215,96,0.3),transparent_62%)] shadow-2xl/25"
          />
          <div />
          <div className="relative flex h-20 flex-col justify-center gap-1.5 px-6">
            <Logo scale={0.4} tone="dark" />
            <span className="whitespace-nowrap text-white/60 text-xs">Repeat Demand Engine</span>
          </div>
          {rivals.map((rival) => (
            <div className="flex h-20 flex-col justify-center gap-1 px-3.5" key={rival.id}>
              <span className="truncate font-bold text-sm">{rival.name}</span>
              <span className="truncate text-muted-foreground text-xs">{rival.kind}</span>
            </div>
          ))}
          {rows.map((row, index) => (
            <motion.div
              className="group col-span-full grid grid-cols-subgrid"
              initial={reduce ? false : { opacity: 0, y: 10 }}
              key={row.label}
              transition={{ duration: 0.45, delay: 0.1 + index * 0.07, ease: [0.23, 1, 0.32, 1] }}
              viewport={{ once: true, amount: 0.6 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <div className="flex h-16 items-center gap-2.5 border-t pl-4 font-bold text-sm">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <row.icon aria-hidden className="size-4" />
                </span>
                <span className="whitespace-nowrap">{row.label}</span>
              </div>
              <div className="relative flex h-16 items-center gap-3 border-white/10 border-t px-6 text-sm text-white">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-green text-[#121212]">
                  <CheckIcon aria-hidden className="size-3.5" strokeWidth={3} />
                </span>
                <span className="whitespace-nowrap font-bold">{row.dealjo}</span>
              </div>
              {rivals.map((rival) => {
                const value = row.them[rival.id];
                return (
                  <div
                    className={cn(
                      "flex h-16 items-center border-t px-3.5 text-[13px] transition-colors group-hover:bg-muted/50",
                      quiet.has(value) ? "text-muted-foreground/70" : "text-foreground/80",
                    )}
                    key={rival.id}
                  >
                    <span className="truncate">{value}</span>
                  </div>
                );
              })}
            </motion.div>
          ))}
          <div className="h-20 border-t" />
          <div className="relative flex h-20 items-center border-white/10 border-t px-6">
            <Button className="w-full" render={<Link href="/app" />} variant="green">
              Start free
            </Button>
          </div>
          <div className="col-span-4 flex h-20 items-center border-t px-3.5 text-muted-foreground text-sm">
            Others reward the visits that happen. DealJo creates the ones that would not.
          </div>
        </div>
      </div>

      <div className="lg:hidden">
        <div aria-label="Compare DealJo with" className="flex flex-wrap justify-center gap-2" role="group">
          {rivals.map((rival) => (
            <button
              aria-pressed={picked === rival.id}
              className={cn(
                "min-h-10 rounded-full border px-4 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/60",
                picked === rival.id ? "border-transparent bg-[#121212] text-white" : "bg-card text-muted-foreground",
              )}
              key={rival.id}
              onClick={() => setPicked(rival.id)}
              type="button"
            >
              {rival.name}
            </button>
          ))}
        </div>
        <ul className="mt-6 overflow-hidden rounded-3xl border bg-card">
          {rows.map((row, index) => (
            <li className={cn("flex flex-col gap-1.5 px-4 py-3.5", index > 0 && "border-t")} key={row.label}>
              <p className="flex items-center gap-2 text-muted-foreground text-xs">
                <row.icon aria-hidden className="size-3.5" />
                {row.label}
              </p>
              <p className="flex items-center gap-2 font-bold text-sm">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-green text-[#121212]">
                  <CheckIcon aria-hidden className="size-3.5" strokeWidth={3} />
                </span>
                <span className="truncate">{row.dealjo}</span>
              </p>
              <p className="flex items-center gap-2 text-muted-foreground text-sm">
                <span aria-hidden className="flex size-5 shrink-0 items-center justify-center">
                  <span className="size-1.5 rounded-full bg-muted-foreground/40" />
                </span>
                <span className="truncate">{row.them[picked]}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
