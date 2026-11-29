export type SlideTheme = "light" | "dark";

export const slideThemes: SlideTheme[] = [
  "dark",
  "light",
  "light",
  "dark",
  "light",
  "light",
  "light",
  "light",
  "dark",
  "light",
  "light",
  "light",
  "light",
  "light",
  "dark",
];

export type PlaceholderId = "homepage-hero" | "dashboard" | "phone";

export interface DeckPlaceholder {
  id: PlaceholderId;
  slide: number;
  label: string;
  ratio: string;
  aspect: number;
  src: string;
  alt: string;
  position: string;
}

export const placeholders: DeckPlaceholder[] = [
  {
    id: "homepage-hero",
    slide: 4,
    label: "Homepage screenshot",
    ratio: "16:9",
    aspect: 16 / 9,
    src: "/images/deck/homepage.png",
    alt: "The DealJo homepage with the headline Turn first visits into repeat buys and the dashboard below it",
    position: "center top",
  },
  {
    id: "dashboard",
    slide: 6,
    label: "Dashboard screenshot",
    ratio: "16:10",
    aspect: 16 / 10,
    src: "/images/deck/dashboard.png",
    alt: "The DealJo dashboard for Juniper Coffee showing revenue brought back, suggested nudges and monthly goals",
    position: "left top",
  },
  {
    id: "phone",
    slide: 8,
    label: "Customer page screenshot",
    ratio: "16:15",
    aspect: 640 / 600,
    src: "/images/deck/customer.png",
    alt: "Juniper Coffee's own customer pages on four phones: welcome, stamp card, weekly offer and a text message",
    position: "center",
  },
];

export const problemPoints = [
  "First-time customers who never return.",
  "Regulars who slip from weekly to monthly, then stop.",
  "Owners with no time or data to act.",
];

export const driftRows = [
  { id: "coffee", label: "Weekly coffee regular", usual: 9, series: [9, 8, 10, 9, 14, 23], unit: "days" },
  { id: "haircut", label: "Six week haircut client", usual: 42, series: [42, 40, 43, 41, 58], unit: "days" },
  { id: "bakery", label: "Friday bakery regular", usual: 7, series: [7, 7, 6, 7, 7], unit: "days" },
  { id: "florist", label: "Monthly florist customer", usual: 30, series: [30, 29, 31, 44, 61], unit: "days" },
];

export const steps = [
  { title: "It reads", body: "Every visit and sale flows in from the till." },
  { title: "It learns", body: "Each customer's rhythm, every 9 days for coffee, every 6 weeks for a haircut." },
  { title: "It acts", body: "SMS, email, Wallet pass or the shop's page, at the right moment." },
  { title: "It proves", body: "Every return tracked to the till." },
];

export const dashboardCallouts = [
  { label: "Revenue brought back", value: "$3,120", key: true },
  { label: "Customers brought back", value: "64", key: false },
  { label: "About to drift", value: "23", detail: "past their usual visit rhythm", key: false },
];

export const automationGroups = [
  {
    title: "Bring customers back",
    description: "Timed to each customer's own rhythm.",
    span: 2 as const,
    rows: [
      { label: "Rhythm nudges", on: true, result: "Week 5" },
      { label: "Second visit converter", on: true, result: "14 days" },
      { label: "Win back ladder", on: true, result: "30, 60, 90 days" },
    ],
  },
  {
    title: "Fill demand",
    description: "Quiet hours filled, margin kept.",
    span: 2 as const,
    rows: [
      { label: "Slow hour filler", on: true, result: "Tue afternoon" },
      { label: "Smart offers with guardrails", on: true, result: "Max discount" },
      { label: "Moment triggers", on: true, result: "Birthdays" },
    ],
  },
  {
    title: "Grow the basket",
    description: "The next purchase, suggested at the right time.",
    span: 2 as const,
    rows: [
      { label: "Refill reminders", on: true, result: "Running low" },
      { label: "Upsell after purchase", on: true, result: "Next buy" },
      { label: "Pre-order prompts", on: true, result: "Thursday" },
    ],
  },
  {
    title: "Grow word of mouth",
    description: "Reviews, referrals and recognition.",
    span: 3 as const,
    rows: [
      { label: "Review routing", on: true, result: "Visit 2 or 3" },
      { label: "Referral moments", on: true, result: "Both rewarded" },
      { label: "VIP recognition", on: true, result: "Top 10%" },
    ],
  },
  {
    title: "Prove the results",
    description: "What came back, in plain numbers.",
    span: 3 as const,
    rows: [
      { label: "Revenue brought back", on: true, result: "Monthly" },
      { label: "Weekly owner brief", on: true, result: "Weekly" },
    ],
  },
];

