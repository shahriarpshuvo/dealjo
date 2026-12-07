import { FlagIcon, MapPinIcon, MegaphoneIcon, TargetIcon } from "lucide-react";
import { gtm } from "@/lib/deck-grant-data-b";
import { cn } from "@/lib/utils";
import { st } from "../primitives";

const stages = [
  { channel: "Direct to Calgary shop owners", target: "10 design partner shops" },
  { channel: "Till app stores and business groups", target: "Open to paying shops" },
  { channel: "Referrals and partners across Canada", target: "150 paying shops by month 12" },
];

export function GtmBoard() {
  return (
    <div className="flex min-h-0 flex-1 flex-col justify-center gap-4">
      <div className="dg-in relative flex h-9 shrink-0 items-center justify-between" style={st(2)}>
        <span aria-hidden className="absolute inset-x-0 top-1/2 border-foreground/25 border-t-2 border-dashed" />
        <span className="relative flex h-9 items-center gap-2 whitespace-nowrap rounded-full bg-foreground px-4 font-bold text-[14px] text-background leading-none">
          <MapPinIcon aria-hidden className="size-4" />
          {gtm.from}
        </span>
        <span className="relative flex h-9 items-center gap-2 whitespace-nowrap rounded-full border bg-background px-4 font-bold text-[14px] leading-none">
          <FlagIcon aria-hidden className="size-4" />
          {gtm.to}
        </span>
      </div>
      <div className="grid h-[236px] shrink-0 grid-cols-3 gap-4">
        {gtm.stages.map((item, i) => (
          <div
            className={cn(
              "dg-in relative flex flex-col justify-between rounded-2xl border bg-card p-6",
              i === 0 && "border-foreground",
            )}
            key={item.id}
            style={st(3 + i)}
          >
            <div className="flex items-center justify-between">
              <span
                className={cn(
                  "flex size-10 items-center justify-center rounded-full font-bold text-[16px] leading-none",
                  i === 0 ? "bg-green text-ink" : "bg-foreground text-background",
                )}
              >
                {i + 1}
              </span>
              <span className="flex h-8 items-center whitespace-nowrap rounded-full bg-muted px-3.5 font-bold text-[13px] leading-none">
                {item.months}
              </span>
            </div>
            <p className="whitespace-nowrap font-bold text-[30px] leading-9">{item.name}</p>
            <div className="flex flex-col gap-2 border-t pt-4">
              <p className="flex items-center gap-2.5 whitespace-nowrap text-[14px] text-muted-foreground leading-5">
                <MegaphoneIcon aria-hidden className="size-4 shrink-0" />
                {stages[i]?.channel}
              </p>
              <p className="flex items-center gap-2.5 whitespace-nowrap font-bold text-[14px] leading-5">
                <TargetIcon aria-hidden className="size-4 shrink-0" />
                {stages[i]?.target}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="dg-in flex h-[116px] shrink-0 items-center rounded-2xl border" style={st(7)}>
        <div className="flex min-w-0 flex-1 flex-col gap-3 px-6">
          <p className="whitespace-nowrap font-bold text-[15px] leading-5">How shops find us</p>
          <div className="flex items-center gap-2.5">
            {gtm.channels.map((channel) => (
              <span
                className="flex h-9 items-center whitespace-nowrap rounded-full bg-muted px-4 text-[14px] leading-none"
                key={channel}
              >
                {channel}
              </span>
            ))}
          </div>
        </div>
        <div className="flex h-full shrink-0 items-center gap-4 border-l px-6">
          <p className="whitespace-nowrap font-extrabold font-heading text-[36px] leading-none tracking-[-0.03em]">
            12 months
          </p>
          <p className="whitespace-nowrap text-[14px] text-muted-foreground leading-5">
            of marketing, starting on day one,
            <br />
            before the product ships
          </p>
        </div>
      </div>
    </div>
  );
}
