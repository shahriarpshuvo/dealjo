import { GiftIcon } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { customerPass, shop } from "@/lib/sample-data";
import { cn } from "@/lib/utils";

function ShopMark({ className }: { className?: string }) {
  return (
    <span
      className={cn("flex size-8 items-center justify-center rounded-full text-xs font-bold text-white", className)}
      style={{ backgroundColor: "#121212" }}
    >
      {shop.initials}
    </span>
  );
}

function ScreenHeader() {
  return (
    <div className="flex items-center gap-2.5 px-5 pt-12 pb-3">
      <ShopMark />
      <div className="min-w-0 leading-tight">
        <p className="text-[13px] font-bold">{shop.name}</p>
        <p className="text-xs text-grey-500">{shop.area}</p>
      </div>
    </div>
  );
}

export function WelcomeScreen() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="relative h-[46%] shrink-0">
        <Image alt="" className="object-cover" fill sizes="260px" src="/images/pocket/cafe.jpg" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-transparent to-ink/80" />
        <div className="absolute inset-x-0 bottom-0 flex items-center gap-2.5 p-4 text-white">
          <ShopMark className="ring-2 ring-white" />
          <div className="leading-tight">
            <p className="text-[13px] font-bold">{shop.name}</p>
            <p className="text-xs text-white/80">{shop.area}</p>
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col px-5 pt-5 pb-3">
        <p className="text-[20px] font-bold leading-tight">Welcome back, Sam</p>
        <p className="mt-1.5 text-[12px] leading-snug text-grey-500">
          Thanks for scanning at the counter. Your visit is counted.
        </p>
        <div className="mt-auto space-y-2">
          <div className="flex h-10 items-center gap-2 rounded-xl border border-ink/15 px-3 text-[13px]">
            <span className="text-grey-500">+1</span>
            <span className="tabular-nums">403 555 0142</span>
          </div>
          <Button className="w-full rounded-xl" size="lg" tabIndex={-1}>
            Join with my number
          </Button>
          <p className="text-center text-xs text-grey-500">No app to download</p>
        </div>
      </div>
    </div>
  );
}

