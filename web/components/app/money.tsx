"use client";

import { CheckIcon, SearchIcon, SendIcon, XIcon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { type PointerEvent, useId, useMemo, useRef, useState } from "react";
import { useDashboard } from "@/components/app/dashboard-store";
import { HeaderActions } from "@/components/app/header-slot";
import { card, easeOut, groupStyle, money, money0, Odometer, press, spring, Tween } from "@/components/app/money-parts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { type DashGoal, type DashReturn, type GroupId, goals, groups, shop } from "@/lib/dashboard-data";
import { cn } from "@/lib/utils";

function parseDate(iso: string) {
  return new Date(`${iso}T12:00:00`);
}
function daysBetween(a: string, b: string) {
  return Math.round((parseDate(b).getTime() - parseDate(a).getTime()) / 86_400_000);
}
function initials(name: string) {
  const words = name.replace(/[^A-Za-zÀ-ÿ\s]/g, "").split(/\s+/).filter(Boolean);
  return (words.length > 1 ? words[0][0] + words[1][0] : (words[0] ?? "?").slice(0, 2)).toUpperCase();
}
function seededNoise(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}
function history(id: string, end: number, days: number) {
  const seed = id.split("").reduce((s, c) => s + c.charCodeAt(0), 0);
  const steps = Array.from({ length: days - 1 }, (_, i) => 0.4 + seededNoise(seed + i) + (i % 7 === 5 ? 0.8 : 0));
  const sum = steps.reduce((s, v) => s + v, 0);
  const out = [0];
  for (const s of steps) out.push(out[out.length - 1] + (s / sum) * end);
  return out;
}

const lastMonthShare = 0.81;

function CustomerTile({ name, group }: { name: string; group: GroupId }) {
  const Icon = groupStyle[group].icon;
  return (
    <span className="relative shrink-0">
      <span aria-hidden className="flex size-9 items-center justify-center rounded-xl bg-muted text-[11px] text-foreground tracking-wide">
        {initials(name)}
      </span>
      <span
        aria-hidden
        className="absolute -right-1 -bottom-1 flex size-4 items-center justify-center rounded-full bg-card text-muted-foreground ring-2 ring-card"
      >
        <Icon className="size-2.5" />
      </span>
    </span>
  );
}

export function Money() {
  const { groupId, setGroupId, groups, nudges, returns, nudgeState, approve, broughtBack, drifting, smsUsed, scale, total, branchName } = useDashboard();
  const [focusCat, setFocusCat] = useState<GroupId | null>(null);
  const [filterCat, setFilterCat] = useState<GroupId | null>(null);
  const [query, setQuery] = useState("");
  const reduce = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const listRef = useRef<HTMLElement>(null);

  const today = shop.today;
  const monthName = parseDate(today).toLocaleDateString("en-US", { month: "long" });
  const lastMonthName = new Date(parseDate(today).getFullYear(), parseDate(today).getMonth() - 1, 1).toLocaleDateString("en-US", {
    month: "long",
  });
  const day = parseDate(today).getDate();
  const monthEnd = new Date(parseDate(today).getFullYear(), parseDate(today).getMonth() + 1, 0).getDate();
  const daysLeft = monthEnd - day;
  const firstName = shop.owner.split(" ")[0];

  const selected = groups.find((g) => g.id === groupId);
  const shown = selected ? selected.revenue : total;

  const series = useMemo(() => {
    if (selected) return history(selected.id, selected.revenue, day);
    const per = groups.map((g) => history(g.id, g.revenue, day));
    return per[0].map((_, i) => per.reduce((s, p) => s + p[i], 0));
  }, [selected, day]);
  const since = shown * (1 - lastMonthShare);

  const parts = groups.map((g) => ({ cat: g.id, value: g.revenue })).sort((a, b) => b.value - a.value);

  const openNudges = nudges.filter((n) => nudgeState[n.id] !== "sent");

  const pickCategory = (cat: GroupId) => {
    setFilterCat((c) => (c === cat ? null : cat));
    listRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const q = query.trim().toLowerCase();
  const visible = returns.filter(
    (x) =>
      (!filterCat || x.group === filterCat) &&
      (!selected || x.group === selected.id) &&
      (!q || x.customer.toLowerCase().includes(q) || x.automation.toLowerCase().includes(q)),
  );
  const dayGroups: { date: string; items: DashReturn[] }[] = [];
  for (const x of visible) {
    const g = dayGroups.at(-1);
    if (g && g.date === x.date) g.items.push(x);
    else dayGroups.push({ date: x.date, items: [x] });
  }
  const dayLabel = (iso: string) => {
    const d = daysBetween(iso, today);
    if (d === 0) return "Today";
    if (d === 1) return "Yesterday";
    return parseDate(iso).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  };

  const pills = [{ id: "all" as const, name: "All campaigns" }, ...groups.map((g) => ({ id: g.id, name: g.name }))];

  const balanceSection = (
    <section aria-label="Revenue brought back" className={cn(card, "order-1 overflow-hidden")}>
      <div className="flex flex-col gap-4 p-4 pb-0 @lg:p-5 @lg:pb-0">
        <div
          aria-label="Campaign"
          className="isolate flex flex-wrap gap-1"
          role="group"
        >
          {pills.map((p) => {
            const active = p.id === groupId;
            return (
              <button
                aria-pressed={active}
                className={cn(
                  "relative h-7 shrink-0 cursor-pointer rounded-full px-3 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  press,
                  active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                )}
                key={p.id}
                onClick={() => setGroupId(p.id)}
                type="button"
              >
                {active && (
                  <motion.span
                    className="absolute inset-0 -z-10 rounded-full bg-primary"
                    layoutId={`${uid}-pill`}
                    transition={reduce ? { duration: 0 } : spring}
                  />
                )}
                {p.name}
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
          <div className="flex flex-col gap-1.5">
            <span className="text-muted-foreground text-xs">
              {selected ? `${selected.name}, ${monthName}` : `Revenue brought back, ${branchName}`}
            </span>
            <span className="font-bold font-heading text-[2.5rem] tracking-tight @lg:text-5xl">
              <Odometer format={money0} value={shown} />
            </span>
          </div>
          <Badge className="mb-1.5 dark:text-success" size="lg" variant="success">
            <Tween format={(n) => `+${money0(n)}`} value={since} />
            <span className="font-normal opacity-80">vs {lastMonthName}</span>
          </Badge>
        </div>
      </div>
      <BalanceChart series={series} today={today} />
    </section>
  );

  const statsSection = (
    <section aria-label="This month" className="order-2 grid grid-cols-2 gap-4 @5xl:gap-5">
      <Stat label="Customers brought back" value={broughtBack} />
      <Stat label="About to drift away" value={drifting} />
    </section>
  );

  const spendingSection = (
    <section aria-labelledby={`${uid}-spend`} className={cn(card, "@container order-5 p-4 @lg:p-5")}>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-bold" id={`${uid}-spend`}>
          Where it came from
        </h3>
        <span className="text-muted-foreground text-xs">Tap a group to filter</span>
      </div>
      <div className="mt-4 flex flex-col items-center gap-5 @lg:flex-row @lg:items-center @lg:gap-6">
        <Donut focus={focusCat ?? filterCat} onFocus={setFocusCat} onPick={pickCategory} parts={parts} total={total} />
        <ul className="flex w-full min-w-0 flex-1 flex-col gap-0.5">
          {parts.map((s) => {
            const g = groups.find((x) => x.id === s.cat);
            const active = filterCat === s.cat;
            return (
              <li key={s.cat}>
                <button
                  aria-pressed={active}
                  className={cn(
                    "flex h-9 w-full cursor-pointer items-center gap-2.5 rounded-lg px-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    press,
                    active ? "bg-accent" : "hover:bg-accent/60",
                  )}
                  onBlur={() => setFocusCat(null)}
                  onClick={() => pickCategory(s.cat)}
                  onFocus={() => setFocusCat(s.cat)}
                  onPointerEnter={() => setFocusCat(s.cat)}
                  onPointerLeave={() => setFocusCat(null)}
                  type="button"
                >
                  <span className={cn("size-2 shrink-0 rounded-full", groupStyle[s.cat].dot)} />
                  <span className="flex-1">{g?.name}</span>
                  <span className="text-muted-foreground text-xs tabular-nums">{Math.round((s.value / total) * 100)}%</span>
                  <span className="w-[4.75rem] text-right tabular-nums">
                    <Tween format={money0} value={s.value} />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );

  const txSection = (
    <section aria-labelledby={`${uid}-tx`} className={cn(card, "order-6 scroll-mt-4 overflow-hidden")} ref={listRef}>
      <div className="flex flex-col gap-3 border-b p-4 @lg:flex-row @lg:items-center @lg:px-5">
        <div className="flex flex-1 items-center gap-2">
          <h3 className="font-bold" id={`${uid}-tx`}>
            Recent returns
          </h3>
          <AnimatePresence initial={false}>
            {filterCat && (
              <motion.button
                animate={{ opacity: 1, scale: 1 }}
                aria-label={`Remove ${groups.find((g) => g.id === filterCat)?.name} filter`}
                className={cn(
                  "relative flex h-6 cursor-pointer items-center gap-1.5 rounded-full border bg-background ps-2 pe-1.5 text-xs outline-none after:absolute after:-inset-y-1.5 after:inset-x-0 after:content-[''] focus-visible:ring-2 focus-visible:ring-ring",
                  press,
                )}
                exit={{ opacity: 0, scale: 0.95 }}
                initial={{ opacity: 0, scale: 0.95 }}
                onClick={() => setFilterCat(null)}
                transition={{ duration: 0.15, ease: easeOut }}
                type="button"
              >
                <span className={cn("size-1.5 rounded-full", groupStyle[filterCat].dot)} />
                {groups.find((g) => g.id === filterCat)?.short}
                <XIcon className="size-3 text-muted-foreground" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
        <InputGroup className="@lg:w-56">
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput
            aria-label="Search returns"
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search customers"
            type="search"
            value={query}
          />
        </InputGroup>
      </div>
      {dayGroups.length === 0 ? (
        <div className="flex flex-col items-center gap-2 px-6 py-12 text-center">
          <span className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <SearchIcon className="size-4" />
          </span>
          <p>Nothing matches</p>
          <p className="text-muted-foreground">Try another name, or clear the filter.</p>
          <Button
            className={cn("mt-1", press)}
            onClick={() => {
              setQuery("");
              setFilterCat(null);
            }}
            size="sm"
            variant="outline"
          >
            Clear search
          </Button>
        </div>
      ) : (
        <div className="flex flex-col pb-2">
          {dayGroups.map((g) => {
            const net = g.items.reduce((s, x) => s + x.amount, 0);
            return (
              <div key={g.date}>
                <div className="flex items-center justify-between px-4 pt-4 pb-1.5 text-muted-foreground text-xs @lg:px-5">
                  <span>{dayLabel(g.date)}</span>
                  <span className="tabular-nums">+{money(net)}</span>
                </div>
                <ul>
                  <AnimatePresence initial={false}>
                    {g.items.map((x) => (
                      <motion.li
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-3 px-4 py-2 @lg:px-5"
                        initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                        key={x.id}
                        layout={reduce ? false : "position"}
                        transition={spring}
                      >
                        {x.count ? (
                          <span className="relative shrink-0">
                            <span aria-hidden className="flex size-9 items-center justify-center rounded-xl bg-green text-black">
                              <SendIcon className="size-4" />
                            </span>
                          </span>
                        ) : (
                          <CustomerTile group={x.group} name={x.customer} />
                        )}
                        <div className="flex min-w-0 flex-1 flex-col">
                          <span>{x.customer}</span>
                          <span className="text-muted-foreground text-xs">
                            {x.note}, {x.time}
                          </span>
                        </div>
                        <span className="shrink-0 tabular-nums">{x.count ?? `+${money(x.amount)}`}</span>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );

  const goalsSection = (
    <section aria-labelledby={`${uid}-goals`} className={cn(card, "order-4 p-4 @lg:p-5")}>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-bold" id={`${uid}-goals`}>
          {monthName} goals
        </h3>
        <span className="text-muted-foreground text-xs">{daysLeft} days to go</span>
      </div>
      <ul className="-mx-2 mt-2 flex flex-col">
        {goals.map((g) => (
          <li key={g.id}>
            <GoalRow
              current={g.kind === "limit" ? smsUsed : scale(g.current)}
              goal={{ ...g, target: scale(g.target) }}
              onPick={() => pickCategory(g.group)}
              pace={day / monthEnd}
            />
          </li>
        ))}
      </ul>
      <p className="mt-2 flex items-center gap-1.5 text-muted-foreground text-xs">
        <span aria-hidden className="h-2.5 w-px bg-foreground/40" />
        Where you would be at an even pace
      </p>
    </section>
  );

  const nudgesSection = (
    <section aria-labelledby={`${uid}-nudges`} className={cn(card, "order-3 overflow-hidden")}>
      <div className="flex items-baseline justify-between gap-3 p-4 pb-2 @lg:px-5 @lg:pt-5">
        <h3 className="font-bold" id={`${uid}-nudges`}>
          Suggested nudges
        </h3>
        <span className="text-muted-foreground text-xs">
          {openNudges.length ? (
            <>
              <span className="text-foreground">{openNudges.length}</span> to approve
            </>
          ) : (
            "All approved"
          )}
        </span>
      </div>
      <ul className="flex flex-col pb-2">
        {nudges.map((n) => {
          const state = nudgeState[n.id];
          const d = daysBetween(today, n.send);
          const when = parseDate(n.send);
          return (
            <li
              className={cn("flex items-center gap-3 px-4 py-2.5 transition-opacity duration-200 @lg:px-5", state === "sent" && "opacity-60")}
              key={n.id}
            >
              <span className="flex w-10 shrink-0 flex-col items-center rounded-lg border bg-background py-1 leading-none">
                <span className="text-[10px] text-muted-foreground uppercase tracking-wide">
                  {when.toLocaleDateString("en-US", { month: "short" })}
                </span>
                <span className="mt-1 font-bold tabular-nums">{when.getDate()}</span>
              </span>
              <div className="flex min-w-0 flex-1 flex-col">
                <span>{n.name}</span>
                <span className="flex flex-wrap items-center gap-1 text-muted-foreground text-xs">
                  <span className={cn(n.primary && state !== "sent" && "text-warning-foreground dark:text-warning")}>
                    {state === "sent" ? "Sent today" : d === 0 ? "Ready now" : d === 1 ? "Tomorrow afternoon" : `In ${d} days`}
                  </span>
                </span>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                <span className="tabular-nums">{n.audience} people</span>
                <ApproveButton name={n.name} onApprove={() => approve(n)} state={state} />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );

  const primary = nudges.find((n) => n.primary);
  const primaryState = primary ? nudgeState[primary.id] : undefined;

  return (
    <>
      {primary ? (
        <HeaderActions>
          <Button disabled={Boolean(primaryState)} onClick={() => approve(primary)} size="sm">
            {primaryState === "sent" ? <CheckIcon /> : <SendIcon />}
            {primaryState === "sent" ? "Win-back sent" : primaryState === "sending" ? "Sending" : `Win back ${primary.audience}`}
          </Button>
        </HeaderActions>
      ) : null}
      <div className="flex flex-col gap-1">
        <h2 className="text-balance font-bold font-heading text-xl tracking-tight">Afternoon, {firstName}</h2>
        <p className="text-pretty text-muted-foreground">
          DealJo brings regulars back before they drift. This month:{" "}
          <span className="font-medium text-foreground">{broughtBack} customers back</span>,{" "}
          <span className="font-medium text-foreground">{money0(total)} spent</span>,{" "}
          <span className="text-foreground">
            <Tween format={(n) => `${Math.round(n)}`} value={drifting} /> about to drift
          </span>
          .
        </p>
      </div>

      <div className="flex flex-col gap-4 @5xl:grid @5xl:grid-cols-[minmax(0,1fr)_minmax(0,320px)] @5xl:items-start @5xl:gap-5">
        <div className="contents @5xl:flex @5xl:flex-col @5xl:gap-5">
          {balanceSection}
          {statsSection}
          {spendingSection}
          {txSection}
        </div>
        <div className="contents @5xl:flex @5xl:flex-col @5xl:gap-5">
          {nudgesSection}
          {goalsSection}
        </div>
      </div>
    </>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className={cn(card, "flex flex-col gap-1.5 p-4 @lg:p-5")}>
      <span className="text-muted-foreground text-xs">{label}</span>
      <span className="font-bold font-heading text-2xl tracking-tight">
        <Odometer format={(n) => `${n}`} value={value} />
      </span>
    </div>
  );
}

function ApproveButton({ state, onApprove, name }: { state?: "sending" | "sent"; onApprove: () => void; name: string }) {
  const reduce = useReducedMotion();
  return (
    <button
      aria-label={state === "sent" ? `${name} sent` : `Approve ${name}`}
      className={cn(
        "relative -my-1 flex h-6 min-w-16 cursor-pointer items-center justify-center overflow-hidden rounded-full px-2 text-xs outline-none after:absolute after:-inset-x-1 after:-inset-y-2 after:content-[''] focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default",
        press,
        state === "sent" ? "text-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80",
      )}
      disabled={Boolean(state)}
      onClick={onApprove}
      type="button"
    >
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          className="flex items-center gap-1"
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, filter: "blur(2px)" }}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6, filter: "blur(2px)" }}
          key={state ?? "idle"}
          transition={{ duration: 0.18, ease: easeOut }}
        >
          {state === "sent" ? (
            <>
              <CheckIcon className="size-3" /> Sent
            </>
          ) : state === "sending" ? (
            <span aria-hidden className="flex gap-0.5">
              {[0, 1, 2].map((i) => (
                <motion.span
                  animate={reduce ? undefined : { opacity: [0.3, 1, 0.3] }}
                  className="size-1 rounded-full bg-current"
                  key={i}
                  transition={{ duration: 0.8, repeat: Number.POSITIVE_INFINITY, delay: i * 0.12, ease: "linear" }}
                />
              ))}
            </span>
          ) : (
            "Approve"
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

function BalanceChart({ series, today }: { series: number[]; today: string }) {
  const reduce = useReducedMotion();
  const gid = `bal-${useId().replace(/:/g, "")}`;
  const [hover, setHover] = useState<number | null>(null);
  const W = 600;
  const H = 120;
  const pad = 10;
  const min = Math.min(...series);
  const max = Math.max(...series);
  const span = max - min || 1;
  const x = (i: number) => (i / (series.length - 1)) * W;
  const y = (v: number) => pad + (1 - (v - min) / span) * (H - pad - 30);
  const line = series
    .map((v, i) => {
      const px = x(i).toFixed(1);
      const py = y(v).toFixed(1);
      if (!i) return `M${px} ${py}`;
      const cx = ((x(i - 1) + x(i)) / 2).toFixed(1);
      return `C${cx} ${y(series[i - 1]).toFixed(1)} ${cx} ${py} ${px} ${py}`;
    })
    .join(" ");
  const area = `${line} L${W} ${H} L0 ${H} Z`;

  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const i = Math.round(((e.clientX - r.left) / r.width) * (series.length - 1));
    setHover(Math.max(0, Math.min(series.length - 1, i)));
  };
  const dateFor = (i: number) => {
    const d = new Date(`${today}T12:00:00`);
    d.setDate(d.getDate() - (series.length - 1 - i));
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };
  const morph = reduce ? { duration: 0 } : { duration: 0.45, ease: easeOut };
  const hi = hover ?? null;

  return (
    <div className="relative mt-4 h-36 text-foreground">
      <svg
        aria-label="Revenue brought back so far this month"
        className="absolute inset-0 size-full touch-pan-y overflow-visible"
        onPointerLeave={() => setHover(null)}
        onPointerMove={onMove}
        preserveAspectRatio="none"
        role="img"
        viewBox={`0 0 ${W} ${H}`}
      >
        <defs>
          <linearGradient id={gid} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.1" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path animate={{ d: area }} fill={`url(#${gid})`} initial={false} transition={morph} />
        <motion.path
          animate={{ d: line }}
          fill="none"
          initial={false}
          stroke="currentColor"
          strokeLinejoin="round"
          strokeOpacity={0.8}
          strokeWidth={1.75}
          transition={morph}
          vectorEffect="non-scaling-stroke"
        />
        {hi !== null && (
          <line
            stroke="currentColor"
            strokeDasharray="3 3"
            strokeOpacity={0.3}
            vectorEffect="non-scaling-stroke"
            x1={x(hi)}
            x2={x(hi)}
            y1={0}
            y2={H}
          />
        )}
      </svg>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-4 bottom-2 flex justify-between text-[11px] text-muted-foreground tabular-nums @lg:inset-x-5"
      >
        <span>{dateFor(0)}</span>
        <span>{dateFor(Math.floor((series.length - 1) / 2))}</span>
        <span>Today</span>
      </div>
      {hi !== null && (
        <>
          <span
            aria-hidden
            className="pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground ring-2 ring-card"
            style={{ left: `${(hi / (series.length - 1)) * 100}%`, top: `${(y(series[hi]) / H) * 100}%` }}
          />
          <span
            className="pointer-events-none absolute top-1 rounded-md border bg-popover px-2 py-1 text-xs shadow-xs/5"
            style={{ left: `clamp(0.5rem, calc(${(hi / (series.length - 1)) * 100}% - 3.5rem), calc(100% - 7.5rem))` }}
          >
            <span className="text-muted-foreground">{dateFor(hi)}</span>{" "}
            <span className="tabular-nums">{money0(series[hi])}</span>
          </span>
        </>
      )}
    </div>
  );
}

function Donut({
  parts,
  total,
  focus,
  onFocus,
  onPick,
}: {
  parts: { cat: GroupId; value: number }[];
  total: number;
  focus: GroupId | null;
  onFocus: (c: GroupId | null) => void;
  onPick: (c: GroupId) => void;
}) {
  const reduce = useReducedMotion();
  const gap = 1.4;
  let start = 0;
  const focused = parts.find((p) => p.cat === focus);
  return (
    <div className="relative size-40 shrink-0">
      <svg aria-hidden className="size-full -rotate-90" viewBox="0 0 120 120">
        <circle className="stroke-muted" cx="60" cy="60" fill="none" r="48" strokeWidth="14" />
        {parts.map((p) => {
          const pct = (p.value / (total || 1)) * 100;
          const dash = Math.max(pct - gap, 0.5);
          const offset = -start;
          start += pct;
          return (
            <motion.circle
              animate={{ strokeDasharray: `${dash} ${100 - dash}`, strokeDashoffset: offset, opacity: !focus || focus === p.cat ? 1 : 0.3 }}
              className={cn("cursor-pointer", groupStyle[p.cat].stroke)}
              cx="60"
              cy="60"
              fill="none"
              initial={false}
              key={p.cat}
              onClick={() => onPick(p.cat)}
              onPointerEnter={() => onFocus(p.cat)}
              onPointerLeave={() => onFocus(null)}
              pathLength={100}
              r="48"
              strokeWidth="14"
              style={{ pointerEvents: "stroke" }}
              transition={reduce ? { duration: 0 } : { duration: 0.35, ease: easeOut }}
            />
          );
        })}
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-muted-foreground text-xs">{focused ? groups.find((g) => g.id === focused.cat)?.short : "Brought back"}</span>
        <span className="font-bold font-heading text-lg tracking-tight">
          <Tween format={money0} value={focused ? focused.value : total} />
        </span>
      </div>
    </div>
  );
}

function GoalRow({ goal, current, pace, onPick }: { goal: DashGoal; current: number; pace: number; onPick: () => void }) {
  const reduce = useReducedMotion();
  const s = groupStyle[goal.group];
  const ratio = current / goal.target;
  const left = goal.target - current;
  const over = goal.kind === "limit" && ratio > 1;
  const warn = goal.kind === "limit" ? !over && ratio > pace + 0.08 : ratio < pace - 0.08;
  const status =
    goal.kind === "limit"
      ? over
        ? `${-left} ${goal.unit} over`
        : warn
          ? `${left} left, using fast`
          : `${left} ${goal.unit} left`
      : left <= 0
        ? "Goal reached"
        : warn
          ? `${left} to go, behind pace`
          : `${left} to go, on pace`;
  return (
    <button
      aria-label={`${goal.label}: ${current} of ${goal.target}, ${status}`}
      className={cn(
        "flex w-full cursor-pointer items-center gap-3 rounded-xl px-2 py-2.5 text-left outline-none hover:bg-accent/60 focus-visible:ring-2 focus-visible:ring-ring",
        press,
      )}
      onClick={onPick}
      type="button"
    >
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
        <s.icon aria-hidden className="size-4" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-2">
        <span className="flex items-baseline justify-between gap-2">
          <span>{goal.label}</span>
          <span className="shrink-0 text-xs tabular-nums">
            <span className="text-foreground">
              <Tween format={(n) => `${Math.round(n)}`} value={current} />
            </span>
            <span className="text-muted-foreground"> of {goal.target}</span>
          </span>
        </span>
        <span className="relative h-1.5 rounded-full bg-muted">
          <motion.span
            animate={{ scaleX: Math.min(ratio, 1) }}
            className={cn("absolute inset-0 origin-left rounded-full", over ? "bg-destructive" : warn ? "bg-warning" : s.dot)}
            initial={false}
            transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 160, damping: 26 }}
          />
          <span aria-hidden className="absolute -top-1 -bottom-1 w-px bg-foreground/40" style={{ left: `${pace * 100}%` }} />
        </span>
        <span
          className={cn(
            "text-xs tabular-nums",
            over ? "text-destructive-foreground" : warn ? "text-warning-foreground dark:text-warning" : "text-muted-foreground",
          )}
        >
          {status}
        </span>
      </span>
    </button>
  );
}
