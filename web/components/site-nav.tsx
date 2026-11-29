"use client";

import {
  BookMarked,
  BookOpen,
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
  Footprints,
  Flower2,
  Gift,
  ListOrdered,
  Lock,
  Mail,
  Menu,
  Plug,
  PawPrint,
  Puzzle,
  Repeat,
  Scale,
  Scissors,
  ShoppingBasket,
  Smartphone,
  Sparkles,
  Star,
  Store,
  Tag,
  UserPlus,
  Users2,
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
        label: "Bring customers back",
        links: [
          { icon: Repeat, label: "Rhythm nudges", href: "#" },
          { icon: UserPlus, label: "Second-visit converter", href: "#" },
          { icon: Footprints, label: "Win-back ladder", href: "#" },
          { icon: Gift, label: "Loyalty rewards", href: "#" },
        ],
      },
      {
        label: "Fill demand",
        links: [
          { icon: Clock3, label: "Slow-hour filler", href: "#" },
          { icon: Tag, label: "Smart offers", href: "#" },
          { icon: Sparkles, label: "Moment triggers", href: "#" },
          { icon: ShoppingBasket, label: "Basket growth", href: "#" },
        ],
      },
      {
        label: "Word of mouth",
        links: [
          { icon: Star, label: "Review routing", href: "#" },
          { icon: Users2, label: "Referrals", href: "#" },
          { icon: Crown, label: "VIP recognition", href: "#" },
        ],
      },
      {
        label: "Platform",
        links: [
          { icon: Smartphone, label: "Branded customer page", href: "#" },
          { icon: Brain, label: "AI personalization", href: "#" },
          { icon: ChartColumn, label: "Revenue brought back", href: "#" },
          { icon: Plug, label: "Integrations and POS", href: "#" },
        ],
      },
    ],
    promo: {
      title: "See it on your own numbers",
      text: "Connect your till and see who is about to drift away.",
      button: "Start free",
      href: "/app",
    },
  },
  { id: "pricing", label: "Pricing", href: "/pricing" },
  {
    id: "industries",
    label: "Industries",
    columns: 2,
    groups: [
      {
        label: "Food and drink",
        links: [
          { icon: Coffee, label: "Cafes", href: "#" },
          { icon: Croissant, label: "Bakeries", href: "#" },
        ],
      },
      {
        label: "Services and retail",
        links: [
          { icon: Scissors, label: "Salons and barbers", href: "#" },
          { icon: Store, label: "Boutiques and gift shops", href: "#" },
          { icon: Flower2, label: "Florists", href: "#" },
          { icon: PawPrint, label: "Pet stores", href: "#" },
          { icon: Camera, label: "Studios", href: "#" },
        ],
      },
    ],
    promo: {
      title: "Not on the list?",
      text: "DealJo works for any local shop that grows on returning customers.",
      button: "Talk to us",
      href: "#",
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
          { icon: BookOpen, label: "Blog", href: "#" },
          { icon: ListOrdered, label: "How it works", href: "#" },
          { icon: BookMarked, label: "Guides", href: "#" },
        ],
      },
      {
        label: "Tools",
        links: [
          { icon: Plug, label: "Integrations", href: "#" },
          { icon: Calculator, label: "Lost regulars calculator", href: "#" },
        ],
      },
      {
        label: "Compare",
        links: [{ icon: Scale, label: "DealJo vs loyalty tools", href: "#" }],
      },
    ],
    promo: {
      title: "What a lost regular costs",
      text: "A short guide to the revenue that leaves quietly, and how to bring it back.",
      button: "Read the guide",
      href: "#",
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
          { icon: Building2, label: "About", href: "#" },
          { icon: Mail, label: "Contact", href: "#" },
          { icon: Lock, label: "Privacy", href: "#" },
        ],
      },
    ],
    promo: {
      title: "Become a design partner",
      text: "We are working with a small group of Calgary shops before launch.",
      button: "Apply",
      href: "#",
    },
  },
];

const panelWidthClasses: Record<number, string> = {
  1: "w-[500px]",
  2: "w-[760px]",
  3: "w-[940px]",
  4: "w-[1200px]",
};

function MenuLinkRow({ link }: { link: MenuLink }) {
  return (
    <a
      href={link.href}
      className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm text-foreground outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/60"
    >
      <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-foreground/5 text-muted-foreground">
        <link.icon className="size-4" />
      </span>
      {link.label}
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
    <div className="flex min-w-40 flex-col gap-1">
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
  "Read the guide": { src: "/photos/cafe4.jpg", alt: "A customer paying at a cafe counter" },
  Apply: { src: "/photos/flor2.jpg", alt: "A florist arranging a bouquet" },
};

function PromoCard({ promo, className }: { promo: Promo; className?: string }) {
  const image = promoImages[promo.button] ?? promoImages["Start free"];
  return (
    <div
      className={cn(
        "flex w-64 shrink-0 flex-col self-stretch overflow-hidden rounded-xl bg-muted",
        className,
      )}
    >
      <div className="relative min-h-32 flex-1">
        <Image alt={image.alt} className="object-cover" fill sizes="256px" src={image.src} />
      </div>
      <div className="flex flex-col gap-2 p-4">
        <p className="flex items-center gap-2 text-sm font-bold">
          <span className="size-2 shrink-0 rounded-full bg-green" />
          {promo.title}
        </p>
        <p className="text-sm leading-snug text-muted-foreground">{promo.text}</p>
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
                    "max-w-[calc(100vw-2rem)] rounded-2xl border border-white/60 bg-popover/90 shadow-xl/10 backdrop-blur-2xl backdrop-saturate-150 before:rounded-[calc(var(--radius-2xl)-1px)] dark:border-white/10",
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
                      "flex gap-6 p-4 pr-3",
                      item.columns === 4 && "@max-[1183px]:flex-col",
                    )}
                  >
                    <div
                      className={cn(
                        "grid grid-flow-col auto-cols-max gap-x-4 gap-y-5",
                        item.columns === 4 &&
                          "@max-[1183px]:grid-flow-row @max-[1183px]:grid-cols-2",
                      )}
                    >
                      {item.groups.map((group) => (
                        <Group key={group.label} group={group} />
                      ))}
                    </div>
                    <PromoCard
                      className={item.columns === 4 ? "@max-[1183px]:w-full" : undefined}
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
