"use client";

import { ChevronLeftIcon, ChevronRightIcon, Maximize2Icon, Minimize2Icon } from "lucide-react";
import Link from "next/link";
import { type CSSProperties, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SlideContext } from "./primitives";
import { slides } from "./slides";

const TOTAL = slides.length;
const GAP = 24;

function slideFromHash() {
  const n = Number.parseInt(window.location.hash.replace("#", ""), 10);
  return Number.isFinite(n) && n >= 1 && n <= TOTAL ? n - 1 : 0;
}

export function GrantDeck() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [fit, setFit] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(false);

  const go = useCallback(
    (index: number) => {
      const next = Math.min(TOTAL - 1, Math.max(0, index));
      if (next === current) return;
      window.history.replaceState(null, "", `#${next + 1}`);
      setCurrent(next);
    },
    [current],
  );

  useEffect(() => {
    setCurrent(slideFromHash());
    const onHash = () => setCurrent(slideFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const toggleFullscreen = useCallback(() => {
    const el = root.current;
    if (!el || !document.fullscreenEnabled || typeof el.requestFullscreen !== "function") return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      el.requestFullscreen().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const el = root.current;
    setCanFullscreen(Boolean(el && document.fullscreenEnabled && typeof el.requestFullscreen === "function"));
    const onChange = () => setFullscreen(document.fullscreenElement === root.current);
    onChange();
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const measure = () => {
      const { width, height } = el.getBoundingClientRect();
      const next = fullscreen
        ? Math.min(width / 1920, height / 1080)
        : Math.min((width - GAP * 2) / 1920, (height - GAP) / 1080);
      setFit(Math.max(0, next));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [fullscreen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target instanceof HTMLElement ? e.target : null;
      if (target?.closest('input, textarea, select, [role="slider"], [contenteditable="true"]')) return;
      if (target?.closest('button, a, [role="tab"], [role="switch"], [role="radio"]') && [" ", "Enter"].includes(e.key)) return;
      if (["ArrowRight", "ArrowDown", "PageDown", " "].includes(e.key)) {
        e.preventDefault();
        go(current + 1);
      } else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key)) {
        e.preventDefault();
        go(current - 1);
      } else if (e.key === "Home") {
        go(0);
      } else if (e.key === "End") {
        go(TOTAL - 1);
      } else if (e.key.toLowerCase() === "f" && !e.repeat) {
        e.preventDefault();
        toggleFullscreen();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, go, toggleFullscreen]);

  return (
    <div
      className={cn("dg-root fixed inset-0 flex flex-col", fullscreen ? "bg-black" : "bg-muted")}
      data-fullscreen={fullscreen}
      ref={root}
      style={{ "--fit": fit } as CSSProperties}
    >
      <div className="dg-stage relative min-h-0 flex-1" ref={stage}>
        {slides.map((SlideView, i) => {
          const active = i === current;
          return (
            <section
              aria-hidden={!active}
              aria-label={`Slide ${i + 1} of ${TOTAL}`}
              className={cn(
                "dg-page absolute left-1/2 h-[calc(1080px*var(--fit))] w-[calc(1920px*var(--fit))] -translate-x-1/2 overflow-hidden data-[active=false]:invisible",
                fullscreen ? "top-1/2 -translate-y-1/2" : "top-6 rounded-xl shadow-lg/5",
              )}
              data-active={active}
              inert={!active}
              key={`slide-${i + 1}`}
            >
              <div className="dg-scale origin-top-left scale-(--fit)">
                <SlideContext value={{ active, index: i, total: TOTAL }}>
                  <SlideView />
                </SlideContext>
              </div>
            </section>
          );
        })}
      </div>
      <div
        className={cn(
          "dg-controls h-16 shrink-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 px-6",
          fullscreen ? "hidden" : "grid",
        )}
      >
        <div className="flex min-w-0 items-center justify-start">
          <Link
            aria-label="DealJo website"
            className="inline-flex h-9 items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-4 focus-visible:ring-offset-muted"
            href="/"
          >
            <Logo scale={0.4} />
          </Link>
        </div>
        <nav aria-label="Slides" className="flex items-center justify-center gap-3">
          <Button
            aria-label="Previous slide"
            disabled={current === 0}
            onClick={() => go(current - 1)}
            size="icon"
            variant="outline"
          >
            <ChevronLeftIcon />
          </Button>
          <span aria-live="polite" className="min-w-16 text-center text-muted-foreground text-sm tabular-nums">
            {current + 1} of {TOTAL}
          </span>
          <Button
            aria-label="Next slide"
            disabled={current === TOTAL - 1}
            onClick={() => go(current + 1)}
            size="icon"
            variant="outline"
          >
            <ChevronRightIcon />
          </Button>
        </nav>
        <div className="flex min-w-0 items-center justify-end">
          {canFullscreen ? (
            <Button aria-label="Enter full screen" onClick={toggleFullscreen} variant="outline">
              <Maximize2Icon />
              Full screen
            </Button>
          ) : null}
        </div>
      </div>
      {fullscreen ? (
        <div className="dg-exit absolute right-6 bottom-3.5 flex items-center">
          <Button
            aria-label="Exit full screen"
            className="peer border-white/20 bg-black/70 text-white opacity-30 transition-[opacity,background-color] hover:bg-black/85 hover:text-white hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-white/80 focus-visible:ring-offset-black"
            onClick={toggleFullscreen}
            size="icon"
            variant="ghost"
          >
            <Minimize2Icon />
          </Button>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-full mr-2 whitespace-nowrap rounded-full bg-black/85 px-3 py-1.5 text-white text-xs opacity-0 transition-opacity peer-hover:opacity-100 peer-focus-visible:opacity-100"
          >
            Exit full screen
          </span>
        </div>
      ) : null}
    </div>
  );
}
