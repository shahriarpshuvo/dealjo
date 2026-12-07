import { Logo } from "@/components/logo";
import { MegaFooter } from "@/components/mega-footer";

const columns = [
  {
    title: "Product",
    links: [
      { label: "AI engine", href: "/#ai" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "Automations", href: "/#automations" },
      { label: "Membership", href: "/#experience" },
      { label: "Till connections", href: "/#pos" },
    ],
  },
  {
    title: "Campaigns",
    links: [
      { label: "SMS campaigns", href: "/#owner-brief" },
      { label: "Email campaigns", href: "/#owner-brief" },
      { label: "Wallet passes", href: "/#experience" },
      { label: "Moment triggers", href: "/#automations" },
      { label: "Your rules", href: "/#owner-brief" },
    ],
  },
  {
    title: "Shops",
    links: [
      { label: "Cafes", href: "/#who-its-for" },
      { label: "Salons", href: "/#who-its-for" },
      { label: "Barbers", href: "/#who-its-for" },
      { label: "Bakeries", href: "/#who-its-for" },
      { label: "Florists", href: "/#who-its-for" },
    ],
  },
  {
    title: "Compare",
    links: [
      { label: "vs Square Loyalty", href: "/#comparison" },
      { label: "vs TapMango", href: "/#comparison" },
      { label: "vs Kangaroo", href: "/#comparison" },
      { label: "vs Owner.com", href: "/#comparison" },
      { label: "vs Podium", href: "/#comparison" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/#canada" },
      { label: "Pricing", href: "/pricing" },
      { label: "Questions", href: "/#questions" },
      { label: "Book a demo", href: "/#cta" },
      { label: "Log in", href: "/app" },
    ],
  },
];

const legal = [
  { label: "Privacy", href: "/#canada" },
  { label: "Terms", href: "/#canada" },
];

export function SiteFooter() {
  return (
    <MegaFooter
      brand={{
        name: "DealJo",
        mark: <Logo scale={0.5} />,
        tagline: "The AI Repeat Demand Engine for local shops.",
        note: "Built in Calgary, Canada",
        href: "/",
      }}
      columns={columns}
      copyright="© 2026 DealJo"
      legal={legal}
      origin="Made in Canada"
    />
  );
}
