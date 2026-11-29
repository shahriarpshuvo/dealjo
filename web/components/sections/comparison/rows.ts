import { Gauge, Gift, Route, Smile, UserCheck, type LucideIcon } from "lucide-react";

export type ComparisonRow = {
  icon: LucideIcon;
  label: string;
  loyalty: string;
  dealjo: string;
};

export const comparisonRows: ComparisonRow[] = [
  { icon: Route, label: "How it works", loyalty: "Waits for customers to come back", dealjo: "Reaches out the moment a regular slips" },
  { icon: Gauge, label: "What it measures", loyalty: "Points issued and redeemed", dealjo: "Customers and revenue brought back" },
  { icon: Gift, label: "Role of rewards", loyalty: "Rewards are the whole product", dealjo: "One lever inside the engine" },
  { icon: Smile, label: "Customer experience", loyalty: "The same points card for everyone", dealjo: "Branded, personal and playful" },
  { icon: UserCheck, label: "Your job", loyalty: "Design and run a program", dealjo: "Approve suggestions, read results" },
];
