import { messagesThisMonth } from "@/lib/dashboard-data";

export type SettingsTab = "shop" | "branches" | "till" | "team" | "billing";
export type TeamRole = "owner" | "manager" | "barista";
export type TillStatus = "live" | "syncing" | "offline";

export interface ShopDetails {
  name: string;
  address: string;
  timezone: string;
}

export interface SettingsBranch {
  id: string;
  name: string;
  address: string;
  status: TillStatus;
  location: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: TeamRole;
  branch: string;
  lastActive: string;
  invited?: boolean;
}

export interface BillingPlan {
  id: string;
  name: string;
  price: number;
  blurb: string;
}

export interface UsageItem {
  label: string;
  used: number;
  limit: number;
  projected?: number;
  unit?: string;
}

export interface Invoice {
  id: string;
  date: string;
  amount: number;
  status: "paid" | "due";
}

export const settingsTabs: { id: SettingsTab; label: string; description: string }[] = [
  { id: "shop", label: "Shop", description: "Your cafe's name, address and local time, used on every message." },
  { id: "branches", label: "Branches", description: "Each location DealJo learns from, and whether its till is reporting." },
  { id: "till", label: "Till connection", description: "Where DealJo reads visits and orders from." },
  { id: "team", label: "Team", description: "Who can see customers, send campaigns and change settings." },
  { id: "billing", label: "Plan and billing", description: "Your plan, this month's usage, how you pay and past invoices." },
];

export const shopDetails: ShopDetails = {
  name: "Juniper Coffee",
  address: "1121 Kensington Rd NW, Calgary, AB T2N 3P3",
  timezone: "America/Edmonton",
};

export const timezones = [
  { value: "America/Edmonton", label: "Mountain time, Calgary" },
  { value: "America/Vancouver", label: "Pacific time, Vancouver" },
  { value: "America/Winnipeg", label: "Central time, Winnipeg" },
  { value: "America/Toronto", label: "Eastern time, Toronto" },
];

export const settingsBranches: SettingsBranch[] = [
  { id: "kensington", name: "Kensington", address: "1121 Kensington Rd NW", status: "live", location: "Juniper Kensington" },
  { id: "bridgeland", name: "Bridgeland", address: "917 1 Ave NE", status: "live", location: "Juniper Bridgeland" },
  { id: "inglewood", name: "Inglewood", address: "1236 9 Ave SE", status: "syncing", location: "Juniper Inglewood" },
];

export const tillStatus: Record<TillStatus, { label: string; variant: "success" | "warning" | "secondary" }> = {
  live: { label: "Till live", variant: "success" },
  syncing: { label: "Catching up", variant: "warning" },
  offline: { label: "No till", variant: "secondary" },
};

export const till = {
  provider: "Square",
  account: "Juniper Coffee Ltd",
  connectedOn: "Mar 4, 2026",
  lastSync: "2 minutes ago",
  ordersToday: 410,
};

export const teamRoles: { value: TeamRole; label: string; hint: string }[] = [
  { value: "owner", label: "Owner", hint: "Billing, till and everything else" },
  { value: "manager", label: "Manager", hint: "Campaigns, rewards and the team" },
  { value: "barista", label: "Barista", hint: "Look up customers and stamp cards" },
];

export const teamMembers: TeamMember[] = [
  { id: "t1", name: "Maya Chen", email: "maya@junipercoffee.ca", role: "owner", branch: "All branches", lastActive: "Now" },
  { id: "t2", name: "Diego Alvarez", email: "diego@junipercoffee.ca", role: "manager", branch: "Bridgeland", lastActive: "18 min ago" },
  { id: "t3", name: "Priya Nair", email: "priya@junipercoffee.ca", role: "barista", branch: "Kensington", lastActive: "Yesterday" },
];

export const seatLimit = 5;

export const plans: BillingPlan[] = [
  { id: "start", name: "Start", price: 49, blurb: "1 branch, 200 texts a month" },
  { id: "grow", name: "Grow", price: 129, blurb: "Up to 5 branches, 500 texts a month" },
  { id: "scale", name: "Scale", price: 249, blurb: "Up to 20 branches, 2,000 texts a month" },
];

export const currentPlan = "grow";
export const renewsOn = "Dec 14";
export const cycleDaysLeft = 20;
export const smsOverage = 0.04;

export const usage: UsageItem[] = [
  { label: "SMS sent", used: messagesThisMonth.texts, limit: 500, projected: 468 },
  { label: "Branches", used: 3, limit: 5 },
  { label: "Team seats", used: 3, limit: 5 },
];

export const invoices: Invoice[] = [
  { id: "DJ-2026-0011", date: "Nov 14, 2026", amount: 129, status: "paid" },
  { id: "DJ-2026-0010", date: "Oct 14, 2026", amount: 129, status: "paid" },
  { id: "DJ-2026-0009", date: "Sep 14, 2026", amount: 133.6, status: "paid" },
  { id: "DJ-2026-0008", date: "Aug 14, 2026", amount: 49, status: "paid" },
];

export const paymentCard = { brand: "Visa", last4: "4417", expires: "09/28", holder: "Maya Chen", email: "billing@junipercoffee.ca" };
