"use client";

import { CheckIcon, CreditCardIcon, DownloadIcon } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useId, useState } from "react";
import { useDashboard } from "@/components/app/dashboard-store";
import { easeOut, press } from "@/components/app/money-parts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { cycleDaysLeft, invoices, paymentCard, plans, renewsOn, smsOverage, type UsageItem } from "@/lib/data-settings";
import { cn } from "@/lib/utils";
import { Collapse, formatCents, formatInt, formatMoney, RollingNumber, Row, Rows, Section, settingsSpring, Swap, TableHeadRow, useReduce } from "./parts";

function UsageRow({ item, shown }: { item: UsageItem; shown: boolean }) {
  const reduce = useReduce();
  const pct = Math.min(100, (item.used / item.limit) * 100);
  const projPct = item.projected ? Math.min(100, (item.projected / item.limit) * 100) : 0;
  const over = (item.projected ?? 0) > item.limit;
  const fill = { duration: reduce ? 0 : 0.6, ease: easeOut };
  return (
    <div className="flex flex-col gap-2.5 px-4 py-3.5">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm">{item.label}</span>
        <span className="text-sm tabular-nums">
          <RollingNumber value={shown ? item.used : 0} />
          <span className="text-muted-foreground"> / {item.limit.toLocaleString("en-US")}</span>
        </span>
      </div>
      <div
        aria-label={item.label}
        aria-valuemax={item.limit}
        aria-valuemin={0}
        aria-valuenow={item.used}
        className="relative h-1.5 overflow-hidden rounded-full bg-muted"
        role="meter"
      >
        {projPct > pct && (
          <motion.div
            animate={{ scaleX: shown ? 1 : 0 }}
            className={cn("absolute inset-y-0 left-0 origin-left rounded-full", over ? "bg-warning/32" : "bg-foreground/12")}
            initial={false}
            style={{ width: `${projPct}%` }}
            transition={{ ...fill, delay: reduce ? 0 : 0.15 }}
          />
        )}
        <motion.div
          animate={{ scaleX: shown ? 1 : 0 }}
          className={cn("absolute inset-y-0 left-0 origin-left rounded-full", pct >= 100 ? "bg-warning" : "bg-primary")}
          initial={false}
          style={{ width: `${pct}%` }}
          transition={fill}
        />
      </div>
    </div>
  );
}

