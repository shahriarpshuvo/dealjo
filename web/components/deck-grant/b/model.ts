import { breakEven, plan } from "@/lib/deck-grant-data-b";

const { growth, serve, churnDivisor } = breakEven;

export function contributionPerShop(price: number, win: number) {
  return price - serve - win / churnDivisor;
}

export function shopsAtMonth(month: number) {
  if (month <= growth.start) return 0;
  if (month <= growth.mid) return (growth.midShops * (month - growth.start)) / (growth.mid - growth.start);
  return (
    growth.midShops + ((growth.endShops - growth.midShops) * (month - growth.mid)) / (growth.end - growth.mid)
  );
}

export function monthForShops(shops: number) {
  if (shops <= growth.midShops) return growth.start + ((growth.mid - growth.start) * shops) / growth.midShops;
  return growth.mid + ((growth.end - growth.mid) * (shops - growth.midShops)) / (growth.endShops - growth.midShops);
}

export function solveBreakEven(cost: number, win: number, price: number) {
  const contribution = contributionPerShop(price, win);
  const shops = Math.ceil(cost / contribution - 1e-9);
  const reached = shops <= growth.endShops;
  const at = monthForShops(shops);
  return { contribution, shops, reached, at, month: Math.ceil(at - 1e-9) };
}

export function scenarioPoints(shops: [number, number, number]) {
  return [
    { month: 0, shops: 0 },
    { month: 3, shops: 0 },
    { month: 12, shops: shops[0] },
    { month: 24, shops: shops[1] },
    { month: 36, shops: shops[2] },
  ];
}

export function scenarioBreakEven(shops: [number, number, number]) {
  const need = plan.breakEvenShops;
  const points = scenarioPoints(shops);
  for (let i = 1; i < points.length; i++) {
    const from = points[i - 1];
    const to = points[i];
    if (to.shops >= need && to.shops > from.shops) {
      const at = from.month + ((to.month - from.month) * (need - from.shops)) / (to.shops - from.shops);
      return { at, month: Math.ceil(at - 1e-9) };
    }
  }
  return null;
}

export function sharePercent(shops: number) {
  return `${((shops / plan.market) * 100).toFixed(1)}%`;
}
