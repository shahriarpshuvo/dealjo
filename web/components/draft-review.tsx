"use client";

import { CheckIcon, PencilIcon, SendIcon, SparklesIcon, Trash2Icon, Undo2Icon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { type KeyboardEvent, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control";
import { cn } from "@/lib/utils";

export interface DraftRecipient {
  name: string;
}

export interface DraftReviewProps<T extends string = string> {
  recipient: DraftRecipient;
  subject: string;
  bodies: Record<T, string>;
  undoMs?: number;
  onSend?: (draft: { to: string; subject: string; body: string }) => void;
  className?: string;
}

type Phase = "draft" | "sent" | "discarded";

const spring = { type: "spring", stiffness: 420, damping: 34 } as const;
const easeOut = [0.23, 1, 0.32, 1] as const;
const press = "transition-[scale,background-color,box-shadow] duration-150 ease-out active:scale-[0.97]";

function fill(template: string, name: string) {
  return template.replaceAll("{name}", name.split(" ")[0]);
}

function ToneSwitch<T extends string>({ tones, value, onChange }: { tones: T[]; value: T; onChange: (t: T) => void }) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const index = tones.indexOf(value);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (index + (e.key === "ArrowRight" ? 1 : -1) + tones.length) % tones.length;
    onChange(tones[next]);
    refs.current[next]?.focus();
  };

  return (
    <SegmentedControl aria-label="Tone" onKeyDown={onKeyDown} role="radiogroup" size="sm">
      {tones.map((t, i) => {
        const active = t === value;
        return (
          <SegmentedControlItem
            aria-checked={active}
            className="px-2.5 text-muted-foreground text-xs capitalize focus-visible:ring-2 focus-visible:ring-ring sm:text-xs"
            data-checked={active ? "" : undefined}
            key={t}
            onClick={() => onChange(t)}
            ref={(el: HTMLButtonElement | null) => {
              refs.current[i] = el;
            }}
            role="radio"
            tabIndex={active ? 0 : -1}
          >
            {t}
          </SegmentedControlItem>
        );
      })}
    </SegmentedControl>
  );
}

