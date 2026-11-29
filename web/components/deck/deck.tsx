"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { type CSSProperties, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { slides } from "./slides";

const TOTAL = slides.length;

function slideFromHash() {
  const n = Number.parseInt(window.location.hash.replace("#", ""), 10);
  return Number.isFinite(n) && n >= 1 && n <= TOTAL ? n - 1 : 0;
}

export function Deck() {
  const stage = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [visit, setVisit] = useState(0);
  const [fit, setFit] = useState(0);

  const go = useCallback(
    (index: number) => {
      const next = Math.min(TOTAL - 1, Math.max(0, index));
      if (next === current) return;
      window.history.replaceState(null, "", `#${next + 1}`);
      setVisit((v) => v + 1);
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

  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const measure = () => {
      const { width, height } = el.getBoundingClientRect();
      setFit(Math.min((width - 48) / 1920, (height - 32) / 1080));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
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
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, go]);

  return (
    <div
      className="deck-root fixed inset-0 flex flex-col bg-muted"
      style={{ "--fit": fit } as CSSProperties}
    >
      <div className="deck-stage relative min-h-0 flex-1" ref={stage}>
        {slides.map((SlideView, i) => {
          const active = i === current;
          return (
            <section
              aria-hidden={!active}
              aria-label={`Slide ${i + 1} of ${TOTAL}`}
              className="deck-page absolute top-1/2 left-1/2 h-[calc(1080px*var(--fit))] w-[calc(1920px*var(--fit))] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl shadow-lg/5 data-[active=false]:invisible"
              data-active={active}
              inert={!active}
              key={active ? `slide-${i}-${visit}` : `slide-${i}`}
            >
              <div className="deck-scale origin-top-left scale-(--fit)">
                <SlideView />
              </div>
            </section>
          );
        })}
      </div>
      <nav aria-label="Slides" className="deck-controls flex h-14 shrink-0 items-center justify-center gap-3 pb-3">
        <Button
          aria-label="Previous slide"
          disabled={current === 0}
          onClick={() => go(current - 1)}
          size="icon-sm"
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
          size="icon-sm"
          variant="outline"
        >
          <ChevronRightIcon />
        </Button>
      </nav>
    </div>
  );
}
