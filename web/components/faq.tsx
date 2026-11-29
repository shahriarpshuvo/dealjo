"use client";

import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import { CheckIcon, LinkIcon, PlusIcon } from "lucide-react";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

function useReducedMotionSafe() {
  const prefers = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && Boolean(prefers);
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqProps {
  title?: ReactNode;
  description?: ReactNode;
  items: FaqItem[];
  className?: string;
}

const ease = [0.23, 1, 0.32, 1] as const;

function CopyLink({ id, question, variant }: { id: string; question: string; variant: "gutter" | "inline" }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    const url = `${window.location.origin}${window.location.pathname}${window.location.search}#faq-${id}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
    }
    window.history.replaceState(null, "", `#faq-${id}`);
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };
  const icon = (
    <AnimatePresence initial={false} mode="popLayout">
      <motion.span
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        exit={{ opacity: 0, scale: 0.6, filter: "blur(2px)" }}
        initial={{ opacity: 0, scale: 0.6, filter: "blur(2px)" }}
        key={copied ? "y" : "n"}
        transition={{ duration: 0.16, ease }}
      >
        {copied ? <CheckIcon className="size-3.5" /> : <LinkIcon className="size-3.5" />}
      </motion.span>
    </AnimatePresence>
  );

  if (variant === "inline") {
    return (
      <button
        className="inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-md px-2 text-muted-foreground text-xs outline-none transition-[background-color,color,translate,scale,rotate] duration-150 ease-out -ms-2 hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.97]"
        onClick={copy}
        type="button"
      >
        {icon}
        <span aria-live="polite">{copied ? "Link copied" : "Copy link"}</span>
      </button>
    );
  }

  return (
    <button
      aria-label={copied ? "Link copied" : `Copy link to “${question}”`}
      className={cn(
        "absolute top-[1.1rem] -left-10 hidden size-8 cursor-pointer items-center justify-center rounded-lg text-muted-foreground opacity-0 outline-none transition-[opacity,background-color,color,translate,scale,rotate] duration-150 ease-out hover:bg-accent hover:text-foreground focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.94] group-hover/item:opacity-100 xl:flex",
        copied && "opacity-100",
      )}
      onClick={copy}
      tabIndex={-1}
      type="button"
    >
      {icon}
    </button>
  );
}

export function Faq({ title = "Questions, answered", description, items, className }: FaqProps) {
  const reduce = useReducedMotionSafe();
  const [open, setOpen] = useState<string[]>([]);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const match = window.location.hash.match(/^#faq-(.+)$/);
    if (!match) return;
    const id = decodeURIComponent(match[1]);
    if (!items.some((i) => i.id === id)) return;
    setOpen([id]);
    requestAnimationFrame(() =>
      listRef.current?.querySelector(`[data-faq="${CSS.escape(id)}"]`)?.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" }),
    );
  }, [items, reduce]);

  return (
    <MotionConfig reducedMotion="user">
      <section className={cn("mx-auto w-full max-w-6xl px-6 lg:px-8", className)}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
          <div className="min-w-0 lg:sticky lg:top-8 lg:self-start">
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
            {description && <p className="mt-3 text-pretty text-muted-foreground text-sm leading-relaxed">{description}</p>}
          </div>

          <div className="min-w-0" ref={listRef}>
            <AccordionPrimitive.Root multiple={false} onValueChange={(v) => setOpen(v as string[])} value={open}>
              {items.map((item) => (
                <AccordionPrimitive.Item
                  className="group/item relative scroll-mt-24 border-b"
                  data-faq={item.id}
                  id={`faq-${item.id}`}
                  key={item.id}
                  value={item.id}
                >
                  <AccordionPrimitive.Header className="flex items-start gap-2">
                    <AccordionPrimitive.Trigger className="group/trigger flex flex-1 cursor-pointer items-start gap-4 rounded-md py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      <span className="flex-1">
                        <span className="block text-pretty text-[0.9375rem] leading-snug font-medium">{item.question}</span>
                      </span>
                      <span className="flex size-6 shrink-0 items-center justify-center self-center rounded-full border bg-background text-muted-foreground transition-[translate,scale,rotate,background-color,color] duration-200 ease-out group-hover/trigger:text-foreground group-data-[panel-open]/trigger:rotate-45 group-data-[panel-open]/trigger:bg-primary group-data-[panel-open]/trigger:text-primary-foreground group-data-[panel-open]/trigger:border-primary">
                        <PlusIcon className="size-3.5" />
                      </span>
                    </AccordionPrimitive.Trigger>
                    <CopyLink id={item.id} question={item.question} variant="gutter" />
                  </AccordionPrimitive.Header>
                  <AccordionPrimitive.Panel className="h-(--accordion-panel-height) overflow-hidden transition-[height,opacity] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] data-ending-style:h-0 data-starting-style:h-0 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none">
                    <div className="pe-10 pb-5">
                      <p className="max-w-prose text-pretty text-muted-foreground text-sm leading-relaxed whitespace-pre-line">{item.answer}</p>
                      <div className="mt-3">
                        <CopyLink id={item.id} question={item.question} variant="inline" />
                      </div>
                    </div>
                  </AccordionPrimitive.Panel>
                </AccordionPrimitive.Item>
              ))}
            </AccordionPrimitive.Root>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