export function BillingPanel({
  active,
  planId,
  setPlanId,
  usage,
}: {
  active: boolean;
  planId: string;
  setPlanId: (id: string) => void;
  usage: UsageItem[];
}) {
  const { branchId, branchName } = useDashboard();
  const [picking, setPicking] = useState(false);
  const [choice, setChoice] = useState(planId);
  const [switching, setSwitching] = useState(false);
  const [switched, setSwitched] = useState<string | null>(null);
  const [hasOpened, setHasOpened] = useState(active);
  const reduce = useReduce();
  const pickerId = useId();
  const plan = plans.find((p) => p.id === planId) ?? plans[0];
  const sms = usage.find((u) => u.projected !== undefined);
  const overSms = sms?.projected ? Math.max(0, sms.projected - sms.limit) : 0;

  useEffect(() => {
    if (active) setHasOpened(true);
  }, [active]);

  useEffect(() => {
    if (!switching) return;
    const t = setTimeout(() => {
      setPlanId(choice);
      setSwitching(false);
      setPicking(false);
      setSwitched(plans.find((p) => p.id === choice)?.name ?? null);
    }, 650);
    return () => clearTimeout(t);
  }, [switching, choice, setPlanId]);

  useEffect(() => {
    if (!switched) return;
    const t = setTimeout(() => setSwitched(null), 2800);
    return () => clearTimeout(t);
  }, [switched]);

  return (
    <>
      <Section title="Plan">
        <Rows>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 px-4 py-4">
            <div className="min-w-0 flex-1 basis-44">
              <p className="flex items-center gap-2">
                <span className="font-bold font-heading text-base tracking-tight">{plan.name}</span>
                <Badge size="sm" variant="secondary">
                  Current
                </Badge>
              </p>
              <p className="mt-0.5 text-muted-foreground text-xs">
                <RollingNumber format={formatMoney} value={plan.price} /> a month, {plan.blurb.charAt(0).toLowerCase() + plan.blurb.slice(1)}
              </p>
            </div>
            {!picking && (
              <Button
                className={press}
                onClick={() => {
                  setChoice(plans[Math.min(plans.length - 1, plans.findIndex((p) => p.id === planId) + 1)].id);
                  setPicking(true);
                }}
                size="sm"
                variant="outline"
              >
                Change plan
              </Button>
            )}
          </div>
          <Collapse show={picking}>
            <div className="flex flex-col gap-3 bg-muted/40 p-4">
              <div aria-label="Choose a plan" className="grid gap-2 @2xl:grid-cols-3" role="radiogroup">
                {plans.map((p) => {
                  const on = choice === p.id;
                  return (
                    <button
                      aria-checked={on}
                      className={cn(
                        "relative flex cursor-pointer flex-col items-start gap-1 rounded-xl border bg-background p-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        press,
                        !on && "hover:bg-accent/60",
                      )}
                      key={p.id}
                      onClick={() => setChoice(p.id)}
                      role="radio"
                      type="button"
                    >
                      {on && (
                        <motion.span
                          className="absolute -inset-px rounded-xl border-2 border-foreground"
                          layoutId={`${pickerId}-ring`}
                          transition={reduce ? { duration: 0 } : settingsSpring}
                        />
                      )}
                      <span className="flex w-full items-center justify-between gap-2 font-bold font-heading text-sm">
                        {p.name}
                        {p.id === planId && <span className="font-normal text-muted-foreground text-xs">Current</span>}
                      </span>
                      <span className="text-sm tabular-nums">
                        ${p.price}
                        <span className="text-muted-foreground text-xs"> / month</span>
                      </span>
                      <span className="text-pretty text-muted-foreground text-xs">{p.blurb}</span>
                    </button>
                  );
                })}
              </div>
              <div className="flex justify-end gap-2">
                <Button className={press} disabled={switching} onClick={() => setPicking(false)} size="sm" variant="ghost">
                  Cancel
                </Button>
                <Button className={cn(press, "min-w-32")} disabled={choice === planId || switching} onClick={() => setSwitching(true)} size="sm">
                  {switching && <Spinner />}
                  Switch to {plans.find((p) => p.id === choice)?.name}
                </Button>
              </div>
            </div>
          </Collapse>
          <Row help={`Charged ${renewsOn} to the ${paymentCard.brand} ending ${paymentCard.last4}`} label="Next invoice">
            <span className="text-sm">
              <RollingNumber format={formatCents} value={plan.price} />
            </span>
          </Row>
        </Rows>
        <div aria-live="polite" className="mt-2 min-h-4 px-1 text-xs">
          <Swap className="flex items-center gap-1.5 text-muted-foreground" id={switched ?? "idle"}>
            {switched ? (
              <>
                <CheckIcon className="size-3.5" />
                You are on {switched} now. The difference is prorated on your next invoice.
              </>
            ) : (
              "Change or cancel any time. No contracts."
            )}
          </Swap>
        </div>
      </Section>

      <Section
        description={
          <>
            Resets {renewsOn}, <span className="tabular-nums">{cycleDaysLeft}</span> days from now.
            {branchId !== "all" && ` Texts show ${branchName} only, limits are shared by all branches.`}
          </>
        }
        title="Usage this month"
      >
        <Rows>
          {usage.map((u) => (
            <UsageRow item={u} key={u.label} shown={hasOpened || reduce} />
          ))}
          {sms?.projected !== undefined && (
            <div className="grid grid-cols-2 divide-x bg-muted/40">
              <div className="px-4 py-3">
                <p className="text-muted-foreground text-xs">Projected by {renewsOn}</p>
                <p className="mt-0.5 text-sm tabular-nums">
                  {formatInt(sms.projected)} <span className="text-muted-foreground text-xs">texts</span>
                </p>
              </div>
              <div className="px-4 py-3">
                <p className="text-muted-foreground text-xs">Extra texts</p>
                <p className="mt-0.5 text-sm tabular-nums">
                  {formatCents(overSms * smsOverage)}
                  <span className="text-muted-foreground text-xs"> at {Math.round(smsOverage * 100)}c each</span>
                </p>
              </div>
            </div>
          )}
        </Rows>
      </Section>

      <Section title="Payment method">
        <Rows>
          <div className="flex items-center gap-3 px-4 py-3.5">
            <span className="flex h-8 w-11 shrink-0 items-center justify-center rounded-md border bg-muted/50">
              <CreditCardIcon className="size-4 text-muted-foreground" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm">
                {paymentCard.brand} ending <span className="tabular-nums">{paymentCard.last4}</span>
              </p>
              <p className="text-muted-foreground text-xs">
                Expires <span className="tabular-nums">{paymentCard.expires}</span>, {paymentCard.holder}
              </p>
            </div>
            <Button className={press} size="sm" variant="outline">
              Replace
            </Button>
          </div>
          <Row help={paymentCard.email} label="Billing email">
            <Button className={press} size="sm" variant="outline">
              Edit
            </Button>
          </Row>
        </Rows>
      </Section>

      <Section description={`Sent to ${paymentCard.email} when they are issued.`} title="Invoices">
        <Rows>
          <TableHeadRow className="@2xl:grid-cols-[minmax(0,1fr)_8rem_4.5rem_5rem_2rem]">
            <span>Invoice</span>
            <span>Date</span>
            <span>Status</span>
            <span className="text-right">Amount</span>
            <span className="sr-only">Download</span>
          </TableHeadRow>
          {invoices.map((inv) => (
            <div
              className="grid grid-cols-[minmax(0,1fr)_auto_auto_2rem] items-center gap-3 px-4 py-2.5 @2xl:grid-cols-[minmax(0,1fr)_8rem_4.5rem_5rem_2rem] @2xl:gap-4"
              key={inv.id}
            >
              <div className="min-w-0">
                <p className="break-all font-mono text-xs">{inv.id}</p>
                <p className="text-muted-foreground text-xs @2xl:hidden">{inv.date}</p>
              </div>
              <span className="hidden text-muted-foreground text-sm @2xl:block">{inv.date}</span>
              <span>
                <Badge className="dark:text-success" variant="success">
                  Paid
                </Badge>
              </span>
              <span className="text-right text-sm tabular-nums">{formatCents(inv.amount)}</span>
              <Button aria-label={`Download ${inv.id}`} size="icon-sm" variant="ghost">
                <DownloadIcon />
              </Button>
            </div>
          ))}
        </Rows>
      </Section>
    </>
  );
}
