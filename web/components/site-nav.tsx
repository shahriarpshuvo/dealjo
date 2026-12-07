"use client";

import {
  BookMarked,
  BookOpen,
  Activity,
  Bike,
  Brain,
  Building2,
  Calculator,
  Camera,
  ChartColumn,
  ChevronDown,
  Clock3,
  Coffee,
  Croissant,
  Crown,
  CupSoda,
  Droplets,
  Dumbbell,
  Footprints,
  Flower2,
  Gift,
  IceCreamCone,
  ListOrdered,
  Lock,
  Mail,
  Menu,
  MessageSquare,
  PenLine,
  Plug,
  PawPrint,
  Puzzle,
  Repeat,
  Scale,
  Scissors,
  Shirt,
  ShoppingBasket,
  Smartphone,
  Sparkles,
  Star,
  Store,
  Tag,
  UserPlus,
  Utensils,
  Users2,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Sheet,
  SheetHeader,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";

interface MenuLink {
  icon: LucideIcon;
  label: string;
  text?: string;
  href: string;
}

interface MenuGroup {
  label: string;
  links: MenuLink[];
}

interface Promo {
  title: string;
  text: string;
  button: string;
  href: string;
}

interface PanelMenu {
  id: string;
  label: string;
  columns: number;
  groups: MenuGroup[];
  promo: Promo;
}

interface PlainMenu {
  id: string;
  label: string;
  href: string;
}

type MenuItem = PanelMenu | PlainMenu;

const menuItems: MenuItem[] = [
  {
    id: "product",
    label: "Product",
    columns: 4,
    groups: [
      {
        label: "AI engine",
        links: [
          { icon: Brain, label: "AI demand generation", text: "Finds hidden revenue", href: "/#ai" },
          { icon: Activity, label: "Drift prediction", text: "Spots who is slipping", href: "/#ai" },
          { icon: PenLine, label: "AI message writer", text: "Writes in your voice", href: "/#ai" },
          { icon: ChartColumn, label: "Revenue proof", text: "Matched to your till", href: "/#explainer" },
        ],
      },
      {
        label: "Campaigns",
        links: [
          { icon: MessageSquare, label: "SMS campaigns", text: "Texts at the right time", href: "/#owner-brief" },
          { icon: Mail, label: "Email campaigns", text: "Personal, never a blast", href: "/#owner-brief" },
          { icon: Wallet, label: "Wallet passes", text: "Offers on their phone", href: "/#experience" },
          { icon: Sparkles, label: "Moment triggers", text: "Birthdays, rainy days", href: "/#automations" },
        ],
      },
      {
        label: "Win back",
        links: [
          { icon: Repeat, label: "Rhythm nudges", text: "Timed to each regular", href: "/#automations" },
          { icon: UserPlus, label: "Second visits", text: "Turn one visit into two", href: "/#automations" },
          { icon: Footprints, label: "Win-back ladder", text: "Reach quiet regulars", href: "/#automations" },
          { icon: Clock3, label: "Slow-hour filler", text: "Fill quiet afternoons", href: "/#automations" },
        ],
      },
      {
        label: "Membership",
        links: [
          { icon: Gift, label: "Rewards", text: "Stamps, perks and tiers", href: "/#experience" },
          { icon: Smartphone, label: "Customer page", text: "Your shop, no app", href: "/#experience" },
          { icon: Star, label: "Reviews", text: "Ask happy regulars", href: "/#automations" },
          { icon: Plug, label: "Till connections", text: "Square, Clover, more", href: "/#pos" },
        ],
      },
    ],
    promo: {
      title: "See your own numbers",
      text: "Connect your till and see who is about to drift away.",
      button: "Start free",
      href: "/app",
    },
  },
  { id: "pricing", label: "Pricing", href: "/pricing" },
  {
    id: "industries",
    label: "Industries",
    columns: 4,
    groups: [
      {
        label: "Food and drink",
        links: [
          { icon: Coffee, label: "Cafes", href: "/#who-its-for" },
          { icon: Croissant, label: "Bakeries", href: "/#who-its-for" },
          { icon: Utensils, label: "Restaurants", href: "/#who-its-for" },
          { icon: IceCreamCone, label: "Dessert shops", href: "/#who-its-for" },
          { icon: CupSoda, label: "Bubble tea", href: "/#who-its-for" },
        ],
      },
      {
        label: "Beauty and wellness",
        links: [
          { icon: Scissors, label: "Salons", href: "/#who-its-for" },
          { icon: Crown, label: "Barbers", href: "/#who-its-for" },
          { icon: Sparkles, label: "Spas and nails", href: "/#who-its-for" },
          { icon: Dumbbell, label: "Fitness studios", href: "/#who-its-for" },
          { icon: Droplets, label: "Lash studios", href: "/#who-its-for" },
        ],
      },
      {
        label: "Retail",
        links: [
          { icon: Store, label: "Boutiques", href: "/#who-its-for" },
          { icon: Flower2, label: "Florists", href: "/#who-its-for" },
          { icon: BookOpen, label: "Bookstores", href: "/#who-its-for" },
          { icon: ShoppingBasket, label: "Grocers", href: "/#who-its-for" },
          { icon: Bike, label: "Bike shops", href: "/#who-its-for" },
        ],
      },
      {
        label: "Local services",
        links: [
          { icon: PawPrint, label: "Pet groomers", href: "/#who-its-for" },
          { icon: Shirt, label: "Dry cleaners", href: "/#who-its-for" },
          { icon: Camera, label: "Photo studios", href: "/#who-its-for" },
          { icon: PenLine, label: "Tattoo studios", href: "/#who-its-for" },
          { icon: Droplets, label: "Car washes", href: "/#who-its-for" },
        ],
      },
    ],
    promo: {
      title: "Not on the list?",
      text: "DealJo works for any local shop that grows on its regulars.",
      button: "Talk to us",
      href: "/#questions",
    },
  },
  {
    id: "compare",
    label: "Compare",
    columns: 3,
    groups: [
      {
        label: "Loyalty and rewards",
        links: [
          { icon: Scale, label: "vs Square Loyalty", text: "Points add-on for Square", href: "/#comparison" },
          { icon: Scale, label: "vs TapMango", text: "Loyalty and ordering", href: "/#comparison" },
          { icon: Scale, label: "vs Kangaroo Rewards", text: "Rewards and gift cards", href: "/#comparison" },
          { icon: Scale, label: "vs Owner.com", text: "Restaurant websites", href: "/#comparison" },
        ],
      },
      {
        label: "Stamps and reviews",
        links: [
          { icon: Scale, label: "vs Stamp Me", text: "Digital stamp cards", href: "/#comparison" },
          { icon: Scale, label: "vs Smile.io", text: "Online store rewards", href: "/#comparison" },
          { icon: Scale, label: "vs Podium", text: "Reviews and messaging", href: "/#comparison" },
          { icon: Scale, label: "vs Birdeye", text: "Reviews and reputation", href: "/#comparison" },
        ],
      },
      {
        label: "The old way",
        links: [
          { icon: Tag, label: "Paper punch cards", text: "Nobody gets reminded", href: "/#comparison" },
          { icon: Mail, label: "Email blasts", text: "Same message for all", href: "/#comparison" },
          { icon: Clock3, label: "Doing nothing", text: "What drift really costs", href: "/#calculator" },
        ],
      },
    ],
    promo: {
      title: "Beyond loyalty cards",
      text: "Loyalty tools wait for a return. DealJo goes and gets it.",
      button: "See the difference",
      href: "/#comparison",
    },
  },
  {
    id: "resources",
    label: "Resources",
    columns: 3,
    groups: [
      {
        label: "Learn",
        links: [
          { icon: ListOrdered, label: "How it works", text: "From till to return visit", href: "/#how-it-works" },
          { icon: BookOpen, label: "Watch the demo", text: "See DealJo in action", href: "/#explainer" },
          { icon: BookMarked, label: "Owner questions", text: "Short, straight answers", href: "/#questions" },
        ],
      },
      {
        label: "Tools",
        links: [
          { icon: Calculator, label: "Loss calculator", text: "See what drift costs", href: "/#calculator" },
          { icon: Plug, label: "Till connections", text: "Check your till", href: "/#pos" },
        ],
      },
      {
        label: "Plans",
        links: [
          { icon: Tag, label: "Pricing", text: "Free, Grow, Pro, Custom", href: "/pricing" },
          { icon: Building2, label: "Multi-location", text: "Four or more shops", href: "/pricing" },
        ],
      },
    ],
    promo: {
      title: "Cost of a lost regular",
      text: "Set your own numbers and see the revenue that leaves quietly.",
      button: "Open the calculator",
      href: "/#calculator",
    },
  },
  {
    id: "company",
    label: "Company",
    columns: 1,
    groups: [
      {
        label: "Company",
        links: [
          { icon: Building2, label: "About DealJo", text: "Built in Canada", href: "/#canada" },
          { icon: Mail, label: "Contact", text: "Talk to a real person", href: "/#questions" },
          { icon: Lock, label: "Privacy", text: "Your data stays yours", href: "/#canada" },
        ],
      },
    ],
    promo: {
      title: "See DealJo live",
      text: "A short walkthrough with your own till and your customers.",
      button: "Book a demo",
      href: "/#cta",
    },
  },
];

const panelWidthClasses: Record<number, string> = {
  1: "w-[578px]",
  2: "w-[808px]",
  3: "w-[1058px]",
  4: "w-[1298px]",
};

function MenuLinkRow({ link }: { link: MenuLink }) {
  return (
    <a
      href={link.href}
      className="group/link flex items-center gap-3 rounded-lg px-2 py-2 text-sm text-foreground outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/60"
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-foreground/5 text-muted-foreground transition-colors group-hover/link:bg-green group-hover/link:text-[#121212]">
        <link.icon className="size-4" />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="truncate leading-tight">{link.label}</span>
        {link.text && <span className="mt-0.5 truncate text-xs leading-snug text-muted-foreground">{link.text}</span>}
      </span>
    </a>
  );
}

function GroupLabel({ children }: { children: ReactNode }) {
  return (
    <p className="px-2 pb-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">
      {children}
    </p>
  );
}

function Group({ group }: { group: MenuGroup }) {
  return (
    <div className="flex w-56 flex-col gap-1">
      <GroupLabel>{group.label}</GroupLabel>
      {group.links.map((link) => (
        <MenuLinkRow key={link.label} link={link} />
      ))}
    </div>
  );
}

const promoImages: Record<string, { src: string; alt: string }> = {
  "Start free": { src: "/photos/cafe1.jpg", alt: "A barista smiling behind the espresso machine" },
  "Talk to us": { src: "/photos/salon3.jpg", alt: "A stylist drying a client's hair" },
  "Open the calculator": { src: "/photos/cafe4.jpg", alt: "A customer paying at a cafe counter" },
  "Book a demo": { src: "/photos/flor2.jpg", alt: "A florist arranging a bouquet" },
  "See the difference": { src: "/photos/salon1.jpg", alt: "A stylist with a client in a salon" },
};

function PromoCard({ promo, className }: { promo: Promo; className?: string }) {
  const image = promoImages[promo.button] ?? promoImages["Start free"];
  return (
    <div
      className={cn(
        "ml-auto flex w-64 shrink-0 flex-col self-stretch overflow-hidden rounded-xl bg-muted",
        className,
      )}
    >
      <div className="relative min-h-32 flex-1">
        <Image alt={image.alt} className="object-cover" fill sizes="256px" src={image.src} />
      </div>
      <div className="flex flex-col gap-2 p-4">
        <p className="flex items-center gap-2 truncate text-sm font-bold">
          <span className="size-2 shrink-0 rounded-full bg-green" />
          {promo.title}
        </p>
        <p className="line-clamp-2 min-h-[2lh] text-sm leading-snug text-muted-foreground">{promo.text}</p>
        <div className="pt-2">
          <Button
            size="sm"
            variant={promo.href === "/app" ? "default" : "outline"}
            render={<Link href={promo.href} />}
          >
            {promo.button}
          </Button>
        </div>
      </div>
    </div>
  );
}

function isPanel(item: MenuItem): item is PanelMenu {
  return "groups" in item;
}

export function SiteNav() {
  const [openId, setOpenId] = useState<string | null>(null);
  const closeTimer = useRef<number | null>(null);
  const hoverOpenedId = useRef<string | null>(null);
  const barRef = useRef<HTMLElement | null>(null);

  const cancelClose = () => {
    if (closeTimer.current === null) return;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => {
      hoverOpenedId.current = null;
      setOpenId(null);
    }, 180);
  };

  return (
    <header
      className="sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl backdrop-saturate-150"
      ref={barRef}
    >
      <div className="mx-auto flex h-18 w-full max-w-6xl items-center gap-6 px-6 lg:grid lg:h-22 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <Link
          href="/"
          aria-label="DealJo home"
          className="justify-self-start rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
        >
          <Logo scale={0.5} />
        </Link>

        <nav aria-label="Main" className="hidden items-center justify-center lg:flex">
          {menuItems.map((item) =>
            isPanel(item) ? (
              <Popover
                key={item.id}
                open={openId === item.id}
                onOpenChange={(open, details) => {
                  if (open) {
                    setOpenId(item.id);
                    return;
                  }
                  if (hoverOpenedId.current === item.id && details.reason === "trigger-press") {
                    hoverOpenedId.current = null;
                    return;
                  }
                  hoverOpenedId.current = null;
                  setOpenId(null);
                }}
              >
                <PopoverTrigger
                  className={cn(
                    "flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60",
                    openId === item.id && "bg-accent text-foreground",
                  )}
                  onMouseEnter={() => {
                    cancelClose();
                    hoverOpenedId.current = item.id;
                    setOpenId(item.id);
                  }}
                  onMouseLeave={scheduleClose}
                >
                  {item.label}
                  <ChevronDown
                    className={cn(
                      "size-3.5 transition-transform",
                      openId === item.id && "rotate-180",
                    )}
                  />
                </PopoverTrigger>
                <PopoverPopup
                  align="center"
                  anchor={barRef}
                  sideOffset={10}
                  className={cn(
                    "max-w-[calc(100vw-2rem)] rounded-2xl border border-border bg-popover/95 shadow-xl/10 backdrop-blur-2xl backdrop-saturate-150 before:rounded-[calc(var(--radius-2xl)-1px)]",
                    panelWidthClasses[item.columns],
                    "@container",
                  )}
                  onMouseEnter={cancelClose}
                  onMouseLeave={scheduleClose}
                >
                  <PopoverTitle className="sr-only" render={<span />}>
                    {item.label}
                  </PopoverTitle>
                  <div
                    className={cn(
                      "flex gap-6 p-5",
                      item.columns === 4 && "@max-[1258px]:flex-col",
                    )}
                  >
                    <div
                      className={cn(
                        "grid grid-flow-col auto-cols-max gap-x-4 gap-y-5",
                        item.columns === 4 &&
                          "@max-[1258px]:grid-flow-row @max-[1258px]:grid-cols-2",
                      )}
                    >
                      {item.groups.map((group) => (
                        <Group key={group.label} group={group} />
                      ))}
                    </div>
                    <PromoCard
                      className={item.columns === 4 ? "@max-[1258px]:w-full" : undefined}
                      promo={item.promo}
                    />
                  </div>
                </PopoverPopup>
              </Popover>
            ) : (
              <Link
                key={item.id}
                href={item.href}
                className="rounded-lg px-3 py-1.5 text-sm text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60"
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0 lg:justify-self-end">
          <Button variant="ghost" className="hidden sm:inline-flex" render={<Link href="/app" />}>
            Log in
          </Button>
          <Button render={<Link href="/app" />}>Start free</Button>
          <Sheet>
            <SheetTrigger
              aria-label="Open menu"
              className="flex size-9 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring/60 lg:hidden"
            >
              <Menu className="size-4" />
            </SheetTrigger>
            <SheetPopup className="w-[min(22rem,100vw)] gap-0 p-0">
              <SheetHeader className="border-b border-border px-4 py-3">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <Logo scale={0.5} />
              </SheetHeader>
              <div className="flex flex-col gap-1 overflow-y-auto p-3">
                <Link
                  href="/pricing"
                  className="rounded-lg px-3 py-2.5 text-sm font-bold outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/60"
                >
                  Pricing
                </Link>
                <Accordion multiple>
                  {menuItems.filter(isPanel).map((item) => (
                    <AccordionItem key={item.id} value={item.id}>
                      <AccordionTrigger className="rounded-lg px-3 py-2.5 text-sm font-bold outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/60">
                        {item.label}
                      </AccordionTrigger>
                      <AccordionPanel className="flex flex-col gap-4 px-1 pt-1 pb-3">
                        {item.groups.map((group) => (
                          <div key={group.label} className="flex flex-col gap-1">
                            <GroupLabel>{group.label}</GroupLabel>
                            {group.links.map((link) => (
                              <MenuLinkRow key={link.label} link={link} />
                            ))}
                          </div>
                        ))}
                      </AccordionPanel>
                    </AccordionItem>
                  ))}
                </Accordion>
                <div className="mt-2 flex flex-col gap-2 border-t border-border px-2 pt-4 pb-2">
                  <Button variant="outline" render={<Link href="/app" />}>
                    Log in
                  </Button>
                  <Button render={<Link href="/app" />}>Start free</Button>
                </div>
              </div>
            </SheetPopup>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
