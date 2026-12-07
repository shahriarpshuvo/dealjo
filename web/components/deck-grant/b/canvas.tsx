"use client";

import {
  CircleDollarSignIcon,
  CogIcon,
  DatabaseIcon,
  HandshakeIcon,
  type LucideIcon,
  MegaphoneIcon,
  MessageCircleIcon,
  ReceiptIcon,
  SparklesIcon,
  StoreIcon,
} from "lucide-react";
import { type CanvasId, canvas } from "@/lib/deck-grant-data-b";
import { cn } from "@/lib/utils";
import { st } from "../primitives";

const icons: Record<CanvasId, LucideIcon> = {
  partners: HandshakeIcon,
  activities: CogIcon,
  resources: DatabaseIcon,
  value: SparklesIcon,
  relationship: MessageCircleIcon,
  channels: MegaphoneIcon,
  customers: StoreIcon,
  costs: ReceiptIcon,
  revenue: CircleDollarSignIcon,
};

const places: Record<CanvasId, string> = {
  partners: "col-span-2 col-start-1 row-span-2 row-start-1",
  activities: "col-span-2 col-start-3 row-start-1",
  resources: "col-span-2 col-start-3 row-start-2",
  value: "col-span-2 col-start-5 row-span-2 row-start-1",
  relationship: "col-span-2 col-start-7 row-start-1",
  channels: "col-span-2 col-start-7 row-start-2",
  customers: "col-span-2 col-start-9 row-span-2 row-start-1",
  costs: "col-span-5 col-start-1 row-start-3",
  revenue: "col-span-5 col-start-6 row-start-3",
};

const photos: Record<CanvasId, string> = {
  partners: "/images/pos/square.jpg",
  activities: "/images/deck-grant/story-owner.jpg",
  resources: "/photos/cafe3.jpg",
  value: "/images/deck-grant/story-regular.jpg",
  relationship: "/images/brief/owner-phone.jpg",
  channels: "/images/canada/stephen-avenue-calgary.jpg",
  customers: "/images/deck-grant/market-owners.jpg",
  costs: "/photos/bake1.jpg",
  revenue: "/photos/cafe4.jpg",
};

export function CanvasGrid() {
  return (
    <div className="grid min-h-0 flex-1 grid-cols-10 grid-rows-[1fr_1fr_164px] gap-3">
      {canvas.boxes.map((box, i) => {
        const Icon = icons[box.id];
        const key = box.id === "value";
        return (
          <div
            className={cn(
              "dg-in relative isolate flex min-h-0 flex-col justify-between overflow-hidden rounded-2xl bg-[#121212] p-4 text-left text-white",
              places[box.id],
              key && "ring-2 ring-green ring-offset-2 ring-offset-background",
            )}
            key={box.id}
            style={st(2 + i)}
          >
            <img
              alt=""
              className="absolute inset-0 -z-10 size-full object-cover"
              decoding="sync"
              loading="eager"
              src={photos[box.id]}
            />
            <span
              aria-hidden
              className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(18,18,18,0.45)_0%,rgba(18,18,18,0.55)_40%,rgba(18,18,18,0.92)_100%)]"
            />
            <span
              className={cn(
                "flex size-8 items-center justify-center rounded-lg",
                key ? "bg-green text-ink" : "bg-white/15 text-white backdrop-blur-sm",
              )}
            >
              <Icon aria-hidden className="size-4" />
            </span>
            <span className="block">
              <span className="block whitespace-nowrap font-bold text-[15px] leading-5">{box.title}</span>
              <span className="mt-1 block text-[13px] text-white/75 leading-[18px]">
                {box.lines.map((line) => (
                  <span className="block whitespace-nowrap" key={line}>
                    {line}
                  </span>
                ))}
              </span>
            </span>
          </div>
        );
      })}
    </div>
  );
}
