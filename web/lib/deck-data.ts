export type SlideTheme = "light" | "dark";

export type PlaceholderId = "homepage-hero" | "dashboard" | "phone" | "campaigns";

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
    slide: 5,
    label: "Homepage screenshot",
    ratio: "16:9",
    aspect: 16 / 9,
    src: "/images/deck/homepage.png",
    alt: "The DealJo homepage with the headline Turn first visits into repeat buys and the dashboard below it",
    position: "center top",
  },
  {
    id: "dashboard",
    slide: 9,
    label: "Dashboard screenshot",
    ratio: "16:10",
    aspect: 16 / 10,
    src: "/images/deck/dashboard.png",
    alt: "The DealJo dashboard for Juniper Coffee showing revenue brought back, suggested nudges and monthly goals",
    position: "left top",
  },
  {
    id: "phone",
    slide: 11,
    label: "Customer page screenshot",
    ratio: "16:15",
    aspect: 640 / 600,
    src: "/images/deck/customer.png",
    alt: "Juniper Coffee's own customer pages on four phones: welcome, stamp card, weekly offer and a text message",
    position: "center",
  },
  {
    id: "campaigns",
    slide: 8,
    label: "Campaigns screenshot",
    ratio: "4:1",
    aspect: 1164 / 290,
    src: "/images/deck/campaign-flow.png",
    alt: "The DealJo campaigns page showing the steps from a missed visit to a nudge, a return and a membership",
    position: "left top",
  },
];

export const pressureStats = [
  {
    value: "37%",
    label: "of Canada's smallest businesses close within five years",
    source: "ISED, firms starting with 1 to 4 employees",
  },
  {
    value: "52%",
    label: "of small businesses say weak demand is their top constraint",
    source: "CFIB Business Barometer, November 2026",
  },
  {
    value: "31.5%",
    label: "more business insolvencies in 2025 than the pre-pandemic average",
    source: "CAIRP, from Superintendent of Bankruptcy data",
  },
];

export const pressureSource =
  "Sources: ISED Key Small Business Statistics 2025. CFIB Business Barometer, November 2026. CAIRP Canadian insolvency statistics, 2025.";

export const problemPoints = [
  "It sits in one neighbourhood, so few new customers ever walk in.",
  "First-time customers who never come back for a second visit.",
  "Regulars who slip from weekly to monthly, then stop.",
  "An owner with no time, no data and no system to act.",
];

export const blockers = [
  {
    title: "No time",
    body: "The owner is behind the counter all day. Marketing happens after closing, if it happens at all.",
  },
  {
    title: "No data",
    body: "The till knows every sale but not who is overdue. Nobody tells the owner a regular has gone quiet.",
  },
  {
    title: "Tools that wait",
    body: "Loyalty cards and points apps sit still until the customer returns on their own. Most never do.",
  },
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

export const naasFlow = [
  { title: "Till data in", body: "Every sale and visit flows in from the point of sale the shop already uses." },
  { title: "Rhythm learned", body: "The engine learns how often each customer normally comes back." },
  { title: "Nudge chosen", body: "When someone runs late, it picks the right offer inside the owner's limits." },
  { title: "Message sent", body: "SMS, email or a Wallet pass, in the shop's own name and voice." },
  { title: "Return measured", body: "The next sale at the till proves the nudge worked and joins the customer up." },
];

export const naasGuardrails = [
  "Customer consent first, CASL compliant",
  "Owner sets the maximum discount",
  "Holdout group proves every result",
  "No app for customers to install",
];

export const journey = [
  { stage: "First visit", body: "The customer scans a QR code at the counter and joins in seconds." },
  { stage: "Welcome campaign", body: "A second visit offer arrives within 14 days." },
  { stage: "Member", body: "A stamp card and Wallet pass keep the shop in their pocket." },
  { stage: "Regular", body: "Rhythm nudges protect the habit whenever it starts to slip." },
  { stage: "Advocate", body: "Happy regulars are asked for a review and a referral." },
];

export const funnel = [
  { label: "Nudges sent", value: 182 },
  { label: "Customers who came back", value: 64 },
  { label: "Joined the membership", value: 38 },
  { label: "Now visiting on a rhythm", value: 26 },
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
    value: 48600,
    label: "Canadian shops in our first eight categories",
    caption: "Employer locations, Statistics Canada, June 2025",
  },
  {
    value: 75,
    prefix: "$",
    suffix: "M",
    label: "Yearly market in Canada",
    caption: "At about $129 a month per paying shop",
  },
  {
    value: 1.9,
    decimals: 1,
    prefix: "$",
    suffix: "M",
    label: "Year three target",
    caption: "From 1,200 paying shops, 2.5% of the market",
  },
];

export const marketNote =
  "Not counted: cafes, and owner-run shops with no employees, which makes this a floor. Canada has 1,079,188 small businesses (ISED, 2024). The United States follows once Canada is proven.";

