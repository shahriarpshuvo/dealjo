import type { Metadata } from "next";
import { GrantDeck } from "@/components/deck-grant/deck";
import "./deck-grant.css";

export const metadata: Metadata = {
  title: "DealJo, the AI Repeat Demand Engine",
  robots: { index: false },
};

export default function DeckForGrantPage() {
  return <GrantDeck />;
}
