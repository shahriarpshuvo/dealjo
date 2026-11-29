"use client";

import {
  BarChart3Icon,
  GiftIcon,
  HomeIcon,
  MegaphoneIcon,
  MenuIcon,
  MoonIcon,
  SettingsIcon,
  StarIcon,
  SunIcon,
  UsersIcon,
  WorkflowIcon,
  ChevronsUpDownIcon,
  CreditCardIcon,
  LogOutIcon,
  UserIcon,
  PlusIcon,
  XIcon,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { DashboardProvider, useDashboard } from "@/components/app/dashboard-store";
import { HeaderSlotContext } from "@/components/app/header-slot";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { groupStyle, press, spring, Tween } from "@/components/app/money-parts";
import { Logo } from "@/components/logo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Menu, MenuGroup, MenuGroupLabel, MenuItem, MenuLinkItem, MenuPopup, MenuRadioGroup, MenuRadioItem, MenuSeparator, MenuTrigger } from "@/components/ui/menu";
import { type BranchId, branches, navItems, shop } from "@/lib/dashboard-data";
import { cn } from "@/lib/utils";

const icons: Record<string, ReactNode> = {
  Home: <HomeIcon />,
  Customers: <UsersIcon />,
  Automations: <WorkflowIcon />,
  Campaigns: <MegaphoneIcon />,
  Rewards: <GiftIcon />,
  Reviews: <StarIcon />,
  Reports: <BarChart3Icon />,
  Settings: <SettingsIcon />,
};

const easeOut = [0.23, 1, 0.32, 1] as const;

export function AppFrame({ children }: { children: ReactNode }) {
  return (
    <DashboardProvider>
      <Frame>{children}</Frame>
    </DashboardProvider>
  );
}

function Frame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { groupId, setGroupId, drifting, groups, branchId, setBranchId, branchName } = useDashboard();
  const [drawer, setDrawer] = useState(false);
  const [dark, setDark] = useState(false);
  const reduce = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const drawerRef = useRef<HTMLDivElement>(null);
  const [slot, setSlot] = useState<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDark(localStorage.getItem("dj-app-theme") === "dark");
  }, []);
  useEffect(() => {
    if (drawer) drawerRef.current?.focus();
  }, [drawer]);
  useEffect(() => {
    setDrawer(false);
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [pathname]);

  const toggleTheme = () => {
    setDark((d) => {
      localStorage.setItem("dj-app-theme", d ? "light" : "dark");
      return !d;
    });
  };

  const current = navItems.find((n) => n.href === pathname) ?? navItems[0];
  const isHome = pathname === "/app";

  const themeButton = (
    <Button aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} onClick={toggleTheme} size="icon-sm" variant="ghost">
      {dark ? <SunIcon /> : <MoonIcon />}
    </Button>
  );

  const branchMenu = (
    <MenuPopup align="start" className={cn("w-(--anchor-width)", dark && "dark")} side="bottom">
      <MenuGroup>
        <MenuGroupLabel>
          {shop.name}
        </MenuGroupLabel>
        <MenuRadioGroup onValueChange={(v) => setBranchId(v as BranchId | "all")} value={branchId}>
          <MenuRadioItem closeOnClick value="all">All branches</MenuRadioItem>
          {branches.map((b) => (
            <MenuRadioItem closeOnClick key={b.id} value={b.id}>
              {b.name}
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuGroup>
      <MenuSeparator />
      <MenuItem disabled>
        <PlusIcon />
        Add a branch
      </MenuItem>
    </MenuPopup>
  );

  const profileMenu = (side: "top" | "bottom") => (
    <MenuPopup align={side === "top" ? "start" : "end"} className={cn("min-w-56", dark && "dark")} side={side}>
      <MenuGroup>
        <MenuGroupLabel>
          {shop.owner}, {shop.plan} plan
        </MenuGroupLabel>
        <MenuLinkItem render={<Link href="/app/settings" />}>
          <UserIcon />
          Profile settings
        </MenuLinkItem>
        <MenuLinkItem render={<Link href="/app/settings?tab=billing" />}>
          <CreditCardIcon />
          Plan and billing
        </MenuLinkItem>
      </MenuGroup>
      <MenuSeparator />
      <MenuLinkItem render={<Link href="/" />}>
        <LogOutIcon />
        Log out
      </MenuLinkItem>
    </MenuPopup>
  );

  const sidebar = (where: "rail" | "drawer") => (
    <div className="flex h-full flex-col gap-6 overflow-y-auto p-3">
      <div className="flex items-center gap-2.5 px-1.5 pt-1">
        <Link aria-label="DealJo home" className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring" href="/">
          <Logo tone={dark ? "dark" : "light"} scale={0.5} />
        </Link>
      </div>
      <Menu>
        <MenuTrigger
          aria-label={`Switch branch, current ${branchName}`}
          className={cn(
            "-mt-2 flex w-full cursor-pointer items-center gap-2.5 rounded-xl border bg-card p-2 text-left outline-none hover:bg-accent/60 focus-visible:ring-2 focus-visible:ring-ring",
            press,
          )}
        >
          <Avatar className="rounded-lg [--avatar-size:--spacing(7)]">
            <AvatarFallback className="rounded-lg bg-green/25">JC</AvatarFallback>
          </Avatar>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-xs">{shop.name}</span>
            <span className="truncate text-muted-foreground text-xs">{branchName}</span>
          </span>
          <ChevronsUpDownIcon className="size-3.5 shrink-0 text-muted-foreground" />
        </MenuTrigger>
        {branchMenu}
      </Menu>
      <nav aria-label="Main" className="isolate flex flex-col gap-0.5">
        {navItems.map((n) => {
          const active = n.href === current.href;
          return (
            <Link
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative flex h-8 cursor-pointer items-center gap-2.5 rounded-lg px-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4 [&_svg]:opacity-80",
                press,
                active ? "text-foreground" : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
              )}
              href={n.href}
              key={n.href}
              onClick={() => setDrawer(false)}
            >
              {active && (
                <motion.span
                  className="absolute inset-0 -z-10 rounded-lg bg-accent"
                  layoutId={`${uid}-${where}-nav`}
                  transition={reduce ? { duration: 0 } : spring}
                />
              )}
              {icons[n.label]}
              <span className="flex-1">{n.label}</span>
              {n.label === "Customers" && drifting ? (
                <Badge className="tabular-nums" size="sm" variant="secondary">
                  {drifting}
                </Badge>
              ) : null}
            </Link>
          );
        })}
      </nav>
      <div className="isolate flex flex-col gap-1">
        <span className="px-2.5 text-muted-foreground text-xs">Campaigns</span>
        {groups.map((g) => {
          const s = groupStyle[g.id];
          const Icon = s.icon;
          const active = isHome && g.id === groupId;
          return (
            <Link
              aria-pressed={active}
              className={cn(
                "relative flex h-11 cursor-pointer items-center gap-2.5 rounded-lg px-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring",
                press,
                !active && "hover:bg-accent/60",
              )}
              href="/app"
              key={g.id}
              onClick={() => {
                setGroupId(active ? "all" : g.id);
                setDrawer(false);
              }}
            >
              {active && (
                <motion.span
                  className="absolute inset-0 -z-10 rounded-lg bg-accent"
                  layoutId={`${uid}-${where}-group`}
                  transition={reduce ? { duration: 0 } : spring}
                />
              )}
              <Icon className="size-4 shrink-0 text-muted-foreground" />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate">{g.short}</span>
                <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                  <span className={cn("size-1.5 rounded-full", s.dot)} />
                  This month
                </span>
              </span>
              <span className="text-foreground text-xs">
                <Tween format={(n) => `$${Math.round(n).toLocaleString("en-US")}`} value={g.revenue} />
              </span>
            </Link>
          );
        })}
      </div>
      <div className="mt-auto flex items-center gap-1 rounded-xl border bg-card p-1.5">
        <Menu>
          <MenuTrigger
            aria-label="Profile and plan"
            className={cn(
              "flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 rounded-lg p-1 text-left outline-none hover:bg-accent/60 focus-visible:ring-2 focus-visible:ring-ring",
              press,
            )}
          >
            <Avatar className="[--avatar-size:--spacing(7)]">
              <AvatarFallback className="bg-muted">MC</AvatarFallback>
            </Avatar>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-xs">{shop.owner}</span>
              <span className="truncate text-muted-foreground text-xs">{shop.plan} plan</span>
            </span>
            <ChevronsUpDownIcon className="size-3.5 shrink-0 text-muted-foreground" />
          </MenuTrigger>
          {profileMenu("top")}
        </Menu>
        {themeButton}
      </div>
    </div>
  );

  return (
    <div
      className={cn(
        "@container relative isolate flex h-dvh w-full overflow-hidden bg-background text-foreground text-sm",
        dark && "dark",
      )}
      onKeyDown={(e) => {
        if (e.key === "Escape" && drawer) setDrawer(false);
      }}
      style={{ colorScheme: dark ? "dark" : "light" }}
    >
      <aside className="hidden w-60 shrink-0 border-r bg-muted/40 @4xl:block">{sidebar("rail")}</aside>

      <AnimatePresence>
        {drawer && (
          <>
            <motion.div
              animate={{ opacity: 1 }}
              aria-hidden
              className="absolute inset-0 z-40 bg-black/32 @4xl:hidden"
              exit={{ opacity: 0 }}
              initial={{ opacity: 0 }}
              key="backdrop"
              onClick={() => setDrawer(false)}
              transition={{ duration: 0.2, ease: easeOut }}
            />
            <motion.div
              animate={{ x: 0 }}
              aria-label="Navigation"
              aria-modal
              className="absolute inset-y-0 left-0 z-50 w-72 max-w-[85%] border-r bg-background outline-none @4xl:hidden"
              exit={{ x: "-100%" }}
              initial={{ x: "-100%" }}
              key="drawer"
              ref={drawerRef}
              role="dialog"
              tabIndex={-1}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 42 }}
            >
              <Button
                aria-label="Close navigation"
                className="absolute top-3 right-3 z-10"
                onClick={() => setDrawer(false)}
                size="icon-sm"
                variant="ghost"
              >
                <XIcon />
              </Button>
              {sidebar("drawer")}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="relative flex min-w-0 flex-1 flex-col">
        <header className="flex h-12 shrink-0 items-center gap-2 border-b px-3 @4xl:h-14 @4xl:px-6">
          <Button aria-label="Open navigation" className="@4xl:hidden" onClick={() => setDrawer(true)} size="icon-sm" variant="ghost">
            <MenuIcon />
          </Button>
          <Breadcrumb className="min-w-0">
            <BreadcrumbList className="flex-nowrap">
              <BreadcrumbItem className="hidden @2xl:inline-flex">
                <BreadcrumbLink render={<Link href="/app" />}>{shop.name}</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden @2xl:inline-flex" />
              <BreadcrumbItem className="hidden @2xl:inline-flex">{branchName}</BreadcrumbItem>
              <BreadcrumbSeparator className="hidden @2xl:inline-flex" />
              <BreadcrumbItem className="min-w-0">
                <BreadcrumbPage className="truncate">{current.label}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="ms-auto flex shrink-0 items-center gap-2" ref={setSlot} />
          <span className="flex shrink-0 items-center gap-1 @4xl:hidden">
            {themeButton}
            <Menu>
              <MenuTrigger
                aria-label="Profile and plan"
                className="cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Avatar className="[--avatar-size:--spacing(7)]">
                  <AvatarFallback className="bg-muted text-xs">MC</AvatarFallback>
                </Avatar>
              </MenuTrigger>
              {profileMenu("bottom")}
            </Menu>
          </span>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto" ref={scrollRef}>
          <motion.div
            animate={{ opacity: 1 }}
            className="flex flex-col gap-5 px-4 pt-5 pb-10 @4xl:px-6 @4xl:pt-6"
            initial={reduce ? false : { opacity: 0 }}
            key={pathname}
            transition={{ duration: 0.15, ease: easeOut }}
          >
            <HeaderSlotContext.Provider value={slot}>{children}</HeaderSlotContext.Provider>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
