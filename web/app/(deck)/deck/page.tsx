import type { Metadata } from "next";
import { Deck } from "@/components/deck/deck";
import "./deck.css";

export const metadata: Metadata = {
  title: "DealJo, investor deck",
  robots: { index: false },
};

export default function DeckPage() {
  return <Deck />;
}
