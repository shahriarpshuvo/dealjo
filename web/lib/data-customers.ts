import { type BranchId, branches, customerTotals } from "@/lib/dashboard-data";

export interface CustomerCounts {
  all: number;
  regular: number;
  due: number;
  drifting: number;
  lost: number;
}

function split(total: number, weights: number[]) {
  const sum = weights.reduce((s, w) => s + w, 0);
  const out = weights.map((w) => Math.round((total * w) / sum));
  out[out.length - 1] = total - out.slice(0, -1).reduce((s, n) => s + n, 0);
  return out;
}

const shares = branches.map((b) => b.share);
const drift = branches.map((b) => b.drifting);
const due = split(customerTotals.due, drift);
const drifting = drift.map((d, i) => d - due[i]);
const regular = split(customerTotals.regular, shares);
const lost = split(customerTotals.lost, shares);

export function customerCounts(branchId: "all" | BranchId): CustomerCounts {
  const i = branches.findIndex((b) => b.id === branchId);
  if (i < 0) return { all: customerTotals.total, regular: customerTotals.regular, due: customerTotals.due, drifting: customerTotals.drifting, lost: customerTotals.lost };
  const r = { regular: regular[i], due: due[i], drifting: drifting[i], lost: lost[i] };
  return { all: r.regular + r.due + r.drifting + r.lost, ...r };
}
