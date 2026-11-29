"use client";

import { CheckCheckIcon, MessageSquareReplyIcon, SparklesIcon, StarIcon } from "lucide-react";
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { card } from "@/components/app/money-parts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTab } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { branches } from "@/lib/dashboard-data";
import type { Review } from "@/lib/data-reviews";
import { cn } from "@/lib/utils";

type Filter = "all" | "open" | "replied";

const spring = { type: "spring", stiffness: 420, damping: 34 } as const;

const dateFmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const formatDate = (d: string) => dateFmt.format(new Date(`${d}T00:00:00Z`));
const branchName = (id: string) => branches.find((b) => b.id === id)?.name ?? id;

function draftFor(r: Review) {
  const first = r.customer.split(" ")[0];
  if (r.rating >= 4) return `Thanks so much ${first}, this made our day. We will have your usual ready next time you are in at ${branchName(r.branch)}.`;
  if (r.rating === 3) return `Thanks for the honest note ${first}. We have passed it to the ${branchName(r.branch)} team, and your next pastry is on us.`;
  return `Sorry ${first}, that is not the visit we want for you. Maya here, the owner. Your next drink is on us, and we are fixing the weekend wait at ${branchName(r.branch)}.`;
}

function Count({ value }: { value: number }) {
  const reduce = useReducedMotion();
  const prev = useRef(value);
  const dir = value >= prev.current ? 1 : -1;
  useEffect(() => {
    prev.current = value;
  }, [value]);
  return (
    <span className="relative inline-flex h-4 min-w-[1ch] justify-center overflow-hidden tabular-nums">
      <AnimatePresence custom={dir} initial={false} mode="popLayout">
        <motion.span
          animate={{ y: 0, opacity: 1 }}
          custom={dir}
          exit={reduce ? { opacity: 0 } : { y: `${-dir * 100}%`, opacity: 0 }}
          initial={reduce ? { opacity: 0 } : { y: `${dir * 100}%`, opacity: 0 }}
          key={value}
          transition={spring}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <span aria-label={`${rating} out of 5 stars`} className={cn("inline-flex items-center gap-0.5", className)} role="img">
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon
          aria-hidden
          className={cn("size-3.5", i < rating ? "fill-warning text-warning" : "fill-muted text-muted")}
          key={i}
        />
      ))}
    </span>
  );
}

