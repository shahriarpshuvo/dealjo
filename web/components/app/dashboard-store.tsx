"use client";

import { createContext, type ReactNode, useContext, useEffect, useRef, useState } from "react";
import {
  type BranchId,
  branches,
  type DashGroup,
  type DashNudge,
  type DashReturn,
  type GroupId,
  goals,
  groups as allGroups,
  nudges as allNudges,
  returns as initialReturns,
  shop,
} from "@/lib/dashboard-data";

type NudgeState = Record<string, "sending" | "sent">;

interface Store {
  branchId: BranchId | "all";
  setBranchId: (id: BranchId | "all") => void;
  branchName: string;
  groupId: GroupId | "all";
  setGroupId: (id: GroupId | "all") => void;
  groups: DashGroup[];
  nudges: DashNudge[];
  returns: DashReturn[];
  nudgeState: NudgeState;
  approve: (n: DashNudge) => void;
  broughtBack: number;
  drifting: number;
  smsUsed: number;
  scale: (n: number) => number;
  total: number;
}

const Ctx = createContext<Store | null>(null);

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [branchId, setBranchId] = useState<BranchId | "all">("all");
  const [groupId, setGroupId] = useState<GroupId | "all">("all");
  const [sentRows, setSentRows] = useState<DashReturn[]>([]);
  const [nudgeState, setNudgeState] = useState<NudgeState>({});
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const branch = branches.find((b) => b.id === branchId);
  const share = branch?.share ?? 1;
  const scale = (n: number) => Math.round(n * share);

  const groups = allGroups.map((g) => ({ ...g, revenue: scale(g.revenue) }));
  const nudges = allNudges.map((n) => ({ ...n, audience: Math.max(1, scale(n.audience)) }));
  const baseDrift = branch?.drifting ?? shop.drifting;
  const primarySent = allNudges.some((n) => n.primary && nudgeState[n.id] === "sent");
  const drifting = primarySent ? 0 : baseDrift;
  const smsBase = goals.find((g) => g.kind === "limit")?.current ?? 0;
  const smsUsed = scale(smsBase) + nudges.filter((n) => nudgeState[n.id] === "sent").reduce((s, n) => s + n.audience, 0);

  const returns = [
    ...sentRows.filter((x) => (x.branch ?? "all") === branchId),
    ...initialReturns.filter((x) => !branch || x.branch === branch.id),
  ];

  const approve = (n: DashNudge) => {
    if (nudgeState[n.id]) return;
    setNudgeState((s) => ({ ...s, [n.id]: "sending" }));
    timers.current.push(
      setTimeout(() => {
        setNudgeState((s) => ({ ...s, [n.id]: "sent" }));
        const row: Omit<DashReturn, "id" | "branch"> = {
          customer: `${n.name} sent`,
          group: n.group,
          automation: "Approved by you",
          note: n.detail,
          amount: 0,
          date: shop.today,
          time: "Just now",
        };
        const base = allNudges.find((x) => x.id === n.id)?.audience ?? n.audience;
        const targets = [{ id: undefined, share: 1 }, ...branches];
        setSentRows((rows) => [
          ...targets.map((b) => {
            const aud = Math.max(1, Math.round(base * b.share));
            return { ...row, id: `nudge-${n.id}-${b.id ?? "all"}`, branch: b.id, count: `${aud} ${aud === 1 ? "text" : "texts"}` };
          }),
          ...rows,
        ]);
      }, 700),
    );
  };

  const total = groups.reduce((s, g) => s + g.revenue, 0);

  return (
    <Ctx.Provider
      value={{
        branchId,
        setBranchId,
        branchName: branch ? branch.name : "All branches",
        groupId,
        setGroupId,
        groups,
        nudges,
        returns,
        nudgeState,
        approve,
        broughtBack: branch?.broughtBack ?? shop.broughtBack,
        drifting,
        smsUsed,
        scale,
        total,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useDashboard() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useDashboard needs DashboardProvider");
  return v;
}
