"use client";

import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { type ReactNode, useEffect, useState } from "react";
import { easeOut } from "@/components/app/money-parts";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export const settingsSpring = { type: "spring", stiffness: 420, damping: 40 } as const;

export function useReduce() {
  const prefers = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && Boolean(prefers);
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export const formatInt = (n: number) => Math.round(n).toLocaleString("en-US");
export const formatMoney = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
export const formatCents = (n: number) => `$${n.toFixed(2)}`;

export function RollingNumber({ value, format = formatInt }: { value: number; format?: (n: number) => string }) {
  const reduce = useReduce();
  const mv = useMotionValue(value);
  const text = useTransform(mv, format);
  useEffect(() => {
    if (reduce) {
      mv.set(value);
      return;
    }
    const controls = animate(mv, value, { duration: 0.45, ease: easeOut });
    return () => controls.stop();
  }, [value, reduce, mv]);
  return <motion.span className="tabular-nums">{text}</motion.span>;
}

export function Collapse({ show, children }: { show: boolean; children: ReactNode }) {
  const reduce = useReduce();
  return (
    <AnimatePresence initial={false}>
      {show && (
        <motion.div
          animate={{ height: "auto", opacity: 1 }}
          className="overflow-hidden"
          exit={{ height: 0, opacity: 0 }}
          initial={{ height: 0, opacity: 0 }}
          transition={reduce ? { duration: 0 } : settingsSpring}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Swap({ id, children, className }: { id: string; children: ReactNode; className?: string }) {
  const reduce = useReduce();
  return (
    <AnimatePresence initial={false} mode="popLayout">
      <motion.span
        animate={{ opacity: 1, y: 0 }}
        className={cn("block", className)}
        exit={{ opacity: 0, y: reduce ? 0 : -3 }}
        initial={{ opacity: 0, y: reduce ? 0 : 3 }}
        key={id}
        transition={{ duration: 0.16, ease: easeOut }}
      >
        {children}
      </motion.span>
    </AnimatePresence>
  );
}

export function Section({
  title,
  description,
  action,
  children,
}: {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="mt-8 first:mt-0">
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        <div className="min-w-0">
          <h3 className="font-bold font-heading text-sm">{title}</h3>
          {description && <p className="mt-0.5 text-pretty text-muted-foreground text-sm">{description}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function Rows({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mt-3 divide-y overflow-hidden rounded-2xl border bg-card shadow-xs/5", className)}>{children}</div>;
}

export function Row({
  label,
  help,
  htmlFor,
  children,
  wide,
}: {
  label: ReactNode;
  help?: ReactNode;
  htmlFor?: string;
  children?: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 px-4 py-3.5">
      <div className="min-w-0 flex-1 basis-44">
        {htmlFor ? (
          <Label className="font-normal text-sm" htmlFor={htmlFor}>
            {label}
          </Label>
        ) : (
          <p className="text-sm">{label}</p>
        )}
        {help && <div className="mt-0.5 text-pretty text-muted-foreground text-xs">{help}</div>}
      </div>
      {children && <div className={cn("flex shrink-0 items-center gap-2", wide && "w-full @lg:w-72")}>{children}</div>}
    </div>
  );
}

export function TableHeadRow({ className, children }: { className: string; children: ReactNode }) {
  return <div className={cn("hidden items-center gap-4 bg-muted/40 px-4 py-2 text-muted-foreground text-xs @2xl:grid", className)}>{children}</div>;
}
