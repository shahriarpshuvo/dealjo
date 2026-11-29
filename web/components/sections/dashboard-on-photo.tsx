"use client";

import { ChartColumnIcon, CheckIcon, GiftIcon, HouseIcon, SettingsIcon, UsersIcon, ZapIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { InsetShell, type ShellNavItem, type ShellProject, type ShellWorkspace } from "@/components/inset-shell";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardDescription, CardHeader, CardPanel, CardTitle } from "@/components/ui/card";
import { Progress, ProgressIndicator, ProgressTrack } from "@/components/ui/progress";
import { customers, returningByWeek, shop, tallyPeriods, thisMonth } from "@/lib/sample-data";
import cafe5 from "@/public/photos/cafe5.jpg";

const shellWidth = 1000;

const checks = ["No app for customers to install", "Works with your point of sale", "No contracts"];

const projects: ShellProject[] = [];

const activeId = `project-${projects[0]?.id ?? ""}`;

const nav: ShellNavItem[] = [
  { id: activeId, label: "Home", icon: HouseIcon },
  { id: "customers", label: "Customers", icon: UsersIcon },
  { id: "automations", label: "Automations", icon: ZapIcon },
  { id: "rewards", label: "Rewards", icon: GiftIcon },
  { id: "reports", label: "Reports", icon: ChartColumnIcon },
  { id: "settings", label: "Settings", icon: SettingsIcon },
];

const workspaces: ShellWorkspace[] = [{ id: "juniper", name: shop.name, plan: shop.plan, initials: shop.initials, tone: "orange" }];

const user = { name: shop.owner, email: "maya@junipercoffee.example", initials: "MO" };

const drifting = customers.filter((customer) => customer.status === "drifting");

const stats = [
  { title: "Customers brought back", value: String(thisMonth.customersBroughtBack), detail: `${thisMonth.customersDelta} more than last month` },
  { title: "Revenue brought back", value: `$${thisMonth.revenueBroughtBack.toLocaleString("en-US")}`, detail: "Spent after a DealJo message" },
  { title: "About to drift", value: String(thisMonth.aboutToDrift), detail: "Regulars past their usual rhythm" },
];

const shellClassName =
  "h-full rounded-2xl border border-grey-200 bg-grey-50 shadow-xs/5 [--sidebar:var(--grey-50)] [--sidebar-accent:var(--grey-100)] [--sidebar-accent-foreground:var(--ink)] [--sidebar-border:var(--grey-200)] [--sidebar-primary:var(--ink)] [--sidebar-primary-foreground:var(--paper)] [&_header_button]:hidden [&_header_.bg-border]:hidden [&_header_[class*=-space-x-1]]:hidden [&_.mt-5]:hidden [&_[data-slot=avatar-fallback]]:bg-grey-200 [&_[data-slot=avatar-fallback]]:text-ink [&_.bg-orange-700]:bg-ink";

