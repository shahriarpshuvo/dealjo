"use client";

import { CheckIcon, SearchIcon, SendIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/app/page-header";
import { DoneButton } from "@/components/app/done-button";
import { DownloadIcon } from "lucide-react";
import { useDashboard } from "@/components/app/dashboard-store";
import { card, money, money0 } from "@/components/app/money-parts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Sheet, SheetDescription, SheetFooter, SheetHeader, SheetPanel, SheetPopup, SheetTitle } from "@/components/ui/sheet";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsList, TabsTab } from "@/components/ui/tabs";
import { branches, type CustomerStatus, customers, customerStatus, type DashCustomer } from "@/lib/dashboard-data";
import { cn } from "@/lib/utils";
import { customerCounts } from "@/lib/data-customers";
import { useDark } from "./use-dark";

type Filter = "all" | CustomerStatus;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "regular", label: "Regulars" },
  { id: "due", label: "Due" },
  { id: "drifting", label: "Drifting" },
  { id: "lost", label: "Lost" },
];

const statusBadge: Record<CustomerStatus, { label: string; variant: "success" | "warning" | "error" | "secondary"; text: string }> = {
  regular: { label: "Regular", variant: "success", text: "dark:text-success" },
  due: { label: "Due", variant: "warning", text: "dark:text-warning" },
  drifting: { label: "Drifting", variant: "error", text: "text-destructive" },
  lost: { label: "Lost", variant: "secondary", text: "" },
};

const today = new Date(2026, 10, 24);
const dateFmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" });

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

const days = (n: number) => `${n} ${n === 1 ? "day" : "days"}`;

function history(x: DashCustomer) {
  const avg = x.spend / x.visits;
  return Array.from({ length: Math.min(6, x.visits) }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - x.lastSeen - i * x.every);
    const amount = avg * (0.8 + ((i * 7 + x.visits) % 5) * 0.1);
    return { date: dateFmt.format(d), amount, item: i % 2 === 0 ? x.favourite : `${x.favourite} and a pastry` };
  });
}

function StatusBadge({ status }: { status: CustomerStatus }) {
  const s = statusBadge[status];
  return (
    <Badge className={s.text} variant={s.variant}>
      {s.label}
    </Badge>
  );
}

