"use client";

import { CheckIcon, DownloadIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import {
  type PointerEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { useDashboard } from "@/components/app/dashboard-store";
import {
  card,
  easeOut,
  money0,
  Odometer,
  Tween,
} from "@/components/app/money-parts";
import { PageHeader } from "@/components/app/page-header";
import {
  type RowStatus,
  type SparklineRow,
  SparklineTable,
} from "@/components/app/reports/sparkline-table";
import { Button } from "@/components/ui/button";
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control";
import { type BranchId, branches, groupCustomers, groups } from "@/lib/dashboard-data";
import { groupShape, history, periods, type ReportPeriod, repeatRate, visitGap } from "@/lib/data-reports";
import { cn } from "@/lib/utils";

const statusOf = (series: number[]): RowStatus => {
  const last = series[series.length - 1];
  const prev = series[series.length - 2];
  const d = (last - prev) / prev;
  return d > 0.05 ? "growing" : d < -0.02 ? "slipping" : "steady";
};

const split = (n: number, id: BranchId) => {
  const parts = branches.map((b) => Math.round(n * b.share));
  parts[parts.length - 1] = n - parts.slice(0, -1).reduce((s, x) => s + x, 0);
  return parts[branches.findIndex((b) => b.id === id)];
};

export function Reports() {
  const { scale, branchId } = useDashboard();
  const [period, setPeriod] = useState<ReportPeriod>("6m");
  const [view, setView] = useState<"campaigns" | "branches">("campaigns");
  const [pdf, setPdf] = useState<"idle" | "working" | "done">("idle");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const months = history[period];
  const count = months.length;
  const labels = months.map((m) => m.label);
  const at = (n: number) => (branchId === "all" ? n : split(n, branchId));
  const revenue = months.map((m) => at(m.revenue));
  const customers = months.map((m) => at(m.customers));
  const totalRevenue = revenue.reduce((s, n) => s + n, 0);
  const totalCustomers = customers.reduce((s, n) => s + n, 0);

  const campaignRows: SparklineRow[] = groups.map((g) => {
    const shape = groupShape[g.id].slice(-count);
    const series = shape.map((f) => Math.round(scale(g.revenue) * f));
    return {
      id: g.id,
      name: g.name,
      series,
      previous: series[series.length - 2],
      customers: scale(groupCustomers[g.id]),
      status: statusOf(series),
    };
  });
  const branchRows: SparklineRow[] = branches
    .filter((b) => branchId === "all" || b.id === branchId)
    .map((b) => {
      const series = months.map((m) => split(m.revenue, b.id));
      return {
        id: b.id,
        name: b.name,
        series,
        previous: series[series.length - 2],
        customers: b.broughtBack,
        status: statusOf(series),
      };
    });

  const download = () => {
    if (pdf !== "idle") return;
    setPdf("working");
    timers.current.push(setTimeout(() => setPdf("done"), 900));
    timers.current.push(setTimeout(() => setPdf("idle"), 2900));
  };

  return (
    <>
      <PageHeader
        action={
          <Button
            disabled={pdf === "working"}
            onClick={download}
            size="sm"
            variant="outline"
          >
            {pdf === "done" ? <CheckIcon /> : <DownloadIcon />}
            {pdf === "working"
              ? "Preparing"
              : pdf === "done"
                ? "Downloaded"
                : "Download PDF"}
          </Button>
        }
        title="Reports"
      >
        Proof DealJo pays for itself, month by month. This month:{" "}
        <span className="font-medium text-foreground">
          {money0(revenue[revenue.length - 1] ?? 0)} from {customers[customers.length - 1] ?? 0} customers
        </span>
        .
      </PageHeader>

      <div>
        <SegmentedControl aria-label="Report period">
          {periods.map((p) => (
            <SegmentedControlItem
              aria-pressed={period === p.id}
              data-pressed={period === p.id ? "" : undefined}
              key={p.id}
              onClick={() => setPeriod(p.id)}
            >
              {p.label}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>

      <section
        aria-label="Summary"
        className="grid grid-cols-2 gap-4 @4xl:grid-cols-4 @5xl:gap-5"
      >
        <Stat
          label="Repeat visit rate"
          value={
            <Odometer format={(n) => `${n}%`} value={repeatRate[period]} />
          }
        />
        <Stat
          label="Revenue brought back"
          value={<Tween format={money0} value={totalRevenue} />}
        />
        <Stat
          label="Customers brought back"
          value={<Odometer format={(n) => `${n}`} value={totalCustomers} />}
        />
        <Stat
          label="Average visit gap"
          value={
            <Tween
              format={(n) => `${n.toFixed(1)} days`}
              value={visitGap[period]}
            />
          }
        />
      </section>

      <section
        aria-label="Revenue brought back by month"
        className={cn(card, "p-4 @lg:p-5")}
      >
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-bold">Revenue brought back</h3>
          <span className="text-muted-foreground text-xs">By month</span>
        </div>
        <MonthChart labels={labels} series={revenue} />
      </section>

      <SparklineTable
        action={
          <SegmentedControl aria-label="Group rows by" size="sm">
            {(["campaigns", "branches"] as const).map((v) => (
              <SegmentedControlItem
                aria-pressed={view === v}
                data-pressed={view === v ? "" : undefined}
                key={v}
                onClick={() => setView(v)}
              >
                {v === "campaigns" ? "Campaigns" : "Branches"}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        }
        caption="Revenue this month, change vs last month"
        key={`${view}-${period}-${branchId}`}
        nameLabel={view === "campaigns" ? "Campaign group" : "Branch"}
        pointLabels={labels}
        rows={view === "campaigns" ? campaignRows : branchRows}
        title={view === "campaigns" ? "By campaign group" : "By branch"}
      />
    </>
  );
}

function Stat({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className={cn(card, "flex min-w-0 flex-col gap-1.5 p-4 @lg:p-5")}>
      <span className="text-muted-foreground text-xs">{label}</span>
      <span className="font-bold font-heading text-2xl tracking-tight">
        {value}
      </span>
    </div>
  );
}

function MonthChart({
  series,
  labels,
}: {
  series: number[];
  labels: string[];
}) {
  const reduce = useReducedMotion();
  const gid = `rep-${useId().replace(/:/g, "")}`;
  const [hover, setHover] = useState<number | null>(null);
  const W = 600;
  const H = 160;
  const pad = 14;
  const max = Math.max(...series);
  const min = Math.min(...series) * 0.8;
  const x = (i: number) => (i / (series.length - 1)) * W;
  const y = (v: number) =>
    pad + (1 - (v - min) / (max - min || 1)) * (H - pad - 8);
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
    const i = Math.round(
      ((e.clientX - r.left) / r.width) * (series.length - 1),
    );
    setHover(Math.max(0, Math.min(series.length - 1, i)));
  };
  const morph = reduce ? { duration: 0 } : { duration: 0.45, ease: easeOut };
  const at = hover ?? series.length - 1;

  return (
    <div className="mt-4">
      <div className="mb-3 flex items-baseline gap-2">
        <span className="font-bold font-heading text-2xl tracking-tight">
          <Tween format={money0} value={series[at]} />
        </span>
        <span className="text-muted-foreground text-xs">{labels[at]}</span>
      </div>
      <div className="relative h-40 text-foreground">
        <svg
          aria-label="Revenue brought back by month"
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
          <motion.path
            animate={{ d: area }}
            fill={`url(#${gid})`}
            initial={false}
            transition={morph}
          />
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
          {hover !== null && (
            <line
              stroke="currentColor"
              strokeOpacity={0.2}
              vectorEffect="non-scaling-stroke"
              x1={x(at)}
              x2={x(at)}
              y1={0}
              y2={H}
            />
          )}
        </svg>
        <span
          className="pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card bg-foreground transition-[left,top] duration-150"
          style={{
            left: `${(at / (series.length - 1)) * 100}%`,
            top: `${(y(series[at]) / H) * 100}%`,
          }}
        />
      </div>
      <div className="mt-2 flex justify-between text-muted-foreground text-xs">
        {labels.map((l, i) => (
          <span className={cn(i === at && "text-foreground")} key={l}>
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}
