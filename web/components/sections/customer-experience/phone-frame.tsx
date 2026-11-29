import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PhoneFrame({
  children,
  className,
  label,
  dark = false,
}: {
  children: ReactNode;
  className?: string;
  label: string;
  dark?: boolean;
}) {
  return (
    <figure
      aria-label={label}
      className={cn(
        "relative w-[260px] shrink-0 rounded-[2.75rem] bg-ink p-[9px] shadow-[0_30px_60px_-20px_rgba(18,18,18,0.45),0_0_0_1px_rgba(255,255,255,0.08)_inset]",
        className,
      )}
    >
      <span aria-hidden className="absolute top-24 -left-[3px] h-10 w-[3px] rounded-l bg-ink" />
      <span aria-hidden className="absolute top-36 -left-[3px] h-10 w-[3px] rounded-l bg-ink" />
      <span aria-hidden className="absolute top-28 -right-[3px] h-16 w-[3px] rounded-r bg-ink" />
      <div
        className={cn(
          "relative flex aspect-[9/19.5] flex-col overflow-hidden rounded-[2.2rem]",
          dark ? "bg-ink text-white" : "bg-white text-ink",
        )}
      >
        <div aria-hidden className="absolute top-2.5 left-1/2 z-20 h-[22px] w-[76px] -translate-x-1/2 rounded-full bg-ink" />
        <StatusBar dark={dark} />
        <div className="flex min-h-0 flex-1 flex-col">{children}</div>
        <div
          aria-hidden
          className={cn(
            "mx-auto mb-2 h-1 w-24 shrink-0 rounded-full",
            dark ? "bg-white/70" : "bg-ink/80",
          )}
        />
      </div>
    </figure>
  );
}

function StatusBar({ dark }: { dark: boolean }) {
  return (
    <div
      aria-hidden
      className={cn(
        "absolute inset-x-0 top-0 z-10 flex h-11 items-center justify-between px-6 text-[12px] font-bold",
        dark ? "text-white" : "text-ink",
      )}
    >
      <span className="tabular-nums">9:41</span>
      <span className="flex items-center gap-1.5">
        <svg className="size-3.5" fill="currentColor" viewBox="0 0 16 12">
          <rect height="4" rx="1" width="3" x="0" y="8" />
          <rect height="6" rx="1" width="3" x="4.3" y="6" />
          <rect height="9" rx="1" width="3" x="8.6" y="3" />
          <rect height="12" rx="1" width="3" x="13" y="0" />
        </svg>
        <span className="relative flex h-[11px] w-[22px] items-center rounded-[3px] border border-current/40 p-[1.5px]">
          <span className="h-full w-[75%] rounded-[1.5px] bg-current" />
          <span className="absolute -right-[3px] h-1 w-[1.5px] rounded-r bg-current/40" />
        </span>
      </span>
    </div>
  );
}
