"use client";

import { useDashboard } from "@/components/app/dashboard-store";
import { card, Tween } from "@/components/app/money-parts";
import { PageHeader } from "@/components/app/page-header";
import { DoneButton } from "@/components/app/done-button";
import { SendIcon } from "lucide-react";
import { ReviewFeed, Stars } from "@/components/app/reviews/review-feed";
import { Progress } from "@/components/ui/progress";
import { branches, reviewTotals } from "@/lib/dashboard-data";
import { branchAverage, reviewMonth, reviews } from "@/lib/data-reviews";

function branchGoal(id: string) {
  const base = branches.map((b) => ({ id: b.id, n: Math.floor(reviewTotals.goal * b.share) }));
  const left = reviewTotals.goal - base.reduce((s, b) => s + b.n, 0);
  const top = [...branches].sort((a, b) => b.share - a.share)[0].id;
  const own = base.find((b) => b.id === id)?.n ?? reviewTotals.goal;
  return id === top ? own + left : own;
}

const one = (n: number) => n.toFixed(1);
const pct = (n: number) => `${Math.round(n)}%`;

export function ReviewsPage() {
  const { branchId, branchName, scale } = useDashboard();
  const list = branchId === "all" ? reviews : reviews.filter((r) => r.branch === branchId);
  const month = list.filter((r) => r.date.startsWith(reviewMonth));
  const avg = branchId === "all" ? reviewTotals.average : branchAverage[branchId];
  const total = branchId === "all" ? reviewTotals.allTime : scale(reviewTotals.allTime);
  const goal = branchId === "all" ? reviewTotals.goal : branchGoal(branchId);
  const google = month.length ? (month.filter((r) => r.source === "google").length / month.length) * 100 : 0;
  const where = branchId === "all" ? "across all branches" : `at ${branchName}`;

  return (
    <>
      <PageHeader action={<DoneButton done="Requests sent" icon={SendIcon} label="Ask for reviews" />} title="Reviews">
        {one(avg)} average from {total} reviews, {month.length} new this month {where}.
      </PageHeader>

      <div className="grid gap-3 @lg:grid-cols-3">
        <div className={`${card} flex flex-col gap-2 p-4`}>
          <p className="text-muted-foreground text-sm">Average rating, all time</p>
          <div className="flex items-baseline gap-2">
            <span className="font-bold font-heading text-2xl tabular-nums">
              <Tween format={one} value={avg} />
            </span>
            <Stars rating={Math.round(avg)} />
          </div>
          <p className="text-muted-foreground text-xs">All time, from {total} reviews</p>
        </div>
        <div className={`${card} flex flex-col gap-2 p-4`}>
          <p className="text-muted-foreground text-sm">Reviews this month</p>
          <div className="flex items-baseline gap-1.5">
            <span className="font-bold font-heading text-2xl tabular-nums">{month.length}</span>
            <span className="text-muted-foreground text-sm">of {goal} goal</span>
          </div>
          <Progress aria-label="Monthly review goal" value={Math.min(100, (month.length / goal) * 100)} />
        </div>
        <div className={`${card} flex flex-col gap-2 p-4`}>
          <p className="text-muted-foreground text-sm">Posted to Google</p>
          <span className="font-bold font-heading text-2xl tabular-nums">
            <Tween format={pct} value={google} />
          </span>
          <p className="text-muted-foreground text-xs">Of this month's reviews</p>
        </div>
      </div>

      <ReviewFeed reviews={list} />
    </>
  );
}
