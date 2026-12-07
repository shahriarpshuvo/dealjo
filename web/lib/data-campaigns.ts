import { type BranchId, branches, customers, type GroupId } from "@/lib/dashboard-data";

export type CampaignStatus = "sent" | "scheduled" | "draft";

export interface Campaign {
  id: string;
  name: string;
  status: CampaignStatus;
  channel: "SMS" | "Email" | "SMS and email" | "Wallet pass";
  audience: number;
  date: string | null;
  revenue: number | null;
  branch: BranchId | "all";
}

export const groupReach: Record<string, { blurb: string }> = {
  winback: { blurb: "Drifting regulars nudged before they are gone" },
  demand: { blurb: "Quiet hours and slow days filled" },
  basket: { blurb: "Pastry and beans added to the usual" },
  word: { blurb: "Reviews and referrals from happy regulars" },
};

export const nudgeFunnel = {
  spotted: 182,
  channels: { sms: 118, email: 41, wallet: 23 },
  joined: 38,
};

export const campaigns: Campaign[] = [
  { id: "k1", name: "Pumpkin spice launch", status: "sent", channel: "SMS and email", audience: 388, date: "2026-10-02", revenue: 1240, branch: "all" },
  { id: "k2", name: "Rainy Wednesday", status: "scheduled", channel: "SMS", audience: 148, date: "2026-11-26", revenue: null, branch: "kensington" },
  { id: "k3", name: "Holiday gift cards", status: "draft", channel: "Email", audience: 402, date: null, revenue: null, branch: "all" },
  { id: "k4", name: "Bridgeland open mic night", status: "sent", channel: "SMS", audience: 96, date: "2026-11-14", revenue: 386, branch: "bridgeland" },
  { id: "k5", name: "New oat milk, on us", status: "sent", channel: "Email", audience: 274, date: "2026-11-05", revenue: 512, branch: "all" },
  { id: "k6", name: "Inglewood first anniversary", status: "scheduled", channel: "SMS and email", audience: 74, date: "2026-12-03", revenue: null, branch: "inglewood" },
  { id: "k8", name: "Winter warmer, straight to their Wallet", status: "sent", channel: "Wallet pass", audience: 214, date: "2026-11-18", revenue: 298, branch: "all" },
  { id: "k7", name: "Beans for the holidays", status: "draft", channel: "Email", audience: 196, date: null, revenue: null, branch: "kensington" },
];

const first = ["Ada", "Ben", "Cleo", "Dev", "Eli", "Fay", "Gus", "Ivy", "Jun", "Kai", "Lia", "Max", "Nia", "Oli", "Pia", "Rae", "Sol", "Tia", "Uma", "Zoe"];
const last = ["Bell", "Cruz", "Dunn", "Ford", "Grey", "Hale", "Kerr", "Lowe", "Moss", "Nash", "Park", "Reid", "Shaw", "Tate", "Vale", "Wynn"];
const favourites = ["Flat white", "Chai latte", "Cold brew", "Americano", "Matcha latte", "Mocha", "Cortado", "Oat latte", "Cappuccino", "Espresso"];

let seed = 11;
const rand = () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};
const pick = <T>(items: readonly T[]) => items[Math.floor(rand() * items.length)];

export interface CafePerson {
  id: string;
  name: string;
  email: string;
  branch: BranchId;
  every: number;
  lastSeen: number;
  favourite: string;
  [key: string]: unknown;
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z]/g, "");

export const cafePeople: CafePerson[] = [
  ...customers.map((c) => ({ id: c.id, name: c.name, email: c.favourite, branch: c.branch, every: c.every, lastSeen: c.lastSeen, favourite: slug(c.favourite) })),
  ...Array.from({ length: 1184 }, (_, i) => {
    const r = rand();
    const branch: BranchId = r < 0.5 ? "kensington" : r < 0.8 ? "bridgeland" : "inglewood";
    const every = 3 + Math.floor(rand() * 20);
    const fav = pick(favourites);
    return {
      id: `p${i}`,
      name: `${pick(first)} ${pick(last)}`,
      email: fav,
      branch,
      every,
      lastSeen: Math.floor(rand() * every * 3),
      favourite: slug(fav),
    };
  }),
];

export const favouriteOptions = favourites.map((f) => ({ value: slug(f), label: f }));
export const branchOptions = branches.map((b) => ({ value: b.id, label: b.name }));

export const groupBackByBranch: Record<BranchId, Record<GroupId, number>> = {
  kensington: { winback: 17, demand: 6, basket: 6, word: 3 },
  bridgeland: { winback: 10, demand: 4, basket: 3, word: 2 },
  inglewood: { winback: 7, demand: 3, basket: 2, word: 1 },
};
