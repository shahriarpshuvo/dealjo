"use client";

import {
  CoffeeIcon,
  CroissantIcon,
  Flower2Icon,
  PawPrintIcon,
  RepeatIcon,
  ScissorsIcon,
  SparklesIcon,
  StoreIcon,
  UtensilsIcon,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const DWELL = 5200;

const shops = [
  {
    id: "cafes",
    name: "Cafes",
    icon: CoffeeIcon,
    line: "A nudge when the coffee habit slips.",
    rhythm: "Every 9 days",
    from: "Juniper Coffee",
    message: "Hi Sam, your flat white misses you. The next one is on us this week.",
    src: "/photos/cafe2.jpg",
    alt: "A barista in a plaid shirt serving at a wooden cafe counter",
  },
  {
    id: "salons",
    name: "Salons",
    icon: SparklesIcon,
    line: "A rebooking prompt before the chair sits empty.",
    rhythm: "Every 6 weeks",
    from: "Sunny Side Salon",
    message: "Hi Priya, it is week five already. Shall we hold your usual Thursday slot?",
    src: "/photos/salon3.jpg",
    alt: "A stylist blow-drying a client's hair in a bright salon",
  },
  {
    id: "barbers",
    name: "Barbers",
    icon: ScissorsIcon,
    line: "A reminder when the usual trim runs late.",
    rhythm: "Every 3 weeks",
    from: "Northside Barbers",
    message: "Hi Dev, it has been four weeks. There is a chair free for you on Friday.",
    src: "/images/who-its-for/barber.jpg",
    alt: "Barber scissors hanging on a wooden wall",
  },
  {
    id: "bakeries",
    name: "Bakeries",
    icon: CroissantIcon,
    line: "A Thursday prompt to pre-order weekend bread.",
    rhythm: "Every Saturday",
    from: "Fold and Feather Bakery",
    message: "Hi Elise, shall we set aside a sourdough and six croissants for Saturday?",
    src: "/photos/bake1.jpg",
    alt: "A bakery counter with bread loaves and pastries",
  },
  {
    id: "florists",
    name: "Florists",
    icon: Flower2Icon,
    line: "A reminder ahead of the dates they buy for.",
    rhythm: "Key dates",
    from: "Marrow and Vine Florist",
    message: "Hi Tomas, your mum's birthday is next week. Peonies again this year?",
    src: "/photos/flor2.jpg",
    alt: "Hands arranging a bouquet of peonies and hydrangeas",
  },
  {
    id: "boutiques",
    name: "Boutiques",
    icon: StoreIcon,
    line: "An invite when new stock lands in their style.",
    rhythm: "Every season",
    from: "Lark Boutique",
    message: "Hi Hana, the linen you liked is back in three new colours. Come and see.",
    src: "/images/who-its-for/boutique.jpg",
    alt: "A shopper browsing clothes in a boutique",
  },
  {
    id: "pet-groomers",
    name: "Pet groomers",
    icon: PawPrintIcon,
    line: "A note when the next groom comes due.",
    rhythm: "Every 8 weeks",
    from: "Tidy Paws Grooming",
    message: "Hi Darnell, Biscuit is due a trim. Saturday morning, same as usual?",
    src: "/images/who-its-for/pet-shop.jpg",
    alt: "A small white dog being groomed",
  },
  {
    id: "restaurants",
    name: "Restaurants",
    icon: UtensilsIcon,
    line: "A table offer when a monthly diner goes quiet.",
    rhythm: "Every month",
    from: "The Corner Table",
    message: "Hi Maya, your corner table is free this Friday. Shall we hold it for you?",
    src: "/images/who-its-for/restaurant.jpg",
    alt: "A warmly lit neighbourhood restaurant interior",
  },
];

export function ShopShowcase() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const shop = shops[active] ?? shops[0];

  useEffect(() => {
    if (reduce || held) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % shops.length), DWELL);
    return () => window.clearTimeout(id);
  }, [active, held, reduce]);

  return (
    <div
      className="grid gap-4 lg:grid-cols-[17rem_1fr] lg:gap-5"
      onBlur={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
    >
      <ul
        aria-label="Shop types"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:pb-0"
      >
        {shops.map((item, index) => {
          const on = index === active;
          return (
            <li className="shrink-0 lg:shrink" key={item.id}>
              <button
                aria-pressed={on}
                className={cn(
                  "relative flex h-12 w-full items-center gap-3 overflow-hidden rounded-xl border px-3.5 text-left text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/60 lg:h-[3.25rem]",
                  on
                    ? "border-transparent bg-[#121212] text-white"
                    : "border-border bg-card text-foreground hover:bg-muted",
                )}
                onClick={() => setActive(index)}
                type="button"
              >
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-lg",
                    on ? "bg-green text-[#121212]" : "bg-muted text-muted-foreground",
                  )}
                >
                  <item.icon aria-hidden className="size-4" />
                </span>
                <span className="whitespace-nowrap font-bold">{item.name}</span>
                {on && !reduce && !held && (
                  <motion.span
                    animate={{ scaleX: 1 }}
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-green"
                    initial={{ scaleX: 0 }}
                    key={`bar-${active}`}
                    transition={{ duration: DWELL / 1000, ease: "linear" }}
                  />
                )}
              </button>
            </li>
          );
        })}
      </ul>

      <div className="relative isolate h-[32rem] overflow-hidden rounded-3xl border bg-[#121212] sm:h-[30rem] lg:h-auto lg:min-h-[29.5rem]">
        <AnimatePresence initial={false}>
          <motion.div
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 -z-10"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0, scale: reduce ? 1 : 1.04 }}
            key={shop.id}
            transition={{ duration: reduce ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image alt={shop.alt} className="object-cover" fill sizes="(min-width: 1024px) 800px, 100vw" src={shop.src} />
          </motion.div>
        </AnimatePresence>
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-b from-black/75 via-black/30 to-black/85 sm:bg-gradient-to-r sm:from-black/80 sm:via-black/35 sm:to-black/5"
        />

        <div className="flex h-full flex-col justify-between gap-6 p-5 text-white sm:flex-row sm:items-end sm:p-8">
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="max-w-sm"
              exit={{ opacity: 0, y: reduce ? 0 : -8 }}
              initial={{ opacity: 0, y: reduce ? 0 : 12 }}
              key={shop.id}
              transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm backdrop-blur-md">
                <RepeatIcon aria-hidden className="size-3.5 text-green" />
                Usual rhythm: {shop.rhythm.toLowerCase()}
              </span>
              <h3 className="mt-4 font-bold text-4xl leading-none tracking-tight sm:text-5xl">{shop.name}</h3>
              <p className="mt-3 text-base text-white/85">{shop.line}</p>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence initial={false} mode="wait">
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="w-full shrink-0 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md sm:w-72"
              exit={{ opacity: 0, y: reduce ? 0 : 8 }}
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              key={shop.id}
              transition={{ duration: reduce ? 0 : 0.4, delay: reduce ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="flex items-center justify-between gap-3 text-white/70 text-xs">
                <span className="truncate">{shop.from}</span>
                <span className="shrink-0">Text message</span>
              </p>
              <p className="mt-3 min-h-[3lh] rounded-2xl rounded-bl-md bg-green px-3.5 py-2.5 text-[#121212] text-sm leading-snug">
                {shop.message}
              </p>
              <p className="mt-3 text-white/70 text-xs">Written by DealJo in the shop&apos;s voice</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
