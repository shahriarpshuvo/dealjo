import { Logo } from "@/components/logo";
import { MegaFooter } from "@/components/mega-footer";

const columns = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "/#how-it-works" },
      { label: "Automations", href: "/#automations" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Cafes", href: "/#cafes" },
      { label: "Salons", href: "/#salons" },
      { label: "Florists", href: "/#florists" },
      { label: "Bakeries", href: "/#bakeries" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Log in", href: "/app" },
      { label: "Start free", href: "/app" },
    ],
  },
];

export function SiteFooter() {
  return (
    <MegaFooter
      brand={{
        name: "DealJo",
        mark: <Logo scale={0.5} />,
        tagline: "The Repeat Demand Engine for local shops.",
        href: "/",
      }}
      className="max-w-6xl px-6 lg:px-8"
      columns={columns}
    />
  );
}
