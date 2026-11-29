import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export function Logo({
  scale = 1,
  tone = "light",
  className,
}: {
  scale?: number;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      role="img"
      aria-label="DealJo"
      className={cn(
        "inline-flex shrink-0 items-center gap-[calc(5px*var(--logo-scale))] leading-none",
        tone === "dark" ? "text-white" : "text-ink",
        className,
      )}
      style={{ "--logo-scale": scale } as CSSProperties}
    >
      <span
        className="font-extrabold"
        style={{
          fontSize: "calc(48px*var(--logo-scale))",
          letterSpacing: "-0.03em",
          lineHeight: 1,
        }}
      >
        Deal
      </span>
      <span
        className="flex shrink-0 items-center justify-center rounded-full bg-green"
        style={{
          width: "calc(70px*var(--logo-scale))",
          height: "calc(70px*var(--logo-scale))",
        }}
      >
        <span
          className="font-cookie"
          style={{
            fontSize: "calc(58px*var(--logo-scale))",
            lineHeight: 0.7,
            color: "#121212",
            WebkitTextStroke: "calc(1.8px*var(--logo-scale)) #121212",
            transform: "rotate(-6deg)",
          }}
        >
          Jo
        </span>
      </span>
    </span>
  );
}
