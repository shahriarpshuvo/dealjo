export type GroupId = "winback" | "demand" | "basket" | "word";

export interface DashGroup {
  id: GroupId;
  name: string;
  short: string;
  revenue: number;
}

export interface DashReturn {
  id: string;
  customer: string;
  group: GroupId;
  automation: string;
  note: string;
  amount: number;
  date: string;
  time: string;
  count?: string;
  branch?: BranchId;
}

export interface DashNudge {
  id: string;
  name: string;
  detail: string;
  audience: number;
  send: string;
  group: GroupId;
  primary?: boolean;
}

export interface DashGoal {
  id: string;
  label: string;
  group: GroupId;
  current: number;
  target: number;
  kind: "goal" | "limit";
  unit: string;
}

export const shop = {
  name: "Juniper Coffee",
  plan: "Grow",
  owner: "Maya Chen",
  today: "2026-11-24",
  broughtBack: 64,
  drifting: 23,
};

export const groups: DashGroup[] = [
  { id: "winback", name: "Bring customers back", short: "Bring back", revenue: 1680 },
  { id: "demand", name: "Fill demand", short: "Fill demand", revenue: 640 },
  { id: "basket", name: "Grow the basket", short: "Grow basket", revenue: 520 },
  { id: "word", name: "Word of mouth", short: "Word of mouth", revenue: 280 },
];

const r = (
  id: string,
  customer: string,
  group: GroupId,
  automation: string,
  note: string,
  amount: number,
  date: string,
  time: string,
): DashReturn => ({ id, customer, group, automation, note, amount, date, time });

export const returns: DashReturn[] = [
  r("r1", "Sam Okafor", "winback", "Win-back ladder", "Came back after 16 days", 14.5, "2026-11-24", "4:12 pm"),
  r("r2", "Priya Lal", "winback", "Win-back ladder", "Came back after 13 days", 9.75, "2026-11-24", "11:40 am"),
  r("r3", "Leo Brandt", "demand", "Quiet hour fill", "Tuesday 2 pm offer", 11.2, "2026-11-24", "2:18 pm"),
  r("r4", "Dana Morin", "winback", "Win-back ladder", "Came back after 25 days", 18.4, "2026-11-23", "9:05 am"),
  r("r5", "Hana Sato", "basket", "Add a pastry", "Added a croissant", 4.25, "2026-11-23", "8:22 am"),
  r("r6", "Marcus Webb", "word", "Bring a friend", "Brought a friend in", 12.6, "2026-11-23", "1:47 pm"),
  r("r7", "Ines Duarte", "winback", "Second visit", "Second visit in 6 days", 7.9, "2026-11-22", "10:31 am"),
  r("r8", "Tom Fraser", "demand", "Rainy day fill", "Rainy afternoon offer", 13.3, "2026-11-22", "3:55 pm"),
  r("r9", "Aisha Noor", "winback", "Win-back ladder", "Came back after 21 days", 16.8, "2026-11-21", "12:10 pm"),
  r("r10", "Ben Kowalski", "basket", "Beans to go", "Took home a bag of beans", 19, "2026-11-21", "5:02 pm"),
  r("r11", "Chloe Martin", "word", "Review ask", "Left a 5 star review", 8.4, "2026-11-20", "9:48 am"),
  r("r12", "Omar Haddad", "winback", "Win-back ladder", "Came back after 19 days", 10.6, "2026-11-20", "7:55 am"),
  r("r13", "Grace Liu", "demand", "Quiet hour fill", "Thursday 3 pm offer", 9.1, "2026-11-19", "3:20 pm"),
  r("r14", "Noah Clarke", "winback", "Second visit", "Second visit in 9 days", 6.75, "2026-11-18", "8:40 am"),
];

export const nudges: DashNudge[] = [
  {
    id: "n1",
    name: "Win-back offer",
    detail: "23 about to drift",
    audience: 23,
    send: "2026-11-24",
    group: "winback",
    primary: true,
  },
  { id: "n2", name: "Rainy day fill", detail: "Wed afternoon", audience: 120, send: "2026-11-25", group: "demand" },
  { id: "n3", name: "Second visit nudge", detail: "9 new faces", audience: 9, send: "2026-11-26", group: "winback" },
  { id: "n4", name: "Review ask", detail: "14 regulars", audience: 14, send: "2026-11-28", group: "word" },
];

export const goals: DashGoal[] = [
  { id: "g1", label: "Brought back", group: "winback", current: 64, target: 80, kind: "goal", unit: "customers" },
  { id: "g2", label: "SMS used", group: "demand", current: 312, target: 500, kind: "limit", unit: "texts" },
  { id: "g3", label: "Second visits converted", group: "basket", current: 18, target: 26, kind: "goal", unit: "visits" },
  { id: "g4", label: "Reviews collected", group: "word", current: 11, target: 15, kind: "goal", unit: "reviews" },
];

