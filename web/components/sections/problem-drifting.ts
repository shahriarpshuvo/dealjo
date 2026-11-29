import type { SinceYouLeftRow } from "@/components/since-you-left";
import { customers } from "@/lib/sample-data";

const visitGaps: Record<string, number[]> = {
  c01: [9, 9, 8, 10, 9],
  c02: [7, 7, 6, 8, 7],
  c03: [14, 13, 15, 14, 14],
};

export const driftingCustomers: SinceYouLeftRow[] = customers
  .filter((customer) => customer.status === "drifting")
  .map((customer) => ({
    id: customer.id,
    label: customer.name,
    usual: customer.rhythmDays,
    unit: "days",
    series: [...(visitGaps[customer.id] ?? []), customer.lastVisitDaysAgo],
  }));