export function DashboardOnPhoto() {
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const fit = () => el.style.setProperty("--shell-scale", String(Math.min(1, el.clientWidth / shellWidth)));
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="mx-auto w-full max-w-6xl px-6 pb-16 sm:pt-10 lg:px-8 lg:pb-24" id="dashboard">
      <h2 className="sr-only">What the owner sees</h2>
      <p className="sr-only">
        {stats.map((stat) => `${stat.title}: ${stat.value}, ${stat.detail.toLowerCase()}`).join(". ")}. {drifting.length} regulars are
        about to drift: {drifting.map((customer) => customer.name).join(", ")}.
      </p>
      <div className="relative">
        <ul className="relative z-10 mb-5 flex flex-col gap-2 text-sm text-muted-foreground sm:mx-auto sm:mb-6 sm:w-fit sm:flex-row sm:gap-6 lg:absolute lg:top-0 lg:mb-0 lg:translate-x-[-50%] lg:translate-y-[-50%] lg:left-1/2 lg:gap-7 lg:rounded-full lg:border lg:bg-paper lg:px-7 lg:py-3 lg:shadow-xs/5">
          {checks.map((check) => (
            <li className="flex items-center gap-2 whitespace-nowrap" key={check}>
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-green text-ink">
                <CheckIcon className="size-3" strokeWidth={3} />
              </span>
              {check}
            </li>
          ))}
        </ul>
      <div className="relative overflow-hidden rounded-3xl bg-grey-100 p-3 sm:p-6 lg:p-10">
        <Image
          alt="A barista in a cap pouring steamed milk at the counter"
          className="object-cover"
          fill
          sizes="(min-width: 1152px) 1088px, 100vw"
          src={cafe5}
        />
        <div className="relative" ref={frame}>
          <div className="relative mx-auto h-[calc(760px*var(--shell-scale,1))] w-[calc(1000px*var(--shell-scale,1))]">
            <div className="h-[760px] w-[1000px] origin-top-left scale-(--shell-scale,1)" inert>
              <InsetShell breadcrumbs={[shop.name, "Home"]} className={shellClassName} nav={nav} projects={projects} user={user} workspaces={workspaces}>
                <div className="mx-auto flex w-full max-w-4xl flex-col gap-5 px-4 py-6 @3xl:px-8 @3xl:py-8">
                  <div>
                    <h3 className="text-balance font-heading font-semibold text-xl tracking-tight">This month</h3>
                    <p className="mt-1 text-muted-foreground">{tallyPeriods[0].range}</p>
                  </div>
                  <div className="grid gap-4 @xl:grid-cols-3">
                    {stats.map((stat) => (
                      <Card key={stat.title}>
                        <CardHeader>
                          <CardDescription>{stat.title}</CardDescription>
                          <CardTitle className="text-3xl tabular-nums">{stat.value}</CardTitle>
                        </CardHeader>
                        <CardPanel>
                          <p className="text-muted-foreground text-xs">{stat.detail}</p>
                        </CardPanel>
                      </Card>
                    ))}
                  </div>
                  <div className="grid gap-4 @2xl:grid-cols-2">
                  <Card>
                    <CardHeader className="p-4 sm:p-6">
                      <CardTitle>About to drift</CardTitle>
                      <CardDescription>They usually visit every 7 to 14 days and are now past that rhythm.</CardDescription>
                    </CardHeader>
                    <CardPanel className="p-2 sm:p-6">
                      <ul className="divide-y divide-border">
                        {drifting.map((customer) => (
                          <li className="flex items-center gap-3 py-2.5" key={customer.id}>
                            <Avatar className="size-8">
                              <AvatarFallback>{customer.initials}</AvatarFallback>
                            </Avatar>
                            <span className="truncate font-medium">{customer.name}</span>
                            <span className="ms-auto shrink-0 text-muted-foreground text-sm whitespace-nowrap tabular-nums">
                              {customer.lastVisitDaysAgo} days
                            </span>
                          </li>
                        ))}
                      </ul>
                    </CardPanel>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle>Returning by week</CardTitle>
                      <CardDescription>Customers who came back after a DealJo message.</CardDescription>
                    </CardHeader>
                    <CardPanel className="flex flex-col gap-2.5">
                      {returningByWeek.map((week) => (
                        <div className="flex items-center gap-3" key={week.week}>
                          <span className="w-20 shrink-0 text-muted-foreground text-xs">{week.label}</span>
                          <Progress aria-label={`${week.label}: ${week.count} customers`} className="gap-0" max={30} value={week.count}>
                            <ProgressTrack>
                              <ProgressIndicator className={week.ours ? "bg-primary" : "bg-grey-300"} />
                            </ProgressTrack>
                          </Progress>
                          <span className="w-6 shrink-0 text-right text-sm tabular-nums">{week.count}</span>
                        </div>
                      ))}
                    </CardPanel>
                  </Card>
                  </div>
                </div>
              </InsetShell>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
