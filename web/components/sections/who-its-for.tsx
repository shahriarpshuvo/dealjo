import { TeamGrid } from "@/components/team-grid";

const members = [
  {
    id: "cafes",
    name: "Cafes",
    role: "A nudge when a regular's nine-day coffee rhythm slips.",
    bio: "Quiet afternoons and rainy mornings can bring an offer of their own.",
    image: { src: "/photos/cafe2.jpg", alt: "A barista in a plaid shirt serving at a wooden cafe counter" },
  },
  {
    id: "salons",
    name: "Salons",
    role: "A rebooking prompt at week five for a six-week haircut client.",
    bio: "Colour clients get a colour care reminder, never an unrelated offer.",
    image: { src: "/photos/salon3.jpg", alt: "A stylist blow-drying a client's hair in a bright salon" },
  },
  {
    id: "florists",
    name: "Florists",
    role: "Reminders timed to each customer's own buying pattern.",
    bio: "Matching new stock can trigger a message of its own.",
    image: { src: "/photos/flor2.jpg", alt: "Hands arranging a bouquet of peonies and hydrangeas" },
  },
  {
    id: "bakeries",
    name: "Bakeries",
    role: "A Thursday pre-order prompt offering weekend cakes to regulars.",
    bio: "First-time customers get a reason to come back within fourteen days.",
    image: { src: "/photos/bake1.jpg", alt: "A bakery counter with bread loaves and pastries" },
  },
];

export function WhoItsFor() {
  return (
    <section
      aria-label="Who it is for"
      className="mx-auto w-full max-w-6xl scroll-mt-14 px-6 py-16 md:py-24 lg:px-8 lg:py-32"
      id="who-its-for"
    >
      <TeamGrid
        description="Built for local shops that grow on returning customers. Hover or tap a card for more."
        members={members}
        title="Made for shops that live on regulars"
      />
    </section>
  );
}
