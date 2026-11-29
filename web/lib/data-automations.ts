export type Channel = "SMS" | "Email" | "Owner";

export type Slot =
  | { kind: "number"; key: string; label: string; value: number; suffix?: string; min: number; max: number }
  | { kind: "select"; key: string; label: string; value: string; options: string[] };

export type Part = string | Slot;

export interface Fire {
  day: number;
  at: string;
  customer: string;
}

export type GroupName = "Bring customers back" | "Fill demand when the business needs it" | "Grow the basket" | "Grow word of mouth" | "Prove the results";

export interface Automation {
  id: string;
  group: GroupName;
  icon: string;
  name: string;
  when: Part[];
  then: Part[];
  channel: Channel;
  enabled: boolean;
  firedThisMonth: number;
  lastFired: string;
  fireDays: number[];
}

export const groupOrder: GroupName[] = [
  "Bring customers back",
  "Fill demand when the business needs it",
  "Grow the basket",
  "Grow word of mouth",
  "Prove the results",
];

const names = [
  "Priya S.", "Marcus L.", "Aiko T.", "Dev P.", "Hannah K.", "Omar R.", "Lucia M.", "Ben W.", "Sofia G.", "Theo N.",
  "Grace H.", "Kenji O.", "Nadia F.", "Sam C.", "Ivy D.", "Raj B.", "Zoe A.", "Leo V.",
];

export function firesOf(rule: Automation): Fire[] {
  const seed = rule.id.length;
  return rule.fireDays.map((day, i) => ({
    day,
    at: `Nov ${day}`,
    customer: rule.channel === "Owner" ? "Maya Chen" : names[(seed + i * 5) % names.length],
  }));
}

const n = (key: string, label: string, value: number, suffix: string, min: number, max: number): Slot => ({ kind: "number", key, label, value, suffix, min, max });
const s = (key: string, label: string, value: string, options: string[]): Slot => ({ kind: "select", key, label, value, options });

