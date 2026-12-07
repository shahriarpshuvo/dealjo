export const swot = {
  title: "Where we are strong, where we are exposed.",
  boxes: [
    {
      id: "strengths",
      letter: "S",
      title: "Strengths",
      key: true,
      points: [
        "Times each customer's own rhythm",
        "Proves revenue at the till",
        "Works with the till a shop already has",
      ],
    },
    {
      id: "weaknesses",
      letter: "W",
      title: "Weaknesses",
      key: false,
      points: ["No paying shops yet", "Depends on till connections", "A small team"],
    },
    {
      id: "opportunities",
      letter: "O",
      title: "Opportunities",
      key: false,
      points: ["48,600 Canadian shops", "AI now affordable for small shops", "Public funding for small business"],
    },
    {
      id: "threats",
      letter: "T",
      title: "Threats",
      key: false,
      points: [
        "Till providers adding their own tools",
        "Anti-spam rules tightening",
        "Shops closing before they can adopt",
      ],
    },
  ],
};

export type CanvasId =
  | "partners"
  | "activities"
  | "resources"
  | "value"
  | "relationship"
  | "channels"
  | "customers"
  | "costs"
  | "revenue";

export const canvas: {
  title: string;
  boxes: { id: CanvasId; title: string; lines: [string, string]; links: CanvasId[] }[];
} = {
  title: "How DealJo creates and captures value.",
  boxes: [
    {
      id: "partners",
      title: "Partners",
      lines: ["Till providers, messaging", "carriers, Alberta Innovates"],
      links: ["activities", "resources", "costs"],
    },
    {
      id: "activities",
      title: "Key activities",
      lines: ["Rhythm engine, till", "connections, messaging"],
      links: ["partners", "resources", "value", "costs"],
    },
    {
      id: "resources",
      title: "Key resources",
      lines: ["The model, the data", "and the team"],
      links: ["partners", "activities", "value", "costs"],
    },
    {
      id: "value",
      title: "Value",
      lines: ["Regulars brought back,", "and proof of it"],
      links: ["customers", "channels", "relationship", "revenue"],
    },
    {
      id: "relationship",
      title: "Relationship",
      lines: ["Self serve, with a weekly", "brief to the owner"],
      links: ["value", "customers"],
    },
    {
      id: "channels",
      title: "Channels",
      lines: ["Till app stores, business", "associations, referrals"],
      links: ["value", "customers"],
    },
    {
      id: "customers",
      title: "Customers",
      lines: ["Independent local shops", "in Canada"],
      links: ["value", "channels", "relationship", "revenue"],
    },
    {
      id: "costs",
      title: "Costs",
      lines: ["Product team, messages,", "hosting, support"],
      links: ["partners", "activities", "resources"],
    },
    {
      id: "revenue",
      title: "Revenue",
      lines: ["Monthly or yearly", "subscription"],
      links: ["value", "customers"],
    },
  ],
};

export const pricing = {
  title: "Simple pricing, free to start.",
  billing: { yearly: "Yearly", monthly: "Monthly" },
  badge: "Recommended",
  plans: [
    {
      id: "free",
      name: "Free",
      yearly: "$0",
      monthly: "$0",
      per: "/month",
      key: false,
      features: ["Basic loyalty rewards", "Basic revenue report", "1 location"],
    },
    {
      id: "grow",
      name: "Grow",
      yearly: "$67",
      monthly: "$89",
      per: "/month",
      key: true,
      features: ["Everything in Free", "Connects to your till", "Bring-back automations"],
    },
    {
      id: "pro",
      name: "Pro",
      yearly: "$199",
      monthly: "$249",
      per: "/month",
      key: false,
      features: ["Everything in Grow", "Holdout proof of revenue", "Weekly owner brief"],
    },
    {
      id: "custom",
      name: "Custom",
      yearly: "4+",
      monthly: "4+",
      per: "locations",
      key: false,
      features: ["Everything in Pro", "Several tills connected", "Priced by quote"],
    },
  ],
};

export const unit = {
  title: "Every shop pays for itself in five months.",
  cardLabel: "One shop, one month",
  revenue: "$100 revenue",
  costLabel: "$22 cost to serve",
  costs: [
    { label: "Messages", amount: 9, tone: "bg-foreground" },
    { label: "AI and hosting", amount: 5, tone: "bg-foreground/70" },
    { label: "Payments", amount: 3, tone: "bg-foreground/45" },
    { label: "Support", amount: 5, tone: "bg-foreground/25" },
  ],
  profit: { amount: 78, label: "gross profit a month" },
  figures: [
    { value: 5, prefix: "", money: false, suffix: " months", label: "to pay back a new shop" },
    { value: 400, prefix: "", money: true, suffix: "", label: "to win one paying shop" },
    { value: 1950, prefix: "About", money: true, suffix: "", label: "lifetime profit per shop" },
  ],
};

export const breakEven = {
  title: "Break-even in 12 months, at 150 shops.",
  chartLabel: "Monthly, in dollars",
  legend: { contribution: "Contribution from paying shops", cost: "Running cost" },
  serve: 22,
  churnDivisor: 25,
  growth: { start: 3, mid: 12, end: 24, midShops: 150, endShops: 500 },
  axisMax: 40000,
  outputs: { shops: "shops to break even", month: "break-even month", beyond: "24+" },
  note: { before: "Each shop contributes", after: "a month after replacing shops that leave." },
  sliders: {
    cost: { label: "Monthly running cost", min: 5000, max: 25000, step: 100, initial: 9300 },
    win: { label: "Cost to win a shop", min: 200, max: 800, step: 25, initial: 400 },
    price: { label: "Average price", min: 60, max: 160, step: 5, initial: 100 },
  },
};

