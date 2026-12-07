"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ActivityIcon, CakeIcon, ChartNoAxesColumnIcon, ChevronDownIcon, ClockIcon, CloudRainIcon, CrownIcon, FileTextIcon, HandIcon, type LucideIcon, MailIcon, MessageSquareIcon, PackageIcon, RefreshCwIcon, RotateCcwIcon, ShieldCheckIcon, ShoppingBagIcon, StarIcon, UserIcon, UsersIcon } from "lucide-react";
import { useState } from "react";
import { card, easeOut } from "@/components/app/money-parts";
import { useDashboard } from "@/components/app/dashboard-store";
import { PageHeader } from "@/components/app/page-header";
import { DoneButton } from "@/components/app/done-button";
import { PlayIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { messagesThisMonth } from "@/lib/dashboard-data";
import { type Automation, automations as seed, type Channel, firesOf, groupOrder, type Part, type Slot } from "@/lib/data-automations";
import { cn } from "@/lib/utils";
import { useDark } from "./use-dark";

const icons: Record<string, LucideIcon> = {
  rhythm: ActivityIcon,
  nudge: HandIcon,
  winback: RotateCcwIcon,
  clock: ClockIcon,
  shield: ShieldCheckIcon,
  rain: CloudRainIcon,
  refill: RefreshCwIcon,
  upsell: ShoppingBagIcon,
  preorder: CakeIcon,
  review: StarIcon,
  referral: UsersIcon,
  vip: CrownIcon,
  results: ChartNoAxesColumnIcon,
  brief: FileTextIcon,
};

const channels: Channel[] = ["SMS", "Email"];
const channelLabel: Record<Channel, string> = { SMS: "SMS", Email: "Email", Owner: "To you" };
const channelIcon: Record<Channel, LucideIcon> = { SMS: MessageSquareIcon, Email: MailIcon, Owner: UserIcon };
const days = 24;

function sentence(parts: Part[]) {
  return parts.map((p) => (typeof p === "string" ? p : p.kind === "number" ? `${p.value}${p.suffix === "%" ? "%" : ` ${p.suffix ?? ""}`}`.trim() : p.value)).join(" ");
}

function split(rules: Automation[], total: number, of: number) {
  const out = new Map<string, number>();
  if (of === 0) return out;
  const raw = rules.map((r) => ({ id: r.id, v: (r.firedThisMonth * total) / of }));
  raw.forEach((r) => out.set(r.id, Math.floor(r.v)));
  let left = total - raw.reduce((t, r) => t + Math.floor(r.v), 0);
  [...raw].sort((x, y) => (y.v % 1) - (x.v % 1)).forEach((r) => {
    if (left > 0) {
      out.set(r.id, (out.get(r.id) ?? 0) + 1);
      left -= 1;
    }
  });
  return out;
}

export function Automations() {
  const { scale, branchName, branchId } = useDashboard();
  const [rules, setRules] = useState<Automation[]>(seed);
  const [open, setOpen] = useState<string | null>(null);

  const update = (id: string, patch: Partial<Automation>) => setRules((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const running = rules.filter((r) => r.enabled).length;
  const counts = new Map<string, number>();
  for (const ch of ["SMS", "Email"] as const) {
    const all = seed.filter((r) => r.channel === ch);
    const base = all.reduce((t, r) => t + r.firedThisMonth, 0);
    const target = scale(ch === "SMS" ? messagesThisMonth.texts : messagesThisMonth.emails);
    split(all, target, base).forEach((v, k) => counts.set(k, v));
  }
  for (const r of seed) if (r.channel === "Owner") counts.set(r.id, r.firedThisMonth);
  const sentBy = (ch: Channel) => rules.filter((r) => r.enabled && r.channel === ch).reduce((t, r) => t + (counts.get(r.id) ?? 0), 0);

  return (
    <>
      <PageHeader action={<DoneButton done="All rules OK" icon={PlayIcon} label="Test rules" />} title="Automations">
        Rules that nudge the right customer at the right moment, on their own.{" "}
        <span className="font-medium text-foreground">
          {running} of {rules.length} running
        </span>
        , {sentBy("SMS")} texts and {sentBy("Email")} emails this month{branchId === "all" ? "" : ` at ${branchName}`}.
      </PageHeader>
      {groupOrder.map((g) => (
        <section className="flex flex-col gap-2.5" key={g}>
          <h3 className="font-bold font-heading text-sm">{g}</h3>
          <ul className="flex flex-col gap-3">
            {rules
              .filter((r) => r.group === g)
              .map((rule) => (
                <RuleItem
                  fired={rule.enabled ? (counts.get(rule.id) ?? 0) : 0}
                  key={rule.id}
                  onChange={(patch) => update(rule.id, patch)}
                  onToggleOpen={() => setOpen((o) => (o === rule.id ? null : rule.id))}
                  open={open === rule.id}
                  rule={rule}
                />
              ))}
          </ul>
        </section>
      ))}
    </>
  );
}

function RuleItem({
  rule,
  fired,
  open,
  onToggleOpen,
  onChange,
}: {
  rule: Automation;
  fired: number;
  open: boolean;
  onToggleOpen: () => void;
  onChange: (patch: Partial<Automation>) => void;
}) {
  const reduce = useReducedMotion();
  const Icon = icons[rule.icon];
  const ChannelIcon = channelIcon[rule.channel];
  const text = `${sentence(rule.when)}, ${sentence(rule.then)}`;

  return (
    <li className={cn(card, "overflow-hidden text-sm")}>
      <div className="flex items-start gap-3 px-4 py-3.5">
        <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
          <Icon className="size-4" />
        </span>
        <button
          aria-controls={`rule-${rule.id}`}
          aria-expanded={open}
          className="-my-1 min-w-0 flex-1 rounded-md py-1 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={onToggleOpen}
          type="button"
        >
          <span className={cn("block text-pretty transition-opacity duration-200", !rule.enabled && "opacity-56")}>{text}</span>
          <span className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground text-xs tabular-nums">
            <Badge size="sm" variant="outline">
              <ChannelIcon />
              {channelLabel[rule.channel]}
            </Badge>
            <span>
              {rule.enabled ? `Fired ${fired} ${fired === 1 ? "time" : "times"} this month` : "Off"}
            </span>
            <span>Last fired {rule.lastFired.replace(/^(Today|Yesterday)/, (m) => m.toLowerCase())}</span>
            <ChevronDownIcon className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")} />
          </span>
        </button>
        <Switch aria-label={`${rule.name} enabled`} checked={rule.enabled} className="mt-1.5" onCheckedChange={(enabled) => onChange({ enabled })} />
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            animate={{ height: "auto", opacity: 1 }}
            className="overflow-hidden"
            exit={{ height: 0, opacity: 0 }}
            id={`rule-${rule.id}`}
            initial={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.22, ease: easeOut }}
          >
            <Editor onChange={onChange} rule={rule} />
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

function Editor({ rule, onChange }: { rule: Automation; onChange: (patch: Partial<Automation>) => void }) {
  const dark = useDark();
  const setSlot = (side: "when" | "then", key: string, value: number | string) =>
    onChange({ [side]: rule[side].map((p) => (typeof p !== "string" && p.key === key ? ({ ...p, value } as Slot) : p)) });

  return (
    <div className="border-t">
      <div className={cn("flex flex-col gap-3 px-4 pt-3 pb-4 transition-opacity duration-200", !rule.enabled && "opacity-56")}>
        <Line dark={dark} onSlot={(k, v) => setSlot("when", k, v)} parts={rule.when} />
        <Line dark={dark} onSlot={(k, v) => setSlot("then", k, v)} parts={rule.then} />
        {rule.channel !== "Owner" && (<div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
          <span>Send by</span>
          <Select items={channels.map((c) => ({ value: c, label: c }))} onValueChange={(v) => v && onChange({ channel: v as Channel })} value={rule.channel}>
            <SelectTrigger aria-label="Channel" className="w-auto min-w-0" size="sm">
              <SelectValue />
            </SelectTrigger>
            <SelectPopup className={cn(dark && "dark")}>
              {channels.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectPopup>
          </Select>
        </div>)}
      </div>
      <Timeline rule={rule} />
    </div>
  );
}

function Line({ parts, onSlot, dark }: { parts: Part[]; onSlot: (key: string, value: number | string) => void; dark: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-x-1.5 gap-y-2 leading-8">
      {parts.map((p, i) =>
        typeof p === "string" ? (
          <span key={i}>{p}</span>
        ) : p.kind === "number" ? (
          <NumberSlot key={p.key} onChange={(v) => onSlot(p.key, v)} slot={p} />
        ) : (
          <Select items={p.options.map((o) => ({ value: o, label: o }))} key={p.key} onValueChange={(v) => v && onSlot(p.key, v)} value={p.value}>
            <SelectTrigger aria-label={p.label} className="w-auto min-w-0" size="sm">
              <SelectValue />
            </SelectTrigger>
            <SelectPopup className={cn(dark && "dark")}>
              {p.options.map((o) => (
                <SelectItem key={o} value={o}>
                  {o}
                </SelectItem>
              ))}
            </SelectPopup>
          </Select>
        ),
      )}
    </div>
  );
}

function NumberSlot({ slot, onChange }: { slot: Extract<Slot, { kind: "number" }>; onChange: (value: number) => void }) {
  const [draft, setDraft] = useState<string | null>(null);
  const n = draft === null ? slot.value : Number(draft);
  const invalid = draft !== null && (draft.trim() === "" || Number.isNaN(n) || n < slot.min || n > slot.max);
  return (
    <span className="inline-flex flex-col">
      <span className="relative inline-flex w-24">
        <Input
          aria-invalid={invalid || undefined}
          aria-label={slot.label}
          className="tabular-nums [&_input]:pe-11"
          inputMode="numeric"
          onBlur={() => setDraft(null)}
          onChange={(e) => {
            setDraft(e.target.value);
            const v = Number(e.target.value);
            if (e.target.value.trim() !== "" && !Number.isNaN(v) && v >= slot.min && v <= slot.max) onChange(v);
          }}
          onFocus={() => setDraft(String(slot.value))}
          size="sm"
          value={draft ?? String(slot.value)}
        />
        {slot.suffix && <span className="pointer-events-none absolute inset-y-0 end-2.5 flex items-center text-muted-foreground text-xs">{slot.suffix}</span>}
      </span>
      {invalid && (
        <span className="text-destructive-foreground text-xs leading-5">
          Use {slot.min} to {slot.max}
        </span>
      )}
    </span>
  );
}

function Timeline({ rule }: { rule: Automation }) {
  const reduce = useReducedMotion();
  const fires = firesOf(rule);
  const recent = [...fires].reverse().slice(0, 5);
  return (
    <div className="border-t bg-muted/32 px-4 pt-3 pb-3.5 dark:bg-muted/16">
      <div className="flex items-baseline justify-between gap-3">
        <h4 className="text-xs">{fires.length === 0 ? "Quiet this month" : `Sent on ${fires.length} of ${days} days this month`}</h4>
      </div>
      <div aria-hidden className="relative mt-3 mb-1 h-8">
        <div className="absolute inset-x-0 top-1/2 h-px bg-border" />
        {Array.from({ length: 4 }, (_, w) => (
          <span className="absolute top-1/2 h-2 w-px -translate-y-1/2 bg-border" key={w} style={{ left: `${((w * 7) / days) * 100}%` }} />
        ))}
        {fires.map((f, i) => (
          <motion.span
            animate={{ scale: rule.enabled ? 1 : 0.6, opacity: rule.enabled ? 1 : 0.6 }}
            className={cn("absolute top-1/2 -mt-1.5 -ml-1.5 size-3 rounded-full border-2 border-card", rule.enabled ? "bg-primary" : "bg-muted-foreground/48")}
            initial={false}
            key={i}
            style={{ left: `${((f.day - 0.5) / days) * 100}%` }}
            transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.3, bounce: 0.2 }}
          />
        ))}
      </div>
      <div className="flex justify-between text-muted-foreground text-xs tabular-nums">
        <span>Nov 1</span>
        <span>Today</span>
      </div>
      {recent.length > 0 ? (
        <ul aria-label="Recent sends" className="mt-2.5 flex flex-col gap-0.5">
          {recent.map((f, i) => (
            <li className="flex h-7 items-center gap-2 text-xs" key={i}>
              <span className="size-1.5 shrink-0 rounded-full bg-green" />
              <span className="w-14 shrink-0 text-muted-foreground tabular-nums">{f.at}</span>
              <span className="min-w-0 flex-1">{f.customer}</span>
              <span className="shrink-0 text-muted-foreground">{channelLabel[rule.channel]}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2.5 text-muted-foreground text-xs">Nobody has crossed this line in November.</p>
      )}
    </div>
  );
}
