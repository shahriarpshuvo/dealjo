import type { BranchId } from "@/lib/dashboard-data";

export type ReviewSource = "google" | "app";

export interface Review {
  id: string;
  customer: string;
  initials: string;
  rating: number;
  body: string;
  branch: BranchId;
  date: string;
  source: ReviewSource;
  reply?: string;
}

export const branchAverage: Record<BranchId, number> = { kensington: 4.7, bridgeland: 4.6, inglewood: 4.4 };
export const reviewMonth = "2026-11";

export const reviews: Review[] = [
  {
    id: "rv1",
    customer: "Priya Natarajan",
    initials: "PN",
    rating: 5,
    body: "Got a text saying my usual oat flat white was waiting with a free pastry. Came in the next morning, the barista already knew my order. Small thing, felt really good.",
    branch: "kensington",
    date: "2026-11-24",
    source: "google",
  },
  {
    id: "rv2",
    customer: "Tom Becker",
    initials: "TB",
    rating: 4,
    body: "Great cortado and the new window seats are lovely. Line was long around 8:15, would be nice to have mobile pickup.",
    branch: "bridgeland",
    date: "2026-11-23",
    source: "app",
  },
  {
    id: "rv3",
    customer: "Aisha Rahman",
    initials: "AR",
    rating: 5,
    body: "Best chai latte in Inglewood, not too sweet. The staff remembered I had been away for a few weeks and welcomed me back.",
    branch: "inglewood",
    date: "2026-11-22",
    source: "google",
  },
  {
    id: "rv4",
    customer: "Daniel Okafor",
    initials: "DO",
    rating: 3,
    body: "Coffee is solid but my almond croissant was a day old. Expected better for the price.",
    branch: "kensington",
    date: "2026-11-21",
    source: "google",
  },
  {
    id: "rv5",
    customer: "Hannah Leclerc",
    initials: "HL",
    rating: 5,
    body: "Used my birthday reward on a pour over and a cookie. Such a nice touch, and the Ethiopian single origin was delicious.",
    branch: "bridgeland",
    date: "2026-11-19",
    source: "app",
    reply: "Happy birthday Hannah, so glad you liked the Yirgacheffe. See you soon.",
  },
  {
    id: "rv6",
    customer: "Marcus Lee",
    initials: "ML",
    rating: 5,
    body: "My go to spot before work. Fast, friendly, and they actually get the extra hot right.",
    branch: "kensington",
    date: "2026-11-17",
    source: "google",
    reply: "Thanks Marcus, extra hot is a craft. Have a great week.",
  },
  {
    id: "rv7",
    customer: "Sofia Alvarez",
    initials: "SA",
    rating: 2,
    body: "Waited 15 minutes for two drinks on Saturday and nobody said anything. Drinks were fine once they came.",
    branch: "inglewood",
    date: "2026-11-15",
    source: "app",
  },
  {
    id: "rv8",
    customer: "Ben Whitfield",
    initials: "BW",
    rating: 5,
    body: "The pumpkin spice cold foam is unreal. Brought my whole office here for a meeting and everyone loved it.",
    branch: "bridgeland",
    date: "2026-11-12",
    source: "google",
    reply: "Thank you Ben, your team is welcome back anytime.",
  },
  {
    id: "rv9",
    customer: "Grace Kim",
    initials: "GK",
    rating: 4,
    body: "Cozy, good wifi, great matcha. Gets loud on weekends but that is part of the charm.",
    branch: "kensington",
    date: "2026-11-09",
    source: "google",
  },
  {
    id: "rv10",
    customer: "Liam O'Connor",
    initials: "LO",
    rating: 5,
    body: "Came back after the win back offer and remembered why I liked this place. Banana bread is the best in Calgary.",
    branch: "kensington",
    date: "2026-11-06",
    source: "app",
    reply: "Welcome back Liam, the banana bread missed you too.",
  },
  {
    id: "rv11",
    customer: "Noor Haddad",
    initials: "NH",
    rating: 5,
    body: "Friendly team and a beautiful flat white. Love that they use local milk.",
    branch: "inglewood",
    date: "2026-11-03",
    source: "google",
    reply: "Thanks Noor, we love working with Vital Green Farms.",
  },
  {
    id: "rv12",
    customer: "Ethan Moore",
    initials: "EM",
    rating: 4,
    body: "Good espresso, friendly staff. Seating fills up fast at lunch.",
    branch: "bridgeland",
    date: "2026-10-28",
    source: "google",
    reply: "Thanks Ethan, we are adding a few more stools by the window.",
  },
];