export function ProgressScreen() {
  const left = customerPass.visitsNeeded - customerPass.visits;
  return (
    <div className="flex flex-1 flex-col bg-grey-50">
      <ScreenHeader />
      <div className="flex flex-1 flex-col gap-3 px-4 pb-3">
        <div className="rounded-2xl p-4 text-white" style={{ backgroundColor: "#121212" }}>
          <div className="flex items-center justify-between text-xs">
            <span>Stamp card</span>
            <span className="tabular-nums">
              {customerPass.visits} of {customerPass.visitsNeeded}
            </span>
          </div>
          <div className="mt-3 grid grid-cols-5 gap-2">
            {Array.from({ length: customerPass.visitsNeeded }, (_, i) => (
              <span
                className={cn(
                  "flex aspect-square items-center justify-center rounded-full border-2",
                  i < customerPass.visits ? "border-white bg-white" : "border-white/50 border-dashed",
                )}
                key={i}
              >
                {i < customerPass.visits && (
                  <svg className="size-3" fill="none" stroke={"#121212"} strokeWidth="3" viewBox="0 0 12 12">
                    <path d="M2.5 6.5 5 9l4.5-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
            ))}
            <span className="flex aspect-square items-center justify-center rounded-full bg-ink text-white">
              <GiftIcon aria-label="Free reward" className="size-3.5" />
            </span>
          </div>
          <p className="mt-3 text-[13px] font-bold leading-snug">
            {left} more visits to your {customerPass.reward}
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-2xl bg-white p-3.5">
          <span className="flex size-9 items-center justify-center rounded-full bg-green text-ink">
            <svg className="size-4" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8 1.5l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.3l-3.8 2 .7-4.3-3.1-3 4.3-.6z" />
            </svg>
          </span>
          <div className="leading-tight">
            <p className="text-[13px] font-bold">{customerPass.tier}</p>
            <p className="text-xs text-grey-500">{customerPass.streak} weekly visits in a row</p>
          </div>
        </div>
        <div className="rounded-2xl bg-white p-3.5">
          <p className="text-xs text-grey-500">Last visit</p>
          <p className="mt-0.5 text-[13px]">Tuesday, flat white</p>
        </div>
      </div>
    </div>
  );
}

export function OfferScreen() {
  return (
    <div className="flex flex-1 flex-col">
      <ScreenHeader />
      <div className="flex flex-1 flex-col px-4 pb-3">
        <div className="overflow-hidden rounded-2xl border border-ink/10">
          <div className="relative h-24">
            <Image alt="" className="object-cover" fill sizes="240px" src="/images/pocket/drink.jpg" />
            <span className="absolute top-2 left-2 rounded-full bg-white px-2 py-0.5 text-xs font-bold">
              This week
            </span>
          </div>
          <div className="p-3">
            <p className="text-[14px] font-bold leading-snug">{customerPass.offer}</p>
            <p className="mt-1 text-xs text-grey-500">Show this at the counter</p>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-3 rounded-2xl bg-grey-50 p-3">
          <QrCode />
          <div className="leading-tight">
            <p className="text-xs text-grey-500">Redeem code</p>
            <p className="mt-0.5 font-mono text-[15px] font-bold tracking-wider">OAT-7K2</p>
          </div>
        </div>
        <Button className="mt-auto w-full rounded-xl bg-ink text-white hover:bg-ink" size="lg" tabIndex={-1}>
          <svg className="size-4" fill="currentColor" viewBox="0 0 16 16">
            <rect height="11" rx="2" width="14" x="1" y="3" />
            <rect fill="#121212" height="2" width="14" x="1" y="6" />
          </svg>
          Add to Apple Wallet
        </Button>
      </div>
    </div>
  );
}

function QrCode() {
  const finder = (x: number, y: number) => x < 3 && y < 3 && !(x === 1 && y === 1);
  const filled = (x: number, y: number) => {
    if (finder(x, y) || finder(10 - x, y) || finder(x, 10 - y)) return true;
    if ((x < 4 && y < 4) || (x > 6 && y < 4) || (x < 4 && y > 6)) return false;
    return (x * 7 + y * 13 + x * y) % 3 === 0;
  };
  return (
    <svg className="size-14 shrink-0 rounded-md bg-white p-1" viewBox="0 0 11 11">
      {Array.from({ length: 121 }, (_, i) => {
        const x = i % 11;
        const y = Math.floor(i / 11);
        return filled(x, y) ? <rect fill="#121212" height="1" key={i} width="1" x={x} y={y} /> : null;
      })}
    </svg>
  );
}

export function WinBackScreen() {
  return (
    <div className="flex flex-1 flex-col bg-white">
      <div className="flex flex-col items-center gap-1 border-b border-ink/10 px-5 pt-12 pb-3">
        <ShopMark />
        <p className="text-xs text-grey-500">{shop.name}</p>
      </div>
      <div className="flex flex-1 flex-col gap-2 px-3 pt-4 text-[12px] leading-snug">
        <p className="text-center text-xs text-grey-500">Text Message, Today 10:12</p>
        <p className="max-w-[85%] rounded-2xl rounded-bl-md bg-grey-50 px-3 py-2">
          We miss you, Sam. It has been three weeks since your last flat white.
        </p>
        <p className="max-w-[85%] rounded-2xl rounded-bl-md bg-grey-50 px-3 py-2">
          Your next coffee is on us, any day this week. Maya at {shop.name}
        </p>
        <p className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-ink px-3 py-2 text-white">
          Ha, see you tomorrow morning!
        </p>
      </div>
      <div className="mx-3 mb-3 flex h-8 items-center rounded-full border border-ink/15 px-3 text-xs text-grey-500">
        Text Message
      </div>
    </div>
  );
}
