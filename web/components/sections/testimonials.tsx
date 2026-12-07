import Image from "next/image";
import { Rise } from "@/components/sections/testimonials/rise";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const FEATURED = {
  quote:
    "I used to wonder where my regulars went. Now DealJo notices when someone drifts, sends a note in our name, and I see them back at the counter.",
  name: "Maya",
  role: "owner",
  shop: "Juniper Coffee",
  place: "Kensington",
  initials: "JC",
  results: [
    { figure: "64", label: "regulars back in a month" },
    { figure: "$3,120", label: "brought back" },
  ],
};

const STORIES = [
  {
    quote: "I am up before dawn to bake. I do not have time for marketing. This runs while the bread does.",
    name: "Tomas",
    role: "baker",
    shop: "Fold and Feather Bakery",
    place: "Inglewood",
    initials: "FF",
    tone: "bg-amber-500/16 text-amber-900 dark:text-amber-300",
    span: "lg:col-span-5",
    look: "plain",
    text: "font-bold text-xl leading-snug sm:text-2xl",
  },
  {
    quote: "The chair by the window used to sit empty on weekday afternoons. Not anymore.",
    name: "Darnell",
    role: "barber",
    shop: "Northside Barbers",
    place: "Bridgeland",
    initials: "NB",
    tone: "bg-ink text-white",
    span: "lg:col-span-3",
    look: "green",
    text: "font-bold text-lg leading-snug",
  },
  {
    quote:
      "People forget flowers until they need them. A quiet reminder before the occasion, and the same customers walk back in.",
    name: "Priya",
    role: "florist",
    shop: "Marrow and Vine Florist",
    place: "Mission",
    initials: "MV",
    tone: "bg-rose-500/16 text-rose-900 dark:text-rose-300",
    span: "lg:col-span-4",
    look: "photo",
    text: "text-base leading-relaxed",
  },
  {
    quote: "It sounds like me, not like a mall. Customers reply to the texts as if I wrote each one myself.",
    name: "Elise",
    role: "owner",
    shop: "Lark Boutique",
    place: "Marda Loop",
    initials: "LB",
    tone: "bg-violet-500/16 text-violet-900 dark:text-violet-300",
    span: "lg:col-span-4",
    look: "plain",
    text: "text-base leading-relaxed",
  },
  {
    quote: "Dogs need a groom on a rhythm and owners lose track. DealJo keeps track, so I do not have to chase anyone.",
    name: "Jo",
    role: "groomer",
    shop: "Tidy Paws Grooming",
    place: "Altadore",
    initials: "TP",
    tone: "bg-sky-500/16 text-sky-900 dark:text-sky-300",
    span: "lg:col-span-5",
    look: "plain",
    text: "font-medium text-lg leading-relaxed",
  },
  {
    quote: "I can finally see what a message brought back, in dollars, without opening a spreadsheet.",
    name: "Hana",
    role: "stylist",
    shop: "Sunny Side Salon",
    place: "Sunnyside",
    initials: "SS",
    tone: "bg-teal-500/16 text-teal-900 dark:text-teal-300",
    span: "lg:col-span-3",
    look: "plain",
    text: "text-base leading-relaxed",
  },
];

function Byline({
  name,
  role,
  shop,
  place,
  initials,
  tone,
  muted,
}: {
  name: string;
  role: string;
  shop: string;
  place: string;
  initials: string;
  tone: string;
  muted: string;
}) {
  return (
    <figcaption className="flex items-center gap-3">
      <Avatar aria-hidden className="[--avatar-size:2.5rem]">
        <AvatarFallback className={cn("font-bold", tone)}>{initials}</AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <p className="font-bold text-sm leading-snug">
          {name}, {role}
        </p>
        <p className={cn("text-pretty text-xs leading-snug", muted)}>
          {shop}, {place}
        </p>
      </div>
    </figcaption>
  );
}

export function Testimonials() {
  return (
    <section className="mx-auto w-full max-w-6xl scroll-mt-14 px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32" id="stories">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="max-w-xl text-balance font-bold text-3xl leading-tight tracking-tight sm:text-4xl">
          Shop owners, in their own words
        </h2>
        <p className="max-w-sm text-pretty text-base text-muted-foreground leading-relaxed md:text-end">
          Calgary cafes, bakeries, salons and florists on what changed once their regulars started coming back.
        </p>
      </div>

      <Rise className="mt-12 lg:mt-16">
        <figure className="grid gap-2 rounded-3xl border border-ink bg-ink p-2 text-white md:grid-cols-12 dark:border-white/10">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink-soft md:order-2 md:col-span-5 md:aspect-auto md:min-h-96">
            <Image
              alt="Loaves and pastries lined up along the counter of a neighbourhood cafe"
              className="object-cover object-left"
              fill
              sizes="(min-width: 1152px) 440px, (min-width: 768px) 42vw, 100vw"
              src="/photos/bake1.jpg"
            />
          </div>
          <div className="flex flex-col justify-between gap-10 p-4 sm:p-6 md:order-1 md:col-span-7 lg:p-10">
            <blockquote className="text-balance font-bold text-2xl leading-snug tracking-tight lg:text-3xl">
              &ldquo;{FEATURED.quote}&rdquo;
            </blockquote>
            <div>
              <Byline
                initials={FEATURED.initials}
                muted="text-white/70"
                name={FEATURED.name}
                place={FEATURED.place}
                role={FEATURED.role}
                shop={FEATURED.shop}
                tone="bg-green text-ink"
              />
              <div className="mt-8 grid grid-cols-2 gap-6 border-white/15 border-t pt-6">
                {FEATURED.results.map((result) => (
                  <p key={result.label}>
                    <span className="block font-bold text-3xl text-green leading-none tracking-tight sm:text-4xl lg:text-5xl">
                      {result.figure}
                    </span>
                    <span className="mt-2 block text-pretty text-sm text-white/70 leading-snug">{result.label}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>
        </figure>
      </Rise>

      <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
        {STORIES.map((story, index) => (
          <li className={cn("grid", story.span)} key={story.shop}>
            <Rise className="grid" delay={(index % 3) * 0.08}>
              <Card
                className={cn(
                  "shadow-none before:hidden",
                  story.look === "green" && "border-green bg-green text-ink shadow-none before:hidden",
                  story.look === "photo" && "p-2",
                )}
              >
                {story.look === "photo" && (
                  <div className="relative h-36 overflow-hidden rounded-xl bg-muted">
                    <Image
                      alt="Hands arranging a bouquet of cream hydrangeas and pink roses"
                      className="object-cover object-[40%_40%]"
                      fill
                      sizes="(min-width: 1152px) 340px, (min-width: 768px) 50vw, 100vw"
                      src="/photos/flor2.jpg"
                    />
                  </div>
                )}
                <figure
                  className={cn(
                    "flex flex-1 flex-col justify-between gap-8",
                    story.look === "photo" ? "p-4" : "p-5 sm:p-6",
                  )}
                >
                  <blockquote className={cn("text-pretty", story.text)}>&ldquo;{story.quote}&rdquo;</blockquote>
                  <Byline
                    initials={story.initials}
                    muted={story.look === "green" ? "text-ink/70" : "text-muted-foreground"}
                    name={story.name}
                    place={story.place}
                    role={story.role}
                    shop={story.shop}
                    tone={story.tone}
                  />
                </figure>
              </Card>
            </Rise>
          </li>
        ))}
      </ul>
    </section>
  );
}
