export const deckName = "Deck for Grant";

export const titleSlide = {
  label: "The Repeat Demand Engine for local shops",
  title: "The Repeat Demand Engine",
  titleAccent: "for local shops.",
  body: ["AI demand generation that keeps Canada's neighbourhood shops alive by bringing their own customers back."],
  photo: "/photos/cafe1.jpg",
  photoAlt: "A smiling cafe owner behind the counter of her neighbourhood shop",
};

export const whyNow = {
  label: "Why now",
  title: "Canada's main street is under pressure.",
  stats: [
    {
      value: 37,
      decimals: 0,
      label: "of the smallest firms close within five years",
      short: "of the smallest firms close within five years",
      lines: ["of the smallest firms", "close within five years"],
      key: true,
    },
    {
      value: 52,
      decimals: 0,
      label: "say weak demand is their top constraint",
      short: "say weak demand is their top constraint",
      lines: ["say weak demand is", "their top constraint"],
      key: false,
    },
    {
      value: 31.5,
      decimals: 1,
      label: "more insolvencies in 2025 than the pre-pandemic average",
      short: "more insolvencies than before the pandemic",
      lines: ["more insolvencies in 2025", "than the pre-pandemic average"],
      key: false,
    },
  ],
  compare: { before: "Pre-pandemic", after: "2025" },
  base: [
    { value: 98.2, label: "of Canadian employers" },
    { value: 46.6, label: "of private sector jobs" },
  ],
  baseLabel: "Small businesses are",
  source:
    "Sources: ISED Key Small Business Statistics 2025. CFIB Business Barometer, November 2026. CAIRP Canadian insolvency statistics, 2025.",
};

export const problem = {
  label: "The problem",
  title: "Shops live on regulars. Nothing wins them back.",
  photo: "/photos/cafe3.jpg",
  photoAlt: "A regular customer at the counter of a neighbourhood shop",
  chartLabel: "How a regular drifts away",
  rows: [
    { label: "Weekly coffee regular", usual: 9, gaps: [9, 8, 10, 9, 14, 23] },
    { label: "Six week haircut client", usual: 42, gaps: [42, 40, 43, 41, 58] },
    { label: "Monthly florist customer", usual: 30, gaps: [30, 29, 31, 44, 61] },
  ],
  body: ["Nothing tells the owner when a regular stops coming."],
  cards: [
    { title: "No time", lines: ["The owner is behind", "the counter all day."] },
    { title: "No data", lines: ["The till knows every sale,", "but not who is overdue."] },
    { title: "Tools that wait", lines: ["Loyalty cards sit still until", "the customer returns."] },
  ],
};

export const blockers = {
  label: "Why it stays unsolved",
  title: "Owners cannot fix this alone.",
  items: [
    {
      title: "No time",
      body: "The owner is behind the counter all day.",
      photo: "/photos/cafe5.jpg",
      photoAlt: "A cafe owner pouring drinks during a busy shift",
      position: "68% center",
    },
    {
      title: "No data",
      body: "The till knows every sale, but not who is overdue.",
      photo: "/photos/cafe2.jpg",
      photoAlt: "A shop owner looking at the till",
      position: "88% center",
    },
    {
      title: "Tools that wait",
      body: "Loyalty cards sit still until the customer returns.",
      photo: "/photos/salon3.jpg",
      photoAlt: "A stylist drying a client's hair in a salon",
      position: "60% center",
    },
  ],
};

export const solution = {
  label: "The solution",
  title: "DealJo, the AI",
  titleAccent: "Repeat Demand Engine.",
  body: [
    "AI that connects to the till a shop already uses, learns each customer's rhythm, and reaches out when they drift.",
  ],
  points: ["Reads the till", "Learns the rhythm", "Brings them back"],
  photo: "/photos/bake1.jpg",
  photoAlt: "A neighbourhood bakery counter with a till",
  screenshot: "/images/deck/dashboard.png",
  screenshotAlt: "The DealJo dashboard showing revenue brought back, suggested nudges and monthly goals",
};

export const naas = {
  label: "The innovation",
  title: "Nudge as a Service: one loop, every shop.",
  steps: [
    { title: "Till data in", body: "Every till sale" },
    { title: "Rhythm learned", body: "Each usual gap" },
    { title: "Nudge chosen", body: "Within your limits" },
    { title: "Message sent", body: "SMS, email, Wallet" },
    { title: "Return measured", body: "Proven at the till" },
  ],
  activeStep: 2,
  loop: "The loop runs again for every customer",
  guardrails: [
    "Consent first, CASL compliant",
    "Owner sets the maximum discount",
    "Holdout group proves every result",
    "No app for customers to install",
  ],
};

