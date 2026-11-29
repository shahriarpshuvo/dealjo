"use client";

import { CheckIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { easeOut, press } from "@/components/app/money-parts";
import { useDashboard } from "@/components/app/dashboard-store";
import { PageHeader } from "@/components/app/page-header";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/ui/tabs";
import { currentPlan, type SettingsTab, seatLimit, settingsTabs, shopDetails, usage as baseUsage } from "@/lib/data-settings";
import { cn } from "@/lib/utils";
import { BillingPanel } from "./billing-panel";
import { BranchesPanel } from "./branches-panel";
import { Swap, useReduce } from "./parts";
import { type ShopDraft, ShopPanel, shopErrors } from "./shop-panel";
import { TeamPanel } from "./team-panel";
import { TillPanel } from "./till-panel";

const branchLimit: Record<string, number> = { start: 1, grow: 5, scale: 20 };
const smsLimit: Record<string, number> = { start: 200, grow: 500, scale: 2000 };
const isTab = (v: string | null | undefined): v is SettingsTab => settingsTabs.some((t) => t.id === v);

export function Settings() {
  const initialTab = useSearchParams().get("tab") ?? undefined;
  const [tab, setTab] = useState<SettingsTab>(isTab(initialTab) ? initialTab : "shop");
  const initial: ShopDraft = useMemo(() => ({ ...shopDetails, logo: null }), []);
  const [saved, setSaved] = useState<ShopDraft>(initial);
  const [draft, setDraft] = useState<ShopDraft>(initial);
  const [saving, setSaving] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [planId, setPlanId] = useState(currentPlan);
  const [seats, setSeats] = useState(3);
  const reduce = useReduce();
  const errors = shopErrors(draft);
  const blocker = errors.name ?? errors.address;
  const dirty = (Object.keys(draft) as (keyof ShopDraft)[]).some((k) => draft[k] !== saved[k]);
  const barVisible = tab === "shop" && (dirty || justSaved);
  const copy = settingsTabs.find((t) => t.id === tab) ?? settingsTabs[0];
  const limit = branchLimit[planId] ?? 3;

  const { smsUsed, scale, branchName, branchId } = useDashboard();
  const usage = baseUsage.map((u) =>
    u.label === "SMS sent"
      ? { ...u, used: smsUsed, projected: scale(u.projected ?? 0), label: branchId === "all" ? u.label : `SMS sent from ${branchName}`, limit: smsLimit[planId] ?? u.limit } : u.label === "Branches" ? { ...u, limit } : u.label === "Team seats" ? { ...u, used: seats, limit: seatLimit } : u,
  );

  useEffect(() => {
    if (isTab(initialTab)) setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (!saving) return;
    const t = setTimeout(() => {
      setSaving(false);
      setSaved(draft);
      setJustSaved(true);
    }, 600);
    return () => clearTimeout(t);
  }, [saving, draft]);

  useEffect(() => {
    if (!justSaved) return;
    const t = setTimeout(() => setJustSaved(false), 1600);
    return () => clearTimeout(t);
  }, [justSaved]);

  useEffect(() => {
    document.querySelector(`[data-settings-tab="${tab}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [tab]);

  const go = useCallback((next: SettingsTab) => {
    setTab(next);
    window.history.replaceState(null, "", next === "shop" ? "/app/settings" : `/app/settings?tab=${next}`);
  }, []);

  return (
    <>
      <PageHeader title="Settings">Your shop, branches, till, team and plan.</PageHeader>
      <Tabs onValueChange={(v) => go(v as SettingsTab)} value={tab}>
        <div>
          <TabsList className="h-auto flex-wrap justify-start">
            {settingsTabs.map((t) => (
              <TabsTab data-settings-tab={t.id} key={t.id} value={t.id}>
                {t.label}
              </TabsTab>
            ))}
          </TabsList>
        </div>
        <div className="mt-2 w-full max-w-3xl">
          <Swap id={tab}>
            <p className="text-pretty text-muted-foreground text-sm">{copy.description}</p>
          </Swap>
          <div className="mt-5">
            <TabsPanel keepMounted value="shop">
              <ShopPanel draft={draft} setDraft={setDraft} />
            </TabsPanel>
            <TabsPanel keepMounted value="branches">
              <BranchesPanel limit={limit} onUpgrade={() => go("billing")} />
            </TabsPanel>
            <TabsPanel keepMounted value="till">
              <TillPanel />
            </TabsPanel>
            <TabsPanel keepMounted value="team">
              <TeamPanel onSeats={setSeats} seatLimit={seatLimit} />
            </TabsPanel>
            <TabsPanel keepMounted value="billing">
              <BillingPanel active={tab === "billing"} planId={planId} setPlanId={setPlanId} usage={usage} />
            </TabsPanel>
          </div>
        </div>
      </Tabs>
      <AnimatePresence>
        {barVisible && (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="pointer-events-none sticky bottom-4 z-20 flex max-w-3xl justify-center"
            exit={{ opacity: 0, y: reduce ? 0 : 16 }}
            initial={{ opacity: 0, y: reduce ? 0 : 24 }}
            transition={reduce ? { duration: 0.15 } : { type: "spring", stiffness: 480, damping: 34 }}
          >
            <div className="pointer-events-auto flex min-h-12 w-full max-w-xl items-center gap-2 rounded-2xl border bg-popover py-2 ps-4 pe-2 shadow-lg/5">
              <AnimatePresence initial={false} mode="popLayout">
                {justSaved && !dirty ? (
                  <motion.span
                    animate={{ opacity: 1, y: 0 }}
                    aria-live="polite"
                    className="flex min-h-8 flex-1 items-center gap-2 text-sm"
                    exit={{ opacity: 0, y: reduce ? 0 : -6 }}
                    initial={{ opacity: 0, y: reduce ? 0 : 6 }}
                    key="saved"
                    transition={{ duration: 0.18, ease: easeOut }}
                  >
                    <CheckIcon className="size-4" />
                    Shop details saved
                  </motion.span>
                ) : (
                  <motion.div
                    animate={{ opacity: 1, y: 0 }}
                    className="flex min-w-0 flex-1 items-center gap-2"
                    exit={{ opacity: 0, y: reduce ? 0 : -6 }}
                    initial={{ opacity: 0, y: reduce ? 0 : 6 }}
                    key="dirty"
                    transition={{ duration: 0.18, ease: easeOut }}
                  >
                    <span aria-live="polite" className="flex min-w-0 flex-1 flex-col">
                      <span className="text-sm">
                        <span className="@lg:hidden">Unsaved changes</span>
                        <span className="hidden @lg:inline">You have unsaved changes</span>
                      </span>
                      {blocker && !saving && <span className="text-destructive text-xs">{blocker}</span>}
                    </span>
                    <Button className={press} disabled={saving} onClick={() => setDraft(saved)} size="sm" variant="ghost">
                      Discard
                    </Button>
                    <Button className={cn(press, "min-w-16")} disabled={Boolean(blocker) || saving} onClick={() => setSaving(true)} size="sm">
                      {saving && <Spinner />}
                      Save
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