export function DraftReview<T extends string>({
  recipient,
  subject: initialSubject,
  bodies,
  undoMs = 5000,
  onSend,
  className,
}: DraftReviewProps<T>) {
  const reduce = useReducedMotion();
  const tones = Object.keys(bodies) as T[];
  const [tone, setTone] = useState<T>(tones[0]);
  const [subject, setSubject] = useState(initialSubject);
  const [custom, setCustom] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [rewriting, setRewriting] = useState(false);
  const [phase, setPhase] = useState<Phase>("draft");
  const [toast, setToast] = useState<null | { kind: "sent" | "discarded"; key: number }>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | "auto">("auto");

  useLayoutEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const subjectId = useId();

  const body = custom ?? fill(bodies[tone], recipient.name);

  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (reduce) return;
    setRewriting(true);
    const t = setTimeout(() => setRewriting(false), 320);
    return () => clearTimeout(t);
  }, [tone, reduce]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), undoMs);
    return () => clearTimeout(t);
  }, [toast, undoMs]);

  useEffect(() => {
    const el = textRef.current;
    if (!editing || !el) return;
    el.focus();
    el.setSelectionRange(el.value.length, el.value.length);
  }, [editing]);

  const rewrite = (fn: () => void) => {
    setCustom(null);
    setEditing(false);
    fn();
  };

  const finish = (kind: "sent" | "discarded") => {
    setEditing(false);
    setPhase(kind);
    setToast({ kind, key: Date.now() });
    if (kind === "sent") onSend?.({ to: recipient.name, subject, body });
  };

  const undo = () => {
    setPhase("draft");
    setToast(null);
  };

  const reset = () => {
    setPhase("draft");
    setToast(null);
    setCustom(null);
    setSubject(initialSubject);
  };

  return (
    <section
      aria-label="Owner brief"
      className={cn("relative w-full max-w-[460px] overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-xs/5", className)}
    >
      <header className="flex items-center gap-2 border-b px-4 py-2.5 text-xs">
        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <SparklesIcon className="size-3" />
        </span>
        <span className="font-medium">Draft ready for review</span>
        <AnimatePresence>
          {custom !== null && phase === "draft" && (
            <motion.span
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-full bg-accent px-1.5 py-px font-medium text-[10px] text-foreground"
              exit={{ opacity: 0, scale: 0.8 }}
              initial={reduce ? false : { opacity: 0, scale: 0.8 }}
              transition={spring}
            >
              Edited
            </motion.span>
          )}
        </AnimatePresence>
        <span className="ms-auto text-muted-foreground">
          {phase === "draft" ? "Not sent" : phase === "sent" ? "Sent" : "Discarded"}
        </span>
      </header>

      <motion.div
        animate={{ height }}
        className="overflow-hidden"
        initial={false}
        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 32 }}
      >
        <div ref={innerRef}>
          <AnimatePresence initial={false} mode="popLayout">
            {phase === "draft" ? (
              <motion.div
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, filter: "blur(4px)" }}
                initial={reduce ? false : { opacity: 0, scale: 0.98, filter: "blur(4px)" }}
                key="draft"
                transition={spring}
              >
                <div className="space-y-2.5 px-4 pt-3">
                  <div className="flex items-center gap-3 text-sm">
                    <span className="w-12 shrink-0 text-muted-foreground text-xs">To</span>
                    <span className="relative flex h-7 max-w-full items-center gap-1.5 rounded-full border bg-background ps-1 pe-2 text-sm">
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-accent font-medium text-[10px]">
                        {recipient.name
                          .split(" ")
                          .map((p) => p[0])
                          .slice(0, 2)
                          .join("")}
                      </span>
                      <span className="font-medium">{recipient.name}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <label className="w-12 shrink-0 text-muted-foreground text-xs" htmlFor={subjectId}>
                      Subject
                    </label>
                    <input
                      className="-mx-1.5 h-7 min-w-0 flex-1 rounded-md bg-transparent px-1.5 font-medium text-sm outline-none transition-colors hover:bg-accent/40 focus-visible:bg-accent/60"
                      id={subjectId}
                      onChange={(e) => setSubject(e.target.value)}
                      value={subject}
                    />
                  </div>
                  <div className="flex items-center gap-3 border-t pt-2.5">
                    <span className="w-12 shrink-0 text-muted-foreground text-xs">Tone</span>
                    <ToneSwitch onChange={(t) => rewrite(() => setTone(t))} tones={tones} value={tone} />
                  </div>
                </div>

                <div className="group/body relative mx-4 mt-3 min-h-[148px] rounded-xl bg-muted/40 p-3">
                  {editing ? (
                    <textarea
                      aria-label="Brief body"
                      className="field-sizing-content block min-h-[124px] w-full resize-none whitespace-pre-wrap bg-transparent p-0 text-sm leading-relaxed outline-none"
                      onBlur={() => setEditing(false)}
                      onChange={(e) => setCustom(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Escape") setEditing(false);
                      }}
                      ref={textRef}
                      value={body}
                    />
                  ) : (
                    <AnimatePresence initial={false} mode="popLayout">
                      {rewriting ? (
                        <motion.div
                          animate={{ opacity: 1 }}
                          aria-label="Rewriting"
                          className="space-y-2 pt-1"
                          exit={{ opacity: 0 }}
                          initial={{ opacity: 0 }}
                          key="rewriting"
                          role="status"
                        >
                          {[92, 100, 78, 64].map((w, i) => (
                            <motion.span
                              animate={{ opacity: [0.4, 0.9, 0.4] }}
                              className="block h-2.5 rounded-full bg-foreground/10"
                              key={i}
                              style={{ width: `${w}%` }}
                              transition={{ duration: 0.9, repeat: Number.POSITIVE_INFINITY, delay: i * 0.08 }}
                            />
                          ))}
                        </motion.div>
                      ) : (
                        <motion.button
                          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                          aria-label="Edit brief body"
                          className="-m-1 block w-[calc(100%+--spacing(2))] cursor-text whitespace-pre-wrap rounded-lg p-1 text-left text-sm leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          exit={{ opacity: 0, filter: "blur(4px)", transition: { duration: 0.15 } }}
                          initial={reduce ? false : { opacity: 0, filter: "blur(4px)", y: 4 }}
                          key={tone}
                          onClick={() => setEditing(true)}
                          transition={{ duration: 0.25, ease: easeOut }}
                          type="button"
                        >
                          {body}
                        </motion.button>
                      )}
                    </AnimatePresence>
                  )}
                  {!editing && !rewriting && (
                    <span className="pointer-events-none absolute top-2 right-2 flex items-center gap-1 rounded-full bg-card px-1.5 py-0.5 text-[10px] text-muted-foreground opacity-0 shadow-xs/5 transition-opacity duration-150 group-hover/body:opacity-100 group-has-focus-visible/body:opacity-100">
                      <PencilIcon className="size-2.5" /> Click to edit
                    </span>
                  )}
                </div>

                <footer className="flex items-center justify-end gap-2 px-4 pt-3 pb-4">
                  <Button className={press} onClick={() => finish("discarded")} size="sm" variant="ghost">
                    <Trash2Icon />
                    Discard
                  </Button>
                  <Button className={press} onClick={() => finish("sent")} size="sm">
                    <SendIcon />
                    Send
                  </Button>
                </footer>
              </motion.div>
            ) : (
              <motion.div
                animate={{ opacity: 1, scale: 1 }}
                className={cn(
                  "flex flex-col items-center gap-2 px-6 pt-8 text-center transition-[padding] duration-200 ease-out",
                  toast ? "pb-[72px]" : "pb-6",
                )}
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                key="done"
                transition={spring}
              >
                <motion.span
                  animate={{ scale: 1, rotate: 0 }}
                  className={cn(
                    "flex size-11 items-center justify-center rounded-full",
                    phase === "sent" ? "bg-accent text-foreground" : "bg-muted text-muted-foreground",
                  )}
                  initial={reduce ? false : { scale: 0.7, rotate: -20 }}
                  transition={{ type: "spring", stiffness: 420, damping: 22 }}
                >
                  {phase === "sent" ? <SendIcon className="size-5" /> : <Trash2Icon className="size-5" />}
                </motion.span>
                <p className="font-medium text-sm">{phase === "sent" ? `Sent to ${recipient.name}` : "Draft discarded"}</p>
                <p className="max-w-[28ch] text-muted-foreground text-xs">
                  {phase === "sent" ? subject : toast ? "Nothing was sent. You can bring it back for a few seconds." : "Nothing was sent."}
                </p>
                {!toast && (
                  <motion.div animate={{ opacity: 1 }} initial={reduce ? false : { opacity: 0 }}>
                    <Button className={cn("mt-2", press)} onClick={reset} size="sm" variant="outline">
                      Review again
                    </Button>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <AnimatePresence>
        {toast && (
          <motion.div
            animate={{ y: 0, opacity: 1, scale: 1 }}
            className="absolute inset-x-1.5 bottom-1.5 flex items-center gap-3 overflow-hidden rounded-lg bg-primary py-1.5 ps-3 pe-1.5 text-primary-foreground text-sm shadow-md/10"
            exit={reduce ? { opacity: 0 } : { y: 24, opacity: 0, scale: 0.96 }}
            initial={reduce ? false : { y: 24, opacity: 0, scale: 0.96 }}
            key={toast.key}
            role="status"
            transition={{ type: "spring", stiffness: 460, damping: 30 }}
          >
            {toast.kind === "sent" ? (
              <CheckIcon className="size-4 shrink-0 opacity-80" />
            ) : (
              <Trash2Icon className="size-4 shrink-0 opacity-80" />
            )}
            <span className="min-w-0 flex-1">{toast.kind === "sent" ? "Brief sent" : "Draft discarded"}</span>
            <Button
              className="relative shrink-0 gap-1.5 px-2 text-primary-foreground transition-[scale,background-color] duration-150 ease-out hover:bg-primary-foreground/12 hover:text-primary-foreground focus-visible:ring-primary-foreground/50 focus-visible:ring-offset-0 active:scale-[0.97]"
              onClick={undo}
              size="xs"
              variant="ghost"
            >
              <Undo2Icon />
              Undo
            </Button>
            <motion.span
              animate={{ scaleX: 0 }}
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary-foreground/40"
              initial={{ scaleX: 1 }}
              transition={{ duration: undoMs / 1000, ease: "linear" }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