export const membership = {
  label: "From campaign to membership",
  title: "Every campaign ends in a membership.",
  image: "/images/deck/campaign-flow.png",
  imageAlt: "The DealJo campaign flow: rhythm slips, nudge sent, came back, joined membership",
  keyStage: 2,
  journey: [
    { stage: "First visit", body: "Scans a QR code at the counter." },
    { stage: "Welcome campaign", body: "A second visit offer within 14 days." },
    { stage: "Member", body: "Stamp card and Wallet pass." },
    { stage: "Regular", body: "Rhythm nudges protect the habit." },
    { stage: "Advocate", body: "Asked for a review and a referral." },
  ],
};

export const product = {
  label: "The product today",
  title: "One dashboard. No new app to download for customers.",
  dashboard: "/images/deck/dashboard.png",
  dashboardAlt: "The DealJo owner dashboard for a sample coffee shop",
  dashboardCaption: "Owner dashboard",
  customer: "/images/deck/customer.png",
  customerAlt: "The shop's own customer pages on phones: stamp card, weekly offer and a text message",
  customerCaption: "Customer pages, in the shop's own name",
  defaultTab: "home",
  tabs: [
    { id: "home", title: "Home", lines: ["Revenue brought back,", "nudges and monthly goals."] },
    { id: "campaigns", title: "Campaigns", lines: ["From a slipped rhythm", "to a returning member."] },
    { id: "customer", title: "Customer page", lines: ["Stamp card and offers,", "in the shop's own name."] },
  ],
  campaigns: "/images/deck/campaign-flow.png",
  campaignsAlt: "The DealJo campaign flow: rhythm slips, nudge sent, came back, joined membership",
};

export const proof = {
  label: "Proof by design",
  title: "Every dollar is matched to a till sale.",
  stat: 3120,
  body: ["brought back in one month, from 64 customers who had drifted away."],
  steps: [
    "A small holdout group gets no messages.",
    "Every return is matched to a till sale.",
    "Only the difference counts.",
  ],
  legend: { nudged: "Nudged", holdout: "Holdout", back: "Return", till: "Till sale", counts: "Counts" },
  footnote: "Figures from our sample shop.",
};

