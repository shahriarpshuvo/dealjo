"use client";

import { PenLineIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLive } from "@/components/sections/ai-engine/shared";
import { Badge } from "@/components/ui/badge";

const TEXT = "Hi Sam, your oat flat white misses you. Come by this week for 10% off.\nMaya, Juniper Coffee";
const TYPE_MS = 45;
const HOLD_MS = 3200;
const FIRST_HOLD_MS = 900;

export function VoiceVisual() {
  const { ref, calm, live } = useLive<HTMLDivElement>();
  const [count, setCount] = useState(TEXT.length);
  const fresh = useRef(true);

  useEffect(() => {
    if (!live) return;
    const done = count >= TEXT.length;
    const wait = done ? (fresh.current ? FIRST_HOLD_MS : HOLD_MS) : TYPE_MS;
    const id = setTimeout(() => {
      fresh.current = false;
      setCount(done ? 0 : count + 1);
    }, wait);
    return () => clearTimeout(id);
  }, [live, count]);

  const shown = calm ? TEXT.length : count;
  const typing = live && shown < TEXT.length;

  return (
    <div className="flex flex-1 flex-col gap-4" ref={ref}>
      <div className="flex min-h-64 flex-1 flex-col rounded-2xl border border-white/10 bg-black/30">
        <div className="flex items-center gap-2.5 border-white/10 border-b px-3.5 py-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10 font-bold text-xs">
            JC
          </span>
          <div className="min-w-0">
            <p className="truncate font-bold text-sm">Juniper Coffee</p>
            <p className="truncate text-white/60 text-xs">Text message</p>
          </div>
        </div>
        <div className="flex flex-1 flex-col justify-between gap-4 p-3.5">
          <p className="text-center text-white/50 text-xs">Thursday morning</p>
          <div className="flex flex-col gap-2">
            <p className="relative max-w-[94%] self-start whitespace-pre-line rounded-2xl rounded-bl-md bg-green px-3.5 py-2.5 text-ink text-sm leading-relaxed">
              <span className="sr-only">{TEXT}</span>
              <span aria-hidden className="invisible">
                {TEXT}
              </span>
              <span aria-hidden className="absolute inset-0 px-3.5 py-2.5">
                {TEXT.slice(0, shown)}
                {typing ? <span className="ms-0.5 inline-block h-4 w-px animate-caret-blink bg-ink align-middle" /> : null}
              </span>
            </p>
            <p className="text-white/50 text-xs">Sent in your shop's name</p>
          </div>
        </div>
      </div>
      <Badge
        className="h-7 gap-1.5 self-start rounded-full border-white/15 bg-transparent px-2.5 text-white/80 text-xs sm:h-7 sm:text-xs"
        variant="outline"
      >
        <PenLineIcon aria-hidden />
        Tone: warm, short
      </Badge>
    </div>
  );
}
