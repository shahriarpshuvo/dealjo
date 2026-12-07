"use client";

import { defineFields, f, type Query } from "@qnot/core";
import { ActivityIcon, BadgeCheckIcon, CalendarClockIcon, ChevronRightIcon, FilePenLineIcon, PlusIcon, RotateCcwIcon, SendIcon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useDashboard } from "@/components/app/dashboard-store";
import { card, easeOut, groupStyle, money0, Tween } from "@/components/app/money-parts";
import { PageHeader } from "@/components/app/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetDescription, SheetFooter, SheetHeader, SheetPanel, SheetPopup, SheetTitle } from "@/components/ui/sheet";
import { branchOptions, type Campaign, type CampaignStatus, cafePeople, campaigns as seedCampaigns, favouriteOptions, groupBackByBranch, groupReach, nudgeFunnel } from "@/lib/data-campaigns";
import { branches, groupCustomers } from "@/lib/dashboard-data";
import { cn } from "@/lib/utils";
import { SegmentBuilder } from "./segment-builder";

const fields = defineFields({
  every: f.number({ label: "Visits every (days)", description: "Usual days between visits", min: 0, integer: true }),
  lastSeen: f.number({ label: "Last seen (days ago)", description: "Days since last visit", min: 0, integer: true }),
  branch: f.enum(branchOptions, { label: "Branch" }),
  favourite: f.enum(favouriteOptions, { label: "Favourite" }),
});

const defaultQuery: Query = {
  kind: "group",
  combinator: "and",
  children: [
    { kind: "rule", field: "every", operator: "lt", value: 10 },
    { kind: "rule", field: "lastSeen", operator: "gt", value: 14 },
  ],
};

const statusMeta: Record<CampaignStatus, { label: string; variant: "success" | "warning" | "outline"; icon: typeof SendIcon }> = {
  sent: { label: "Sent", variant: "success", icon: SendIcon },
  scheduled: { label: "Scheduled", variant: "warning", icon: CalendarClockIcon },
  draft: { label: "Draft", variant: "outline", icon: FilePenLineIcon },
};

const dateFmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const count = (n: number) => Math.round(n).toLocaleString("en-US");

function useDark() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    try {
      setDark(localStorage.getItem("dj-app-theme") === "dark");
    } catch {}
  }, []);
  return dark;
}