export const marketCategories = [
  "Salons",
  "Barbers",
  "Spas",
  "Boutiques",
  "Bakeries",
  "Florists",
  "Pet stores and groomers",
  "Fitness studios",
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
  { weeks: "Weeks 5 to 10", title: "Build", body: "First till connection, branded page, first complete loop." },
  { weeks: "Weeks 11 to 13", title: "Launch", body: "Public launch, self-serve sign-up, case studies." },
];

export const gtmNext =
  "Then Square, Lightspeed and Clover across Canada. The United States follows once Canada is proven.";

export const scenarios = [
  { name: "Conservative", years: ["60", "250", "600"], arr: "About $0.9M" },
  { name: "Base", years: ["120", "500", "1,200"], arr: "About $1.9M" },
  { name: "Strong", years: ["250", "1,000", "2,400"], arr: "About $3.7M" },
];

export const baseCaseGrowth = [
  { label: "Year 1", value: 120, ours: true },
  { label: "Year 2", value: 500, ours: true },
  { label: "Year 3", value: 1200, ours: true },
];

export const impactStats = [
  { value: "$3,120", label: "brought back a month", detail: "From 64 customers who had drifted away." },
  { value: "$37,440", label: "brought back a year", detail: "Revenue the shop was already losing." },
  { value: "35x", label: "return on the Grow plan", detail: "Against $89 a month, or $1,068 a year." },
  { value: "$45M", label: "a year across 1,200 shops", detail: "Returned to Canadian main streets by year three." },
];

export const impactNote =
  "Small businesses employ 5.8 million Canadians, 46.6% of private sector jobs (ISED, 2024). Every shop that stays open keeps those jobs on its street.";

export const fundingTracks = [
  {
    order: "First",
    title: "Government grants",
    amount: "Up to 75% of project costs",
    body: "Money that takes no ownership. Alberta and Canada both fund new technology that helps small businesses grow.",
    when: "Now",
  },
  {
    order: "Second",
    title: "Angel investors",
    amount: "The matching cash",
    body: "Grants ask the company to pay part of each project. Calgary angels supply that share and the first outside cheques.",
    when: "Alongside the first grant",
  },
  {
    order: "Third",
    title: "Startup funding",
    amount: "About $600,000",
    body: "A seed round once real shops prove the results. Alberta's Accelerate Fund matches angel money in the same round.",
    when: "After the pilot",
  },
];

export const grantPrograms = [
  {
    program: "Venture Development Grant",
    runBy: "Alberta Innovates",
    pays: "Up to 75% of eligible costs for customer discovery, pilots and prototypes",
    fit: "First application",
  },
  {
    program: "Industrial Research Assistance Program",
    runBy: "National Research Council of Canada",
    pays: "Contributions that are not repaid, plus an adviser, for building new technology",
    fit: "Register now",
  },
  {
    program: "SR&ED tax credit",
    runBy: "Canada Revenue Agency",
    pays: "35% of qualifying development spend refunded",
    fit: "Every year",
  },
  {
    program: "Innovation Employment Grant",
    runBy: "Government of Alberta",
    pays: "Up to 20% of qualifying Alberta development spend",
    fit: "Every year",
  },
  {
    program: "Regional Artificial Intelligence Initiative",
    runBy: "PrairiesCan",
    pays: "$250,000 to $5M for bringing AI products to market, repaid without interest",
    fit: "Year two",
  },
];

export const grantProject = {
  headline: "The first grant project: prove it in 10 Calgary shops.",
  detail: "A six month project built from the activities the Venture Development Grant pays for.",
  budget: [
    { value: "$100,000", label: "Proposed project budget" },
    { value: "$75,000", label: "Requested from the grant, 75%" },
    { value: "$25,000", label: "Our own cash, 25%" },
  ],
  work: [
    { title: "Customer discovery", body: "Interviews with 40 Calgary shop owners across salons, cafes and boutiques." },
    { title: "Working prototype", body: "The rhythm engine connected to a real shop till, sending real nudges." },
    { title: "Pilot testing", body: "10 design partner shops live, with a holdout group in each." },
    { title: "Pricing and proof", body: "Test the $89 and $249 plans and publish revenue brought back." },
  ],
};

export const nextSteps = [
  "Meet an Alberta Innovates Technology Development Advisor",
  "Submit the Venture Development Grant application",
  "Register with the Industrial Research Assistance Program",
  "Sign the first 5 Calgary design partner shops",
];

export const useOfFunds = [
  { label: "Product and till integrations", share: "50%", detail: "Square, Clover, Lightspeed and Shopify POS." },
  { label: "Launch and design partners", share: "30%", detail: "Calgary pilot shops, case studies, app store listing." },
  { label: "Team, compliance and operations", share: "20%", detail: "CASL and privacy compliance, support, tooling." },
];

export const milestones = [
  "5 to 10 Calgary design partner shops live in the first 4 weeks",
  "Public launch by week 13",
  "120 paying shops by the end of year one",
  "Proof of revenue brought back, measured at the till",
];