export function Customers() {
  const { branchId, branchName } = useDashboard();
  const dark = useDark();
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [sent, setSent] = useState<Record<string, boolean>>({});

  const inBranch = useMemo(
    () => customers.filter((x) => branchId === "all" || x.branch === branchId).map((x) => ({ ...x, status: customerStatus(x) })),
    [branchId],
  );

  const counts = customerCounts(branchId);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return inBranch
      .filter((x) => filter === "all" || x.status === filter)
      .filter((x) => !q || x.name.toLowerCase().includes(q) || x.favourite.toLowerCase().includes(q))
      .sort((a, b) => b.lastSeen / b.every - a.lastSeen / a.every);
  }, [inBranch, filter, query]);

  const open = inBranch.find((x) => x.id === openId);
  const atRisk = counts.due + counts.drifting;

  return (
    <>
      <PageHeader action={<DoneButton done="Exported" icon={DownloadIcon} label="Export" />} title="Customers">
        Everyone from your till, most at risk first. {counts.all} customers{branchId === "all" ? "" : ` at ${branchName}`},{" "}
        <span className="font-medium text-foreground">{atRisk} about to drift</span>.
      </PageHeader>

      <div className="flex flex-col gap-3 @3xl:flex-row @3xl:items-center @3xl:justify-between">
        <Tabs onValueChange={(v) => setFilter(v as Filter)} value={filter}>
          <div>
            <TabsList className="h-auto flex-wrap">
              {filters.map((f) => (
                <TabsTab key={f.id} value={f.id}>
                  {f.label}
                  <span className="text-muted-foreground tabular-nums">{counts[f.id]}</span>
                </TabsTab>
              ))}
            </TabsList>
          </div>
        </Tabs>
        <InputGroup className="@3xl:max-w-64">
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput aria-label="Search customers" onChange={(e) => setQuery(e.target.value)} placeholder="Search name or drink" value={query} />
        </InputGroup>
      </div>

      <div className={cn(card, "overflow-hidden")}>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="ps-4">Customer</TableHead>
              <TableHead className="hidden @2xl:table-cell">Visits every</TableHead>
              <TableHead className="hidden @lg:table-cell">Last seen</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden pe-4 text-end @4xl:table-cell">Spend this year</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((x) => (
              <TableRow
                className="cursor-pointer"
                key={x.id}
                onClick={() => setOpenId(x.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setOpenId(x.id);
                  }
                }}
                tabIndex={0}
              >
                <TableCell className="ps-4">
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-muted-foreground text-xs">{initials(x.name)}</span>
                    <div className="flex min-w-0 flex-col">
                      <span >{x.name}</span>
                      <span className="truncate text-muted-foreground text-xs">{x.favourite}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="hidden text-muted-foreground tabular-nums @2xl:table-cell">{days(x.every)}</TableCell>
                <TableCell className="hidden text-muted-foreground tabular-nums @lg:table-cell">{days(x.lastSeen)} ago</TableCell>
                <TableCell>
                  <StatusBadge status={x.status} />
                </TableCell>
                <TableCell className="hidden pe-4 text-end tabular-nums @4xl:table-cell">{money(x.spend)}</TableCell>
              </TableRow>
            ))}
            {rows.length === 0 ? (
              <TableRow>
                <TableCell className="py-10 text-center text-muted-foreground" colSpan={5}>
                  No customers match.
                </TableCell>
              </TableRow>
            ) : null}
          </TableBody>
        </Table>
        <p className="border-t px-4 py-3 text-muted-foreground text-xs">
          Showing {rows.length} of {filter === "all" ? counts.all : counts[filter]}, sorted by most overdue
        </p>
      </div>

      <Sheet onOpenChange={(o) => !o && setOpenId(null)} open={openId !== null}>
        <SheetPopup className={cn(dark && "dark")} side="right">
          {open ? (
            <>
              <SheetHeader>
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-muted-foreground text-sm">{initials(open.name)}</span>
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <SheetTitle>{open.name}</SheetTitle>
                    <SheetDescription>
                      {branches.find((b) => b.id === open.branch)?.name}, usually a {open.favourite.toLowerCase()}
                    </SheetDescription>
                  </div>
                </div>
              </SheetHeader>
              <SheetPanel className="flex flex-col gap-5">
                <div className="flex items-center gap-2">
                  <StatusBadge status={open.status} />
                  <span className="text-muted-foreground text-sm">
                    {open.status === "regular"
                      ? "On rhythm"
                      : `${Math.max(0, open.lastSeen - open.every)} days past their usual visit`}
                  </span>
                </div>
                <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border">
                  {[
                    ["Visits every", days(open.every)],
                    ["Last seen", `${days(open.lastSeen)} ago`],
                    ["Visits this year", String(open.visits)],
                    ["Spend this year", money0(open.spend)],
                  ].map(([k, v]) => (
                    <div className="flex flex-col gap-1 bg-card p-3" key={k}>
                      <dt className="text-muted-foreground text-xs">{k}</dt>
                      <dd className="font-heading text-lg tabular-nums">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="flex flex-col gap-2">
                  <h3 className="font-bold font-heading text-sm">Recent visits</h3>
                  <ul className="flex flex-col divide-y rounded-xl border">
                    {history(open).map((h) => (
                      <li className="flex items-center justify-between gap-3 px-3 py-2.5 text-sm" key={h.date}>
                        <div className="flex min-w-0 flex-col">
                          <span>{h.date}</span>
                          <span className="truncate text-muted-foreground text-xs">{h.item}</span>
                        </div>
                        <span className="tabular-nums">{money(h.amount)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SheetPanel>
              <SheetFooter>
                <Button
                  className="w-full"
                  disabled={sent[open.id]}
                  onClick={() => setSent((s) => ({ ...s, [open.id]: true }))}
                  variant={sent[open.id] ? "outline" : "default"}
                >
                  {sent[open.id] ? <CheckIcon /> : <SendIcon />}
                  {sent[open.id] ? "Win-back offer sent" : "Send win-back offer"}
                </Button>
              </SheetFooter>
            </>
          ) : null}
        </SheetPopup>
      </Sheet>
    </>
  );
}
