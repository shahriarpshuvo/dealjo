import { PricingTable, type PricingFeatureGroup, type PricingPlan } from "@/components/pricing-table";
import { Reveal } from "@/components/sections/lower/reveal";
import { Button } from "@/components/ui/button";

const PLANS: PricingPlan[] = [
  {
    id: "free",
    name: "Free",
    description: "Get your regulars onto your own branded page.",
    monthly: 0,
    yearly: 0,
    cta: "Start free",
    href: "/app",
    highlights: [
      "Customer page and Wallet pass",
      "Visit capture at the counter",
      "Basic loyalty rewards",
      "Basic revenue report",
      "QR check-in for any till",
      "Email support",
      "1 location",
    ],
  },
  {
    id: "grow",
    name: "Grow",
    description: "Bring drifting regulars back, automatically.",
    monthly: 89,
    yearly: 67,
    cta: "Start with Grow",
    href: "/app",
    featured: true,
    badge: "Recommended",
    highlights: [
      "Everything in Free",
      "Connects to your till",
      "AI drift prediction for every regular",
      "SMS, email and Wallet campaigns",
      "Bring-back automations",
      "Streaks and personal messages",
      "500 text messages a month",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    description: "For busy shops running up to three locations.",
    monthly: 249,
    yearly: 199,
    cta: "Start with Pro",
    href: "/app",
    highlights: [
      "Everything in Grow",
      "AI offers inside your limits",
      "Fill quiet hours and grow the basket",
      "Referrals and VIP recognition",
      "Holdout proof of revenue",
      "Weekly owner brief",
      "2,000 text messages a month",
    ],
  },
];

const FEATURES: PricingFeatureGroup[] = [
  {
    name: "Customer experience",
    rows: [
      { label: "Customer page, Wallet pass, visit capture", values: { free: true, grow: true, pro: true } },
      { label: "Branding", values: { free: "Logo and colours", grow: "Full brand", pro: "No DealJo mark" } },
      { label: "Loyalty rewards", values: { free: "Basic", grow: "Full", pro: "Full" } },
      { label: "Streaks and milestones", values: { free: false, grow: true, pro: true } },
      { label: "Challenges, tiers and surprises", values: { free: false, grow: false, pro: true } },
      { label: "Personal messages", values: { free: false, grow: true, pro: true } },
      { label: "Personal offers and rewards", values: { free: false, grow: false, pro: true } },
    ],
  },
  {
    name: "Bringing customers back",
    rows: [
      { label: "Till connection", values: { free: false, grow: true, pro: true } },
      { label: "Bring back automations", values: { free: false, grow: true, pro: true } },
      { label: "Moment triggers and review routing", values: { free: false, grow: true, pro: true } },
      { label: "Fill quiet hours and grow the basket", values: { free: false, grow: false, pro: true } },
      { label: "Referrals and VIP recognition", values: { free: false, grow: false, pro: true } },
    ],
  },
  {
    name: "Results and limits",
    rows: [
      { label: "Revenue brought back report", values: { free: "Basic", grow: "Standard", pro: "Holdout proof" } },
      { label: "Weekly owner brief", values: { free: false, grow: false, pro: true } },
      { label: "Text messages a month", values: { free: false, grow: "500", pro: "2,000" } },
      { label: "Own domain", values: { free: false, grow: false, pro: true } },
      { label: "Locations", values: { free: "1", grow: "1", pro: "Up to 3" } },
    ],
  },
];

export function Pricing() {
  return (
    <section className="scroll-mt-14 px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32" id="pricing">
      <Reveal>
        <PricingTable
          eyebrow=""
          features={FEATURES}
          plans={PLANS}
          defaultBilling="yearly"
          subtitle="Pay yearly and save 20%. No contracts and no surprise bills."
          yearlyBadge="Save 20%"
          title="Simple pricing for local shops"
        />
      </Reveal>
      <Reveal className="mx-auto mt-6 flex w-full max-w-[1100px] flex-col gap-5 rounded-2xl border bg-card p-6 sm:flex-row sm:items-center sm:justify-between md:px-8">
        <div className="grid gap-1">
          <h3 className="font-bold text-lg">Custom, for 4 or more locations</h3>
          <p className="text-pretty text-muted-foreground text-sm">
            Everything in Pro, several tills connected and a text allowance sized to your group.
          </p>
        </div>
        <Button className="shrink-0 self-start sm:self-auto" render={<a href="/app" />} variant="outline">
          Get a quote
        </Button>
      </Reveal>
    </section>
  );
}
