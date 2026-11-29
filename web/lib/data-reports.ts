import { type GroupId, monthlyHistory } from "@/lib/dashboard-data";

export type ReportPeriod = "6m" | "year";

export const periods: { id: ReportPeriod; label: string }[] = [
  { id: "6m", label: "Last 6 months" },
  { id: "year", label: "This year" },
];

const earlier = [
  { month: "2026-01", revenue: 1180, customers: 25 },
  { month: "2026-02", revenue: 1260, customers: 27 },
  { month: "2026-03", revenue: 1390, customers: 30 },
  { month: "2026-04", revenue: 1520, customers: 32 },
  { month: "2026-05", revenue: 1690, customers: 36 },
];

const label = (m: string) => new Date(`${m}-15T12:00:00`).toLocaleDateString("en-US", { month: "short" });

export const history = {
  "6m": monthlyHistory.map((h) => ({ ...h, label: label(h.month) })),
  year: [...earlier, ...monthlyHistory].map((h) => ({ ...h, label: label(h.month) })),
} satisfies Record<ReportPeriod, { month: string; revenue: number; customers: number; label: string }[]>;

export const repeatRate: Record<ReportPeriod, number> = { "6m": 62, year: 58 };
export const visitGap: Record<ReportPeriod, number> = { "6m": 9.4, year: 10.1 };

export const groupShape: Record<GroupId, number[]> = {
  winback: [0.42, 0.45, 0.47, 0.5, 0.55, 0.58, 0.62, 0.66, 0.76, 0.84, 1],
  demand: [0.5, 0.53, 0.57, 0.6, 0.66, 0.71, 0.76, 0.8, 0.86, 0.92, 1],
  basket: [0.46, 0.5, 0.55, 0.58, 0.63, 0.68, 0.74, 0.79, 0.86, 0.93, 1],
  word: [0.4, 0.44, 0.5, 0.54, 0.6, 0.66, 0.73, 0.76, 0.84, 0.97, 1],
};
