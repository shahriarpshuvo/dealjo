export const shop = {
  name: "Juniper Coffee",
  area: "Kensington, Calgary",
  owner: "Maya",
  plan: "Grow",
  initials: "JC",
  accent: "#C9622B",
};

export const thisMonth = {
  customersBroughtBack: 64,
  customersDelta: 12,
  revenueBroughtBack: 3120,
  aboutToDrift: 23,
};

export const returningByWeek = [
  { week: "W1", label: "7 weeks ago", count: 11, ours: false },
  { week: "W2", label: "6 weeks ago", count: 13, ours: false },
  { week: "W3", label: "5 weeks ago", count: 12, ours: false },
  { week: "W4", label: "4 weeks ago", count: 17, ours: false },
  { week: "W5", label: "3 weeks ago", count: 19, ours: true },
  { week: "W6", label: "2 weeks ago", count: 22, ours: true },
  { week: "W7", label: "Last week", count: 25, ours: true },
  { week: "W8", label: "This week", count: 30, ours: true },
];

export const switchedOnWeek = 5;

export type CustomerStatus = "regular" | "drifting" | "lapsed" | "new";

export interface Customer {
  id: string;
  name: string;
  initials: string;
  rhythmDays: number;
  lastVisitDaysAgo: number;
  visits: number;
  favourite: string;
  status: CustomerStatus;
}

export const customers: Customer[] = [
  { id: "c01", name: "Sam Okafor", initials: "SO", rhythmDays: 9, lastVisitDaysAgo: 16, visits: 41, favourite: "Oat flat white", status: "drifting" },
  { id: "c02", name: "Priya Lal", initials: "PL", rhythmDays: 7, lastVisitDaysAgo: 13, visits: 28, favourite: "Chai latte", status: "drifting" },
  { id: "c03", name: "Dana Morin", initials: "DM", rhythmDays: 14, lastVisitDaysAgo: 25, visits: 19, favourite: "Almond cappuccino", status: "drifting" },
  { id: "c04", name: "Elena Rossi", initials: "ER", rhythmDays: 6, lastVisitDaysAgo: 2, visits: 52, favourite: "Cortado", status: "regular" },
  { id: "c05", name: "Marcus Chen", initials: "MC", rhythmDays: 4, lastVisitDaysAgo: 1, visits: 67, favourite: "Cold brew", status: "regular" },
  { id: "c06", name: "Aisha Rahman", initials: "AR", rhythmDays: 10, lastVisitDaysAgo: 4, visits: 33, favourite: "Matcha latte", status: "regular" },
  { id: "c07", name: "Tom Nguyen", initials: "TN", rhythmDays: 8, lastVisitDaysAgo: 3, visits: 24, favourite: "Iced americano", status: "regular" },
  { id: "c08", name: "Grace Park", initials: "GP", rhythmDays: 5, lastVisitDaysAgo: 6, visits: 45, favourite: "Honey latte", status: "regular" },
  { id: "c09", name: "Omar Haddad", initials: "OH", rhythmDays: 12, lastVisitDaysAgo: 48, visits: 15, favourite: "Turkish coffee", status: "lapsed" },
  { id: "c10", name: "Lucia Ferreira", initials: "LF", rhythmDays: 9, lastVisitDaysAgo: 62, visits: 21, favourite: "Mocha", status: "lapsed" },
  { id: "c11", name: "Nora Whitfield", initials: "NW", rhythmDays: 0, lastVisitDaysAgo: 1, visits: 1, favourite: "Blueberry scone", status: "new" },
  { id: "c12", name: "Jonah Beaulieu", initials: "JB", rhythmDays: 0, lastVisitDaysAgo: 5, visits: 2, favourite: "Pour over, Ethiopia", status: "new" },
];

export interface Automation {
  id: string;
  name: string;
  on: boolean;
  result: string;
}

export interface AutomationGroup {
  id: string;
  title: string;
  blurb: string;
  automations: Automation[];
}

export const automationGroups: AutomationGroup[] = [
  {
    id: "bring-back",
    title: "Bring customers back",
    blurb: "Reach each customer at the moment their own rhythm starts to slip.",
    automations: [
      { id: "rhythm", name: "Rhythm nudges", on: true, result: "31 returned" },
      { id: "second-visit", name: "Second-visit converter", on: true, result: "18 of 26 returned" },
      { id: "win-back", name: "Win-back ladder", on: true, result: "9 returned" },
    ],
  },
  {
    id: "fill-demand",
    title: "Fill demand when you need it",
    blurb: "Fill quiet hours with the customers who are most likely to say yes.",
    automations: [
      { id: "slow-hour", name: "Slow-hour filler", on: false, result: "52 nearby" },
      { id: "smart-offers", name: "Smart offers with guardrails", on: false, result: "23 eligible" },
      { id: "moments", name: "Moment triggers", on: true, result: "7 returned" },
    ],
  },
  {
    id: "grow-basket",
    title: "Grow the basket",
    blurb: "Suggest the next thing each customer is likely to want.",
    automations: [
      { id: "refill", name: "Refill reminders", on: false, result: "38 due" },
      { id: "upsell", name: "Upsell after purchase", on: false, result: "14 accepted" },
      { id: "pre-order", name: "Pre-order prompts", on: false, result: "21 regulars" },
    ],
  },
  {
    id: "word-of-mouth",
    title: "Grow word of mouth",
    blurb: "Turn good visits into reviews, referrals and regulars who feel seen.",
    automations: [
      { id: "reviews", name: "Review routing", on: true, result: "11 reviews" },
      { id: "referrals", name: "Referral moments", on: false, result: "6 ready" },
      { id: "vip", name: "VIP recognition", on: false, result: "27 VIPs" },
    ],
  },
  {
    id: "prove",
    title: "Prove the results",
    blurb: "Every return is tracked back to the till, not assumed.",
    automations: [
      { id: "revenue", name: "Revenue brought back", on: true, result: "$3,120" },
      { id: "brief", name: "Weekly owner brief", on: false, result: "4 sent" },
    ],
  },
];

export const weeklyActivity = [
  { automation: "Rhythm nudges", detail: "42 sent, 14 customers returned", daysAgo: 1 },
  { automation: "Second-visit converter", detail: "9 welcome offers sent, 4 returned", daysAgo: 2 },
  { automation: "Win-back ladder", detail: "Day 30 reminder to 11 customers", daysAgo: 3 },
  { automation: "Review routing", detail: "6 review requests, 3 new reviews", daysAgo: 4 },
  { automation: "Moment triggers", detail: "Birthday offer to 4 customers, 2 returned", daysAgo: 5 },
];

export const nextAction = {
  title: "Nudge 23 customers who are about to drift",
  body: "They usually visit every 7 to 14 days and are now 3 to 7 days late. Sending a rhythm nudge now usually brings back about 1 in 3.",
  button: "Send 23 nudges",
};

export const customerPass = {
  visits: 7,
  visitsNeeded: 9,
  reward: "free coffee",
  streak: 4,
  tier: "Insider",
  offer: "A new oat drink, on us this week",
};