export const gtm = {
  title: "Calgary first, then every Canadian main street.",
  from: "Calgary",
  to: "Canada",
  detail: { channel: "Channel", target: "Target" },
  stages: [
    {
      id: "beta",
      name: "Beta",
      months: "Months 1 to 3",
      channel: "Direct to Calgary shop owners",
      target: "10 design partner shops",
    },
    {
      id: "v1",
      name: "Version 1",
      months: "Months 4 to 5",
      channel: "Till app stores and local business associations",
      target: "Open to paying shops",
    },
    {
      id: "v2",
      name: "Version 2",
      months: "Month 6 onward",
      channel: "Referrals and partners across Canada",
      target: "150 paying shops by month 12",
    },
  ],
  channelsLabel: "Channels",
  channels: ["Till app stores", "Business improvement areas", "Shop to shop referrals"],
  budget: { value: 50000, label: "go to market budget, six months" },
};

export type ScenarioId = "conservative" | "base" | "strong";

export const plan: {
  title: string;
  chartLabel: string;
  years: string[];
  scenarios: { id: ScenarioId; name: string; shops: [number, number, number] }[];
  initial: ScenarioId;
  revenuePerShop: number;
  market: number;
  breakEvenShops: number;
  breakEven: string;
  captions: { shops: string; revenue: string; share: string };
} = {
  title: "150 shops in year one, 1,200 by year three.",
  chartLabel: "Paying shops",
  years: ["Year 1", "Year 2", "Year 3"],
  scenarios: [
    { id: "conservative", name: "Conservative", shops: [75, 250, 600] },
    { id: "base", name: "Base", shops: [150, 500, 1200] },
    { id: "strong", name: "Strong", shops: [300, 1000, 2400] },
  ],
  initial: "base",
  revenuePerShop: 1200,
  market: 48600,
  breakEvenShops: 150,
  breakEven: "Break-even, month",
  captions: { shops: "paying shops", revenue: "yearly recurring revenue", share: "market share" },
};

export const budget = {
  title: "$150,000 takes DealJo to market in six months.",
  months: ["Month 1", "Month 2", "Month 3", "Month 4", "Month 5", "Month 6"],
  phases: [
    {
      id: "beta",
      name: "Beta",
      amount: 50000,
      span: "col-span-3",
      ships: "A simple, lovable, complete product for the first shops.",
    },
    { id: "v1", name: "Version 1", amount: 25000, span: "col-span-2", ships: "Most features." },
    { id: "v2", name: "Version 2", amount: 25000, span: "col-span-1", ships: "All the advanced features." },
  ],
  market: { name: "Go to market", body: "Winning the first shops, alongside the build", amount: 50000 },
  shipsLabel: "What ships in",
  total: { value: 150000, label: "total over six months" },
};

export const funding = {
  title: "Bootstrapped so far. A grant finishes the build.",
  total: { value: 150000, label: "to build and launch in six months" },
  sourcesLabel: "Where it comes from",
  sources: [
    { amount: 50000, label: "Invested by the founders", share: "33%", key: false },
    { amount: 100000, label: "Requested to complete the build and launch", share: "67%", key: true },
  ],
  usesLabel: "Where it goes",
  uses: [
    { name: "Beta", amount: 50000 },
    { name: "Version 1", amount: 25000 },
    { name: "Version 2", amount: 25000 },
    { name: "Go to market", amount: 50000 },
  ],
  facts: ["Development already under way", "Founder funded, no outside money"],
};

export const benefit = {
  title: "Revenue goes back to Canadian main streets.",
  cardLabel: "One shop, one month",
  cost: { value: 67, label: "Grow plan, per month" },
  back: { value: 3120, label: "Brought back, per month" },
  yearly: { value: 37440, label: "brought back a year" },
  multiple: { value: 46, label: "return on the $67 plan" },
  national: { value: 45, label: "a year back to Canadian main streets, across 1,200 shops by year three" },
  jobs: { value: "5.8 million", label: "Canadians work in small businesses. Open shops keep those jobs." },
  footnote: "Figures from our sample shop.",
};

export const team = {
  title: "The people who will build it.",
  founder: {
    name: "Meherul Mizu",
    role: "Founder",
    photo: "/images/deck-grant/founder-4.jpg",
  },
  roles: [
    {
      role: "Engineering Lead",
      body: "Builds the rhythm engine and the till connections.",
      name: "Shahriar P. Shuvo",
      photo: "/images/deck-grant/team-shahriar-4.jpg",
    },
    {
      role: "Design Lead",
      body: "Shapes the product shop owners use every day.",
      name: "Sohanur Joy",
      photo: "/images/deck-grant/team-sohanur-4.jpg",
    },
    {
      role: "Customer Success Lead",
      body: "Onboards each shop and keeps it getting results.",
      name: "Elena Wilson",
      photo: "/images/deck-grant/team-elena-4.jpg",
    },
  ],
};

export const closing = {
  title: "Thank you.",
  line: "Help us prove it in 10 Calgary shops.",
  name: "Meherul Mizu",
  role: "Founder",
  site: "dealjo.com",
  founderPhoto: "/images/deck-grant/founder-4.jpg",
  photo: "/photos/cafe4.jpg",
  photoAlt: "A shop owner smiling as a regular customer pays at the counter",
};