export const automations: Automation[] = [
  {
    id: "rhythm",
    group: "Bring customers back",
    icon: "rhythm",
    name: "Rhythm nudges",
    when: ["When a regular is", n("late", "Percent past usual visit", 50, "%", 10, 300), "past their usual visit"],
    then: ["text them", s("offer", "Message", "a friendly reminder", ["a friendly reminder", "a free pastry", "double stamps"])],
    channel: "SMS",
    enabled: true,
    firedThisMonth: 98,
    lastFired: "Today, 9:42 am",
    fireDays: [1, 2, 3, 5, 6, 8, 9, 11, 12, 14, 15, 17, 18, 20, 21, 22, 23, 24],
  },
  {
    id: "second-visit",
    group: "Bring customers back",
    icon: "nudge",
    name: "Second-visit converter",
    when: ["When a first-time customer has not returned in", n("days", "Days", 7, "days", 1, 14)],
    then: ["send", s("offer", "Message", "a second visit nudge", ["a second visit nudge", "a free pastry", "double stamps"])],
    channel: "SMS",
    enabled: true,
    firedThisMonth: 52,
    lastFired: "Today, 8:15 am",
    fireDays: [1, 3, 4, 7, 9, 10, 13, 16, 18, 19, 22, 24],
  },
  {
    id: "winback",
    group: "Bring customers back",
    icon: "winback",
    name: "Win-back ladder",
    when: ["When a customer has been away", n("days", "Days away", 30, "days", 14, 120)],
    then: ["start the 30, 60, 90 day ladder with", s("offer", "First offer", "a win-back offer", ["a win-back offer", "a free drink", "double stamps"]), "and stop when they return"],
    channel: "SMS",
    enabled: true,
    firedThisMonth: 64,
    lastFired: "Today, 10:05 am",
    fireDays: [2, 4, 5, 7, 8, 10, 12, 14, 16, 17, 19, 21, 23, 24],
  },
  {
    id: "slow-hour",
    group: "Fill demand when the business needs it",
    icon: "clock",
    name: "Slow-hour filler",
    when: ["When", s("slot", "Quiet period", "Tuesday afternoon", ["Tuesday afternoon", "Monday morning", "Wednesday after 3 pm"]), "runs quiet"],
    then: ["invite lapsed regulars within", n("km", "Distance", 2, "km", 1, 10)],
    channel: "SMS",
    enabled: true,
    firedThisMonth: 40,
    lastFired: "Nov 18, 1:30 pm",
    fireDays: [4, 11, 18],
  },
  {
    id: "smart-offers",
    group: "Fill demand when the business needs it",
    icon: "shield",
    name: "Smart offers with guardrails",
    when: ["When a customer is at risk of lapsing"],
    then: ["offer up to", n("max", "Maximum discount", 15, "%", 5, 50), "off, never to regulars who would come anyway"],
    channel: "SMS",
    enabled: true,
    firedThisMonth: 32,
    lastFired: "Yesterday, 11:20 am",
    fireDays: [2, 5, 7, 9, 12, 14, 16, 19, 21, 23],
  },
  {
    id: "moments",
    group: "Fill demand when the business needs it",
    icon: "rain",
    name: "Moment triggers",
    when: ["When", s("moment", "Moment", "it rains after 1 pm", ["it rains after 1 pm", "it is a customer's birthday", "it is a first-visit anniversary"])],
    then: ["send", s("offer", "Treat", "a treat", ["a treat", "a free drink", "a free upsize"]), "to customers nearby"],
    channel: "SMS",
    enabled: true,
    firedThisMonth: 26,
    lastFired: "Nov 19, 1:05 pm",
    fireDays: [6, 13, 19],
  },
  {
    id: "refill",
    group: "Grow the basket",
    icon: "refill",
    name: "Refill reminders",
    when: ["When a bag of beans bought", n("days", "Days since purchase", 14, "days", 3, 60), "ago is likely running out"],
    then: ["send", s("offer", "Message", "a refill reminder", ["a refill reminder", "a refill with free grinding"])],
    channel: "Email",
    enabled: true,
    firedThisMonth: 22,
    lastFired: "Nov 22, 9:00 am",
    fireDays: [1, 5, 8, 12, 15, 19, 22],
  },
  {
    id: "upsell",
    group: "Grow the basket",
    icon: "upsell",
    name: "Upsell after purchase",
    when: ["After a customer buys", s("item", "Item", "a latte", ["a latte", "a bag of beans", "a pastry"])],
    then: ["suggest what similar customers buy next"],
    channel: "SMS",
    enabled: false,
    firedThisMonth: 0,
    lastFired: "Oct 28, 2:10 pm",
    fireDays: [],
  },
  {
    id: "preorder",
    group: "Grow the basket",
    icon: "preorder",
    name: "Pre-order prompts",
    when: ["Every", s("day", "Day", "Thursday", ["Wednesday", "Thursday", "Friday"])],
    then: ["offer", s("offer", "Pre-order", "weekend cakes", ["weekend cakes", "holiday beans", "party boxes"]), "to regulars"],
    channel: "SMS",
    enabled: false,
    firedThisMonth: 0,
    lastFired: "Oct 30, 10:00 am",
    fireDays: [],
  },
  {
    id: "review",
    group: "Grow word of mouth",
    icon: "review",
    name: "Review routing",
    when: ["After a", s("visit", "Visit", "3rd", ["2nd", "3rd", "5th"]), "good visit"],
    then: ["ask for a Google review, and send unhappy feedback to you first"],
    channel: "Email",
    enabled: true,
    firedThisMonth: 41,
    lastFired: "Yesterday, 4:30 pm",
    fireDays: [1, 2, 4, 5, 8, 10, 11, 12, 15, 17, 19, 20, 23],
  },
  {
    id: "referral",
    group: "Grow word of mouth",
    icon: "referral",
    name: "Referral moments",
    when: ["Right after a great visit"],
    then: ["ask for a referral with", s("reward", "Reward", "a free drink for both", ["a free drink for both", "a free pastry for both"])],
    channel: "SMS",
    enabled: false,
    firedThisMonth: 0,
    lastFired: "Never",
    fireDays: [],
  },
  {
    id: "vip",
    group: "Grow word of mouth",
    icon: "vip",
    name: "VIP recognition",
    when: ["When a customer enters the top", n("pct", "Top percent", 10, "%", 1, 50)],
    then: ["give them", s("perk", "Perk", "VIP status and early access", ["VIP status and early access", "a surprise perk"])],
    channel: "Email",
    enabled: true,
    firedThisMonth: 33,
    lastFired: "Nov 21, 7:00 am",
    fireDays: [1, 3, 7, 10, 14, 17, 21],
  },
  {
    id: "results",
    group: "Prove the results",
    icon: "results",
    name: "Results report",
    when: ["On the", s("day", "Day", "1st", ["1st", "last day"]), "of each month"],
    then: ["count who came back, measured against a", n("holdout", "Holdout", 5, "%", 1, 20), "holdout group"],
    channel: "Owner",
    enabled: true,
    firedThisMonth: 1,
    lastFired: "Nov 1, 6:00 am",
    fireDays: [1],
  },
  {
    id: "brief",
    group: "Prove the results",
    icon: "brief",
    name: "Weekly owner brief",
    when: ["Every", s("day", "Day", "Monday", ["Sunday", "Monday", "Friday"]), "morning"],
    then: ["send you a short brief with one suggested action"],
    channel: "Owner",
    enabled: true,
    firedThisMonth: 4,
    lastFired: "Nov 24, 7:00 am",
    fireDays: [3, 10, 17, 24],
  },
];