export const proofSteps = [
  "A small holdout group gets no messages.",
  "Every return is matched to a till sale.",
  "Only the difference counts.",
];

export const marketStats = [
  {
    value: 775,
    prefix: "$",
    suffix: "M",
    label: "Total market, per year",
    caption: "About 500,000 businesses in the US, Canada and UK",
  },
  {
    value: 310,
    prefix: "$",
    suffix: "M",
    label: "Serviceable market, per year",
    caption: "The roughly 40% on supported tills",
  },
  {
    value: 3.1,
    decimals: 1,
    prefix: "$",
    suffix: "M",
    label: "Year three target",
    caption: "From 2,000 paying businesses",
  },
];

export const marketCountries = [
  { name: "US", count: "370,000" },
  { name: "UK", count: "91,000" },
  { name: "Canada", count: "39,000" },
];

export const marketCategories = [
  "Salons",
  "Barbers",
  "Boutiques",
  "Cafés",
  "Bakeries",
  "Florists",
  "Pet stores",
  "Studios",
];

export const plans = [
  { name: "Free", price: "$0" },
  { name: "Grow", price: "$89 a month" },
  { name: "Pro", price: "$249 a month" },
  { name: "Custom", price: "4 or more locations" },
];

export const unitMetrics = [
  { prefix: "About", value: "$129", label: "Average revenue per paying business a month" },
  { prefix: "About", value: "80%", label: "Gross margin" },
  { prefix: "About", value: "$2,500", label: "Lifetime gross profit per business" },
  { prefix: "More than", value: "6x", label: "Return on an acquisition cost below $400" },
];

export const versusRows = [
  { label: "How it works", loyalty: "Waits for the customer to return", dealjo: "Reaches out at the right moment" },
  { label: "What it measures", loyalty: "Points issued and redeemed", dealjo: "Customers and revenue brought back" },
  { label: "Role of rewards", loyalty: "The product", dealjo: "One lever inside the engine" },
  { label: "Customer experience", loyalty: "The same points card for everyone", dealjo: "Branded, personal and playful" },
  { label: "Owner's job", loyalty: "Design and run a program", dealjo: "Approve suggestions, read results" },
];

export const competitors = {
  loyalty: [
    "Kangaroo Rewards",
    "Square Loyalty",
    "Lightspeed loyalty",
    "Marsello",
    "Stamp Me",
    "Smile.io",
    "SwipeSimple",
    "Revetize",
  ],
  reviews: ["Podium", "Birdeye"],
};

export const gtmPhases = [
  { weeks: "Weeks 1 to 4", title: "Recruit", body: "5 to 10 Calgary design partners across salons, cafés and boutiques." },
  { weeks: "Weeks 5 to 10", title: "Build", body: "Shopify POS integration, branded page, first complete loop." },
  { weeks: "Weeks 11 to 13", title: "Launch", body: "Shopify App Store listing, self-serve sign-up, case studies." },
];

export const scenarios = [
  { name: "Conservative", years: ["60", "250", "700"], arr: "About $1.1M" },
  { name: "Base", years: ["150", "700", "2,000"], arr: "About $3.1M" },
  { name: "Strong", years: ["300", "1,500", "4,000"], arr: "About $6.2M" },
];

export const baseCaseGrowth = [
  { label: "Year 1", value: 150, ours: true },
  { label: "Year 2", value: 700, ours: true },
  { label: "Year 3", value: 2000, ours: true },
];

export const useOfFunds = [
  { label: "Product and till integrations", share: "50%" },
  { label: "Launch and design partners", share: "30%" },
  { label: "Team, compliance and operations", share: "20%" },
];