export const navItems = [
  { href: "/app", label: "Home" },
  { href: "/app/customers", label: "Customers" },
  { href: "/app/campaigns", label: "Campaigns" },
  { href: "/app/rewards", label: "Rewards" },
  { href: "/app/reviews", label: "Reviews" },
  { href: "/app/automations", label: "Automations" },
  { href: "/app/reports", label: "Reports" },
  { href: "/app/settings", label: "Settings" },
] as const;

export type BranchId = "kensington" | "bridgeland" | "inglewood";

export interface DashBranch {
  id: BranchId;
  name: string;
  share: number;
  broughtBack: number;
  drifting: number;
}

export const branches: DashBranch[] = [
  { id: "kensington", name: "Kensington", share: 0.5, broughtBack: 32, drifting: 12 },
  { id: "bridgeland", name: "Bridgeland", share: 0.3, broughtBack: 19, drifting: 7 },
  { id: "inglewood", name: "Inglewood", share: 0.2, broughtBack: 13, drifting: 4 },
];

const returnBranch: Record<string, BranchId> = {
  r1: "kensington",
  r2: "bridgeland",
  r3: "kensington",
  r4: "inglewood",
  r5: "kensington",
  r6: "bridgeland",
  r7: "kensington",
  r8: "inglewood",
  r9: "bridgeland",
  r10: "kensington",
  r11: "inglewood",
  r12: "kensington",
  r13: "bridgeland",
  r14: "kensington",
};

for (const x of returns) x.branch = returnBranch[x.id];

export type CustomerStatus = "regular" | "due" | "drifting" | "lost";

export interface DashCustomer {
  id: string;
  name: string;
  branch: BranchId;
  every: number;
  lastSeen: number;
  visits: number;
  spend: number;
  favourite: string;
}

const c = (
  id: string,
  name: string,
  branch: BranchId,
  every: number,
  lastSeen: number,
  visits: number,
  spend: number,
  favourite: string,
): DashCustomer => ({ id, name, branch, every, lastSeen, visits, spend, favourite });

export const customers: DashCustomer[] = [
  c("c1", "Sam Okafor", "kensington", 9, 16, 38, 412.5, "Flat white"),
  c("c2", "Priya Lal", "bridgeland", 7, 13, 51, 498.2, "Chai latte"),
  c("c3", "Dana Morin", "inglewood", 14, 25, 19, 236.4, "Cold brew"),
  c("c4", "Leo Brandt", "kensington", 4, 2, 88, 702.1, "Americano"),
  c("c5", "Hana Sato", "kensington", 5, 4, 64, 551.75, "Matcha latte"),
  c("c6", "Marcus Webb", "bridgeland", 10, 9, 27, 318.6, "Mocha"),
  c("c7", "Ines Duarte", "kensington", 6, 8, 41, 362.9, "Cortado"),
  c("c8", "Tom Fraser", "inglewood", 12, 30, 15, 171.3, "Drip coffee"),
  c("c9", "Aisha Noor", "bridgeland", 8, 3, 56, 489.4, "Oat latte"),
  c("c10", "Ben Kowalski", "kensington", 21, 70, 9, 142.0, "Beans to go"),
  c("c11", "Chloe Martin", "inglewood", 7, 6, 44, 377.15, "London fog"),
  c("c12", "Omar Haddad", "kensington", 5, 11, 72, 598.3, "Espresso"),
  c("c13", "Grace Liu", "bridgeland", 9, 7, 33, 301.8, "Flat white"),
  c("c14", "Noah Clarke", "kensington", 14, 48, 12, 133.6, "Cappuccino"),
  c("c15", "Ella Brooks", "inglewood", 6, 1, 59, 470.25, "Cappuccino"),
  c("c16", "Raj Mehta", "bridgeland", 11, 19, 22, 254.7, "Chai latte"),
];

export function customerStatus(x: { every: number; lastSeen: number }): CustomerStatus {
  const r = x.lastSeen / x.every;
  if (r <= 1) return "regular";
  if (r <= 1.5) return "due";
  if (r <= 3) return "drifting";
  return "lost";
}

export const groupCustomers: Record<GroupId, number> = { winback: 34, demand: 13, basket: 11, word: 6 };

export const messagesThisMonth = { texts: 312, emails: 96 };

export const customerTotals = { total: 412, regular: 323, due: 15, drifting: 8, lost: 66 };

export const monthlyHistory = [
  { month: "2026-06", revenue: 1840, customers: 39 },
  { month: "2026-07", revenue: 2010, customers: 42 },
  { month: "2026-08", revenue: 2150, customers: 46 },
  { month: "2026-09", revenue: 2440, customers: 51 },
  { month: "2026-10", revenue: 2527, customers: 55 },
  { month: "2026-11", revenue: 3120, customers: 64 },
];

export const reviewTotals = { thisMonth: 11, goal: 15, allTime: 214, average: 4.6 };
