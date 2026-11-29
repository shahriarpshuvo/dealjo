"use client";

import { CheckIcon, RefreshCwIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useDashboard } from "@/components/app/dashboard-store";
import { press } from "@/components/app/money-parts";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import { branches } from "@/lib/dashboard-data";
import { settingsBranches, till } from "@/lib/data-settings";
import { cn } from "@/lib/utils";
import { Row, Rows, Section, Swap } from "./parts";
import { useDark } from "./use-dark";

export function TillPanel() {
  const [lastSync, setLastSync] = useState(till.lastSync);
  const [syncing, setSyncing] = useState(false);
  const [reconnecting, setReconnecting] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [prefs, setPrefs] = useState({ items: true, refunds: true, tips: false });
  const dark = useDark();
  const { branchId, branchName, scale } = useDashboard();
  const busy = syncing || reconnecting;

  useEffect(() => {
    if (!busy) return;
    const t = setTimeout(
      () => {
        setLastSync("just now");
        setNotice(reconnecting ? "Square reconnected. Nothing was lost." : "Synced. 6 new orders since the last check.");
        setSyncing(false);
        setReconnecting(false);
      },
      reconnecting ? 1400 : 900,
    );
    return () => clearTimeout(t);
  }, [busy, reconnecting]);

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(null), 2800);
    return () => clearTimeout(t);
  }, [notice]);

  return (
    <>
      <Section title="Point of sale">
        <Rows>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 px-4 py-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-foreground font-bold text-background text-sm">Sq</span>
            <div className="min-w-0 flex-1 basis-40">
              <p className="flex flex-wrap items-center gap-2 text-sm">
                {till.provider}
                <Badge className="dark:text-success" size="sm" variant="success">
                  <span className="size-1.5 rounded-full bg-success" />
                  Connected
                </Badge>
              </p>
              <p className="mt-0.5 text-muted-foreground text-xs">
                {till.account}, connected {till.connectedOn}
              </p>
            </div>
            <div className="flex gap-2">
              <Button className={press} disabled={busy} onClick={() => setConfirm(true)} size="sm" variant="ghost">
                Reconnect
              </Button>
              <Button className={press} disabled={busy} onClick={() => setSyncing(true)} size="sm" variant="outline">
                {syncing ? <Spinner /> : <RefreshCwIcon />}
                Sync now
              </Button>
            </div>
          </div>
          <Row help="DealJo checks for new orders every 2 minutes." label="Last sync">
            <span className="text-sm tabular-nums">
              <Swap id={busy ? "busy" : lastSync}>{busy ? "Syncing..." : lastSync.charAt(0).toUpperCase() + lastSync.slice(1)}</Swap>
            </span>
          </Row>
          <Row help={branchId === "all" ? "Across all branches since opening." : `${branchName} since opening.`} label="Orders read today">
            <span className="text-sm tabular-nums">{scale(till.ordersToday)}</span>
          </Row>
        </Rows>
        <div aria-live="polite" className="mt-2 min-h-4 px-1 text-xs">
          <Swap className="flex items-center gap-1.5 text-pretty text-muted-foreground" id={notice ?? "idle"}>
            {notice ? (
              <>
                <CheckIcon className="size-3.5" />
                {notice}
              </>
            ) : (
              "Read only. DealJo never changes prices, items or payments in Square."
            )}
          </Swap>
        </div>
      </Section>

      <Section description="Each Square location feeds one branch." title="Locations">
        <Rows>
          {settingsBranches.map((b) => (
            <Row help={`${b.location}, ${Math.round(till.ordersToday * (branches.find((x) => x.id === b.id)?.share ?? 0))} orders today`} key={b.id} label={b.name}>
              <Badge
                className={b.status === "live" ? "dark:text-success" : "dark:text-warning"}
                variant={b.status === "live" ? "success" : "warning"}
              >
                {b.status === "live" ? "Reporting" : "Catching up"}
              </Badge>
            </Row>
          ))}
        </Rows>
      </Section>

      <Section description="What DealJo reads from each order." title="Import">
        <Rows>
          {(
            [
              ["items", "Items in each order", "Lets DealJo spot favourite drinks and suggest add-ons."],
              ["refunds", "Refunds", "Refunded visits do not count towards rhythm or rewards."],
              ["tips", "Tips", "Only used in reports, never in messages."],
            ] as const
          ).map(([key, label, hint]) => (
            <label className="flex cursor-pointer items-center gap-4 px-4 py-3.5" key={key}>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-sm">{label}</span>
                <span className="text-pretty text-muted-foreground text-xs">{hint}</span>
              </span>
              <Switch checked={prefs[key]} onCheckedChange={(v) => setPrefs((p) => ({ ...p, [key]: v }))} />
            </label>
          ))}
        </Rows>
      </Section>

      <AlertDialog onOpenChange={setConfirm} open={confirm}>
        <AlertDialogPopup className={cn(dark && "dark")}>
          <AlertDialogHeader>
            <AlertDialogTitle>Reconnect Square?</AlertDialogTitle>
            <AlertDialogDescription>
              You will sign in to Square again to refresh access. Campaigns keep running and no visits are lost.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button variant="ghost" />}>Cancel</AlertDialogClose>
            <AlertDialogClose render={<Button onClick={() => setReconnecting(true)} />}>Reconnect</AlertDialogClose>
          </AlertDialogFooter>
        </AlertDialogPopup>
      </AlertDialog>
    </>
  );
}