function ReviewRow({
  review: r,
  replying,
  settling,
  onStart,
  onCancel,
  onPost,
}: {
  review: Review;
  replying: boolean;
  settling: boolean;
  onStart: () => void;
  onCancel: () => void;
  onPost: (text: string) => void;
}) {
  const reduce = useReducedMotion();
  const present = useIsPresent();
  const [draft, setDraft] = useState("");
  const replied = !!r.reply || settling;
  return (
    <motion.article
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={cn("flex gap-3 rounded-xl p-3 transition-colors hover:bg-accent/60", !present && "pointer-events-none")}
      exit={
        reduce
          ? { opacity: 0, transition: { duration: 0.15 } }
          : { opacity: 0, scale: 0.98, x: 12, transition: { duration: 0.15, ease: [0.23, 1, 0.32, 1] } }
      }
      initial={reduce ? false : { opacity: 0, y: 8, scale: 0.98 }}
      layout={!reduce}
      transition={spring}
    >
      <span
        aria-hidden
        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-[11px] text-foreground"
      >
        {r.initials}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-foreground text-sm">{r.customer}</span>
          <Stars rating={r.rating} />
          <span className="ms-auto shrink-0 text-muted-foreground text-xs">{formatDate(r.date)}</span>
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-1.5 text-muted-foreground text-xs">
          <span>{branchName(r.branch)}</span>
          <Badge size="sm" variant="outline">
            {r.source === "google" ? "Google" : "In app"}
          </Badge>
        </div>
        <p className="mt-2 text-pretty text-sm leading-relaxed">{r.body}</p>

        <AnimatePresence initial={false} mode="popLayout">
          {replied ? (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 flex gap-2 rounded-xl bg-muted/60 p-3 text-sm"
              initial={reduce ? false : { opacity: 0, y: 6 }}
              key="reply"
              transition={spring}
            >
              <CheckCheckIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-success dark:text-success" />
              <div className="min-w-0">
                <p className="text-muted-foreground text-xs">Your reply</p>
                <p className="mt-0.5 text-pretty leading-relaxed">{r.reply ?? draft}</p>
              </div>
            </motion.div>
          ) : replying ? (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 flex flex-col gap-2"
              initial={reduce ? false : { opacity: 0, y: 6 }}
              key="compose"
              transition={spring}
            >
              <Textarea
                aria-label={`Reply to ${r.customer}`}
                autoFocus
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") onCancel();
                  if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && draft.trim()) onPost(draft.trim());
                }}
                placeholder={`Reply to ${r.customer.split(" ")[0]}`}
                value={draft}
              />
              <div className="flex flex-wrap items-center gap-2">
                <Button onClick={() => setDraft(draftFor(r))} size="xs" variant="ghost">
                  <SparklesIcon />
                  Draft a reply
                </Button>
                <span className="ms-auto flex gap-2">
                  <Button onClick={onCancel} size="xs" variant="outline">
                    Cancel
                  </Button>
                  <Button disabled={!draft.trim()} onClick={() => onPost(draft.trim())} size="xs">
                    Post reply
                  </Button>
                </span>
              </div>
            </motion.div>
          ) : (
            <motion.div animate={{ opacity: 1 }} className="mt-2" initial={reduce ? false : { opacity: 0 }} key="action">
              <Button onClick={onStart} size="xs" variant="outline">
                <MessageSquareReplyIcon />
                Reply
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

export function ReviewFeed({ reviews: initial }: { reviews: Review[] }) {
  const reduce = useReducedMotion();
  const [replies, setReplies] = useState<Record<string, string>>({});
  const [settling, setSettling] = useState<string[]>([]);
  const [replying, setReplying] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("open");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const items = initial.map((r) => (replies[r.id] ? { ...r, reply: replies[r.id] } : r));
  const open = items.filter((r) => !r.reply);
  const counts = { all: items.length, open: open.length, replied: items.length - open.length };
  const visible = items.filter((r) => filter === "all" || (filter === "open" ? !r.reply : !!r.reply));

  const post = (id: string, text: string) => {
    setReplying(null);
    setSettling((s) => [...s, id]);
    timers.current.push(
      setTimeout(
        () => {
          setReplies((m) => ({ ...m, [id]: text }));
          setSettling((s) => s.filter((x) => x !== id));
        },
        reduce ? 0 : 700,
      ),
    );
  };

  return (
    <section aria-label="Reviews" className={cn(card, "flex flex-col text-card-foreground")}>
      <header className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3">
        <h3 className="font-bold font-heading text-sm">Latest reviews</h3>
        <Tabs onValueChange={(v) => setFilter(v as Filter)} value={filter}>
          <TabsList aria-label="Filter reviews" className="text-muted-foreground" size="sm">
            {(
              [
                { value: "all", label: "All", count: counts.all },
                { value: "open", label: "Needs reply", count: counts.open },
                { value: "replied", label: "Replied", count: counts.replied },
              ] as const
            ).map((o) => (
              <TabsTab className="gap-1 px-2 text-xs sm:text-xs" key={o.value} value={o.value}>
                {o.label}
                <span className="text-muted-foreground">
                  <Count value={o.count} />
                </span>
              </TabsTab>
            ))}
          </TabsList>
        </Tabs>
      </header>

      <div className="flex min-h-[320px] flex-col gap-1 p-2" role="tabpanel">
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map((r) => (
            <ReviewRow
              key={r.id}
              onCancel={() => setReplying(null)}
              onPost={(text) => post(r.id, text)}
              onStart={() => setReplying(r.id)}
              replying={replying === r.id}
              review={r}
              settling={settling.includes(r.id)}
            />
          ))}
          {visible.length === 0 && (
            <motion.div
              animate={{ opacity: 1, scale: 1 }}
              className="my-auto flex flex-col items-center gap-2 py-10 text-center"
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              key="empty"
              transition={spring}
            >
              <span className="flex size-9 items-center justify-center rounded-full bg-success/12 text-success-foreground dark:text-success">
                <CheckCheckIcon className="size-4" />
              </span>
              <p className="text-sm">{filter === "replied" ? "No replies yet" : "All caught up"}</p>
              <p className="text-muted-foreground text-xs">
                {filter === "replied" ? "Reviews you reply to land here." : "Every review has a reply."}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