export function Campaigns() {
  const { groups, scale, branchId, branchName, broughtBack, total } = useDashboard();
  const dark = useDark();
  const reduce = useReducedMotion();
  const [list, setList] = useState<Campaign[]>(seedCampaigns);
  const [open, setOpen] = useState(false);
  const [segment, setSegment] = useState<{ name: string; size: number }>({ name: "", size: 0 });
  const onSegment = useCallback((s: { name: string; size: number }) => setSegment({ name: s.name, size: s.size }), []);

  const shown = useMemo(() => list.filter((c) => branchId === "all" || c.branch === "all" || c.branch === branchId), [list, branchId]);
  const branchLabel = (b: Campaign["branch"]) => (b === "all" ? "All branches" : (branches.find((x) => x.id === b)?.name ?? b));
  const audience = (c: Campaign) => (c.branch === "all" ? scale(c.audience) : c.audience);

  const create = () => {
    setList((l) => [
      {
        id: `n${Date.now()}`,
        name: segment.name.trim() || "Untitled campaign",
        status: "draft",
        channel: "SMS",
        audience: segment.size,
        date: null,
        revenue: null,
        branch: branchId === "all" ? "all" : branchId,
      },
      ...l,
    ]);
    setOpen(false);
  };

  return (
    <>
      <PageHeader
        action={
          <Button onClick={() => setOpen(true)} size="sm">
            <PlusIcon />
            New campaign
          </Button>
        }
        title="Campaigns"
      >
        DealJo nudges regulars the moment they slip from their usual visit, then counts what they spend{branchId === "all" ? "" : ` at ${branchName}`}.
      </PageHeader>

      <NudgeFlow broughtBack={broughtBack} scale={scale} total={total} />

      <div className="grid grid-cols-1 gap-3 @lg:grid-cols-2 @5xl:grid-cols-4">
        {groups.map((g) => {
          const st = groupStyle[g.id];
          const Icon = st.icon;
          const reach = groupReach[g.id];
          return (
            <div className={cn(card, "flex flex-col gap-4 p-4")} key={g.id}>
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary">
                  <Icon className="size-4 text-muted-foreground" />
                </span>
                <span className="flex min-w-0 items-center gap-1.5">
                  <span aria-hidden className={cn("size-2 shrink-0 rounded-full", st.dot)} />
                  <span className="text-sm">{g.name}</span>
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-bold font-heading text-2xl tracking-tight">
                  <Tween format={money0} value={g.revenue} />
                </span>
                <span className="text-muted-foreground text-xs">revenue this month</span>
              </div>
              <div className="flex items-baseline justify-between gap-2 border-t pt-3 text-xs">
                <span className="text-muted-foreground">{reach.blurb}</span>
                <span className="shrink-0 tabular-nums">
                  <Tween format={count} value={branchId === "all" ? groupCustomers[g.id] : groupBackByBranch[branchId][g.id]} /> back
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className={cn(card, "overflow-hidden")}>
        <div className="flex items-baseline justify-between gap-3 border-b px-4 py-3">
          <h3 className="font-bold font-heading text-base">One-off campaigns</h3>
          <span className="text-muted-foreground text-xs tabular-nums">{shown.length} campaigns</span>
        </div>
        <div className="hidden grid-cols-[minmax(0,1fr)_7rem_6rem_9rem_6rem] gap-3 border-b bg-muted/40 px-4 py-2 text-muted-foreground text-xs @4xl:grid">
          <span>Campaign</span>
          <span>Status</span>
          <span className="text-right">Audience</span>
          <span>Sent</span>
          <span className="text-right">Revenue</span>
        </div>
        <ul className="divide-y">
          <AnimatePresence initial={false}>
            {shown.map((c) => {
              const meta = statusMeta[c.status];
              const SIcon = meta.icon;
              return (
                <motion.li
                  animate={{ opacity: 1, height: "auto" }}
                  className="overflow-hidden"
                  initial={reduce ? false : { opacity: 0, height: 0 }}
                  key={c.id}
                  layout={reduce ? false : "position"}
                  transition={{ duration: 0.24, ease: easeOut }}
                >
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1.5 px-4 py-3 text-sm @4xl:grid-cols-[minmax(0,1fr)_7rem_6rem_9rem_6rem] @4xl:items-center">
                    <div className="flex min-w-0 flex-col">
                      <span className="text-pretty">{c.name}</span>
                      <span className="text-muted-foreground text-xs">
                        {c.channel}, {branchLabel(c.branch)}
                      </span>
                    </div>
                    <div className="justify-self-end @4xl:justify-self-start">
                      <Badge className={cn(c.status === "sent" && "dark:text-success", c.status === "scheduled" && "dark:text-warning")} variant={meta.variant}>
                        <SIcon />
                        {meta.label}
                      </Badge>
                    </div>
                    <span className="text-muted-foreground text-xs tabular-nums @4xl:text-right @4xl:text-foreground @4xl:text-sm">
                      {count(audience(c))}
                      <span className="@4xl:hidden"> customers</span>
                    </span>
                    <span className="justify-self-end text-muted-foreground text-xs tabular-nums @4xl:justify-self-start @4xl:text-sm">
                      {c.date ? `${c.status === "scheduled" ? "Goes " : ""}${dateFmt.format(new Date(c.date))}` : "Not sent"}
                    </span>
                    <span className="col-span-2 tabular-nums @4xl:col-span-1 @4xl:text-right">
                      {c.revenue !== null ? (
                        <>
                          {money0(c.branch === "all" ? scale(c.revenue) : c.revenue)}
                          <span className="text-muted-foreground text-xs @4xl:hidden"> earned</span>
                        </>
                      ) : (
                        <span className="text-muted-foreground text-xs @4xl:text-sm"><span className="@4xl:hidden">No revenue yet</span><span className="hidden @4xl:inline">Not yet</span></span>
                      )}
                    </span>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>

      <Sheet onOpenChange={setOpen} open={open}>
        <SheetPopup className={cn("w-full sm:max-w-xl", dark && "dark")}>
          <SheetHeader>
            <SheetTitle>New campaign</SheetTitle>
            <SheetDescription>Pick who gets it. The count updates as you add rules.</SheetDescription>
          </SheetHeader>
          <SheetPanel>
            {open ? (
              <SegmentBuilder
                defaultName="Drifting regulars"
                defaultQuery={defaultQuery}
                describe={(p) => `every ${p.every}d, seen ${p.lastSeen}d ago`}
                fields={fields}
                onChange={onSegment}
                people={cafePeople}
                popupClassName={cn(dark && "dark")}
                unit="customers"
              />
            ) : null}
          </SheetPanel>
          <SheetFooter>
            <Button onClick={() => setOpen(false)} variant="ghost">
              Cancel
            </Button>
            <Button disabled={segment.size === 0} onClick={create}>
              Create draft for {count(segment.size)}
            </Button>
          </SheetFooter>
        </SheetPopup>
      </Sheet>
    </>
  );
}

function NudgeFlow({ broughtBack, scale, total }: { broughtBack: number; scale: (n: number) => number; total: number }) {
  const sms = scale(nudgeFunnel.channels.sms);
  const email = scale(nudgeFunnel.channels.email);
  const wallet = scale(nudgeFunnel.channels.wallet);
  const spotted = sms + email + wallet;
  const joined = Math.min(broughtBack, scale(nudgeFunnel.joined));
  const pct = (a: number, b: number) => `${Math.round((a / (b || 1)) * 100)}%`;
  const steps = [
    { icon: ActivityIcon, title: "Rhythm slips", value: spotted, label: "regulars missed their usual visit", note: "Spotted from till data, no setup" },
    { icon: SendIcon, title: "Nudge sent", value: spotted, label: "personal nudges sent", note: "" },
    { icon: RotateCcwIcon, title: "Came back", value: broughtBack, label: `customers back, ${money0(total)} spent`, note: `${pct(broughtBack, spotted)} of those nudged` },
    { icon: BadgeCheckIcon, title: "Joined membership", value: joined, label: "now earning stamps in Rewards", note: `${pct(joined, broughtBack)} of those who came back` },
  ];
  return (
    <section aria-label="Nudge as a Service" className={cn(card, "flex flex-col gap-4 p-4 @lg:p-5")}>
      <div className="flex flex-col gap-1">
        <h3 className="font-bold font-heading text-base">Nudge as a Service: from campaign to membership</h3>
        <p className="text-pretty text-muted-foreground text-sm">This month, every step runs on its own. The owner only sees the result.</p>
      </div>
      <ol className="grid grid-cols-1 gap-3 @lg:grid-cols-2 @5xl:grid-cols-4">
        {steps.map((st, i) => {
          const Icon = st.icon;
          return (
            <li className="relative flex flex-col gap-3 rounded-xl border bg-background p-4" key={st.title}>
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary">
                  <Icon className="size-4 text-muted-foreground" />
                </span>
                <span className="text-sm">
                  <span className="text-muted-foreground tabular-nums">{i + 1}.</span> {st.title}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-bold font-heading text-2xl tabular-nums tracking-tight">
                  <Tween format={count} value={st.value} />
                </span>
                <span className="text-pretty text-muted-foreground text-xs">{st.label}</span>
              </div>
              {i === 1 ? (
                <div className="flex flex-wrap gap-1.5 border-t pt-3">
                  <Badge variant="outline">SMS {count(sms)}</Badge>
                  <Badge variant="outline">Email {count(email)}</Badge>
                  <Badge variant="outline">Wallet pass {count(wallet)}</Badge>
                </div>
              ) : (
                <span className="text-pretty border-t pt-3 text-muted-foreground text-xs">{st.note}</span>
              )}
              {i < steps.length - 1 ? (
                <span aria-hidden className="absolute top-1/2 -right-3 z-10 hidden size-6 -translate-y-1/2 items-center justify-center rounded-full border bg-card text-muted-foreground @5xl:flex">
                  <ChevronRightIcon className="size-3.5" />
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