export const benefit = {
  label: "Public benefit",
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

export const market = {
  label: "The market, Canada first",
  title: "A clear first market in Canada.",
  stats: [
    { value: 48600, prefix: "", money: false, suffix: "", label: "shops in eight categories", key: true },
    { value: 58, prefix: "About", money: true, suffix: "M", label: "a year, at about $100 a shop", key: false },
    { value: 1200, prefix: "", money: false, suffix: "", label: "paying shops by year three", key: false },
  ],
  chartLabel: "Shops by category",
  categories: [
    { name: "Salons, barbers, spas", count: 20791 },
    { name: "Clothing boutiques", count: 13674 },
    { name: "Fitness centres", count: 4740 },
    { name: "Pet stores", count: 2526 },
    { name: "Pet groomers", count: 2052 },
    { name: "Gift shops", count: 1880 },
    { name: "Florists", count: 1502 },
    { name: "Retail bakeries", count: 1489 },
  ],
  source: "Source: Statistics Canada, Canadian Business Counts, locations with employees, June 2025.",
};

export const project = {
  label: "The first grant project",
  title: "Prove it in 10 Calgary shops.",
  timelineLabel: "Four work packages",
  start: "Start",
  end: "Month 6",
  work: [
    { title: "Customer discovery", body: "Interviews with 40 Calgary shop owners." },
    { title: "Working prototype", body: "The rhythm engine on a real shop till, sending real nudges." },
    { title: "Pilot testing", body: "10 design partner shops live, each with a holdout." },
    { title: "Pricing and proof", body: "Test the $67 and $199 plans. Publish the results." },
  ],
  budget: { value: 100000, label: "project budget, six months" },
  grant: { value: 75000, label: "requested from the grant, 75%", share: 75 },
  own: { value: 25000, label: "own cash, 25%", share: 25 },
};

export const programs = {
  label: "Funding programs",
  title: "Five programs DealJo fits.",
  columns: ["Now", "Every year", "Year two"],
  headers: { program: "Program", pays: "What it pays" },
  rows: [
    {
      program: "Venture Development Grant",
      runBy: "Alberta Innovates",
      pays: "Up to 75% of eligible project costs",
      column: 0,
      action: "Apply first",
      key: true,
    },
    {
      program: "Industrial Research Assistance Program",
      runBy: "National Research Council of Canada",
      pays: "Contributions that are not repaid, plus an adviser",
      column: 0,
      action: "Register",
      key: false,
    },
    {
      program: "SR&ED tax credit",
      runBy: "Canada Revenue Agency",
      pays: "35% of qualifying development spend, refunded",
      column: 1,
      action: "Claim",
      key: false,
    },
    {
      program: "Alberta Innovation Employment Grant",
      runBy: "Government of Alberta",
      pays: "Up to 20% of qualifying Alberta development spend",
      column: 1,
      action: "Claim",
      key: false,
    },
    {
      program: "Regional Artificial Intelligence Initiative",
      runBy: "PrairiesCan",
      pays: "$250,000 to $5M, repaid without interest",
      column: 2,
      action: "Apply",
      key: false,
    },
  ],
  source:
    "Sources: Alberta Innovates, National Research Council of Canada, Canada Revenue Agency, Government of Alberta, PrairiesCan.",
};

export const funding = {
  label: "The funding plan",
  title: "Grant first, then angels, then seed.",
  tracks: [
    {
      order: "First",
      title: "Government grants",
      body: "Public money that takes no ownership stake.",
      amountPrefix: "",
      amount: "Up to 75%",
      amountLabel: "of project costs",
      when: "Now",
      key: true,
    },
    {
      order: "Second",
      title: "Angel investors",
      body: "Calgary angels supply the company's share.",
      amountPrefix: "",
      amount: "25%",
      amountLabel: "the matching cash",
      when: "Alongside the first grant",
      key: false,
    },
    {
      order: "Third",
      title: "Seed round",
      body: "Raised once real shops prove the results.",
      amountPrefix: "About",
      amount: "$600,000",
      amountLabel: "seed round",
      when: "After the pilot",
      key: false,
    },
  ],
};

export const model = {
  label: "Business model",
  title: "Simple monthly plans, strong margins.",
  plans: [
    { name: "Free", price: "$0", caption: "/month" },
    { name: "Grow", price: "$67", caption: "/month" },
    { name: "Pro", price: "$199", caption: "/month" },
    { name: "Custom", price: "4+", caption: "locations" },
  ],
  average: { value: 100, label: "average revenue per shop per month" },
  axis: [
    { label: "Free", price: 0 },
    { label: "Grow", price: 67 },
    { label: "Pro", price: 199 },
  ],
  axisMax: 199,
  margin: { value: 80, label: "gross margin" },
  about: "About",
};

export const closing = {
  label: "Next steps",
  title: "Help us prove it in 10 Calgary shops.",
  steps: [
    "Meet an Alberta Innovates Technology Development Advisor",
    "Submit the Venture Development Grant application",
    "Register with the Industrial Research Assistance Program",
    "Sign the first 5 Calgary design partner shops",
  ],
  name: "Meherul Mizu",
  role: "Founder",
  site: "dealjo.com",
  photo: "/photos/cafe4.jpg",
  photoAlt: "A shop owner smiling as a regular customer pays at the counter",
};

export const how = {
  title: "Nudge as a Service: one loop, every shop.",
  defaultStep: 2,
  loop: "The loop runs again for every customer",
  steps: [
    { title: "Till data in", example: "Every sale arrives from the till the shop already uses." },
    { title: "Rhythm learned", example: "A weekly coffee regular usually returns every 9 days." },
    { title: "Nudge chosen", example: "At 23 days with no visit, an offer is chosen within the owner's limits." },
    { title: "Message sent", example: "A text in the shop's own voice goes out with the offer." },
    { title: "Return measured", example: "The visit that follows is matched to a till sale." },
  ],
};

export const innovation = {
  title: "Three things no loyalty tool does today.",
  newLabel: "New",
  proveLabel: "To prove",
  rows: [
    { title: "Timing to each customer's rhythm", prove: "Accuracy from 8 to 12 weeks of data" },
    { title: "AI messages in the shop's voice", prove: "Owners approve messages unedited" },
    { title: "Revenue measured against a holdout", prove: "Enough customers for a reliable result" },
  ],
};

export const value = {
  title: "Every dollar is matched to a till sale.",
  methodLabel: "How the proof works",
  steps: ["A holdout group gets no messages.", "Every return is matched to a sale.", "Only the difference counts."],
  sliders: {
    regulars: { label: "Number of regulars", min: 100, max: 2000, step: 50, value: 600 },
    share: { label: "Share who drift in a year", min: 5, max: 50, step: 5, value: 30 },
    spend: { label: "Average spend per visit", min: 5, max: 50, step: 1, value: 12 },
  },
  visitsPerYear: 52,
  broughtBackOneIn: 3,
  plan: 67,
  results: {
    lost: "Revenue lost in a year",
    back: "Brought back per month",
    multiple: "Return on the $67/month plan",
  },
  footnote: "Assumes one visit a week and 1 in 3 drifting regulars brought back. Figures from our sample shop.",
};

export const marketShare = {
  label: "Market share",
  shops: 48600,
  roundTo: 50,
  yearlyPerShop: 1200,
  minTenths: 3,
  maxTenths: 50,
  defaultTenths: 25,
  milestones: [
    { tenths: 3, label: "Year one" },
    { tenths: 10, label: "Year two" },
    { tenths: 25, label: "Year three" },
  ],
  shopsLabel: "paying shops",
  revenuePrefix: "About",
  revenueLabel: "a year in revenue",
};

export const competitors = {
  title: "Loyalty tools wait. DealJo brings them back.",
  tagline: "Repeat Demand Engine",
  rivals: [
    { id: "owner", name: "Owner.com", kind: "Restaurant platform" },
    { id: "square", name: "Square Loyalty", kind: "Loyalty add-on" },
    { id: "tapmango", name: "TapMango", kind: "Loyalty platform" },
    { id: "kangaroo", name: "Kangaroo", kind: "Rewards platform" },
  ],
  rows: [
    {
      label: "Built for",
      dealjo: "Every local shop",
      them: { owner: "Restaurants", square: "Shops on Square", tapmango: "Food and retail", kangaroo: "Retail, services" },
    },
    {
      label: "Connects to",
      dealjo: "The till you have",
      them: { owner: "Its own ordering", square: "Square only", tapmango: "Major tills", kangaroo: "Selected tills" },
    },
    {
      label: "Reaches out",
      dealjo: "Each customer's rhythm",
      them: {
        owner: "Auto follow-ups",
        square: "Set-up campaigns",
        tapmango: "Rules you set once",
        kangaroo: "AI picks timing",
      },
    },
    {
      label: "AI does",
      dealjo: "Predicts, writes, sends",
      them: {
        owner: "Search, ordering",
        square: "Writes promotions",
        tapmango: "Not published",
        kangaroo: "Churn prediction",
      },
    },
    {
      label: "Proof",
      dealjo: "Holdout group proof",
      them: {
        owner: "None published",
        square: "None published",
        tapmango: "None published",
        kangaroo: "None published",
      },
    },
    {
      label: "Price",
      dealjo: "Free, then $67/month",
      them: { owner: "From $299/month", square: "Paid add-ons", tapmango: "Demo first", kangaroo: "From US$79/month" },
    },
  ],
  quiet: ["None published", "Not published", "Demo first"],
  source: "Based on each company's public website, December 2026.",
};

export const problemStory = {
  title: "Shops live on regulars. Nothing wins them back.",
  scenes: [
    {
      chip: "Every 9 days",
      title: "Sam is a regular.",
      line: "Same order, every time.",
      src: "/images/deck-grant/story-regular.jpg",
      alt: "A regular customer chatting with the owner at a cafe counter",
    },
    {
      chip: "Day 23",
      title: "He stops coming.",
      line: "His table sits empty.",
      src: "/images/deck-grant/story-empty.jpg",
      alt: "Empty cafe tables seen from above",
    },
    {
      chip: "Day 60",
      title: "Nobody notices.",
      line: "The till stays silent.",
      src: "/images/deck-grant/story-owner.jpg",
      alt: "A cafe owner working alone behind the counter with his back turned",
    },
    {
      chip: "The result",
      title: "The shop closes.",
      line: "One lost regular at a time.",
      src: "/images/deck-grant/story-closed.jpg",
      alt: "A closed sign hanging in a shop window",
    },
  ],
  reasons: [
    { title: "No time", line: "The owner is behind the counter all day." },
    { title: "No data", line: "The till sees sales, not who is overdue." },
    { title: "Tools that wait", line: "Loyalty cards sit still until he returns." },
  ],
};
