import type { ReactNode } from "react";
import { Logo } from "@/components/logo";
import type { SlideTheme } from "@/lib/deck-data";
import { cn } from "@/lib/utils";

export function Slide({
  theme,
  logo = true,
  className,
  children,
}: {
  theme: SlideTheme;
  logo?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "deck-frame relative h-[1080px] w-[1920px] overflow-hidden bg-background text-foreground",
        theme === "dark" && "dark",
      )}
    >
      <div className="deck-content relative flex h-[720px] w-[1280px] flex-col [zoom:1.5]">
        <div className={cn("flex min-h-0 flex-1 flex-col px-20 pt-16 pb-6", className)}>{children}</div>
        {logo && (
          <div className="flex h-16 shrink-0 items-center px-20 pb-4">
            <Logo scale={0.28} tone={theme} />
          </div>
        )}
      </div>
    </div>
  );
}

export function Headline({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <h2 className={cn("text-balance font-bold font-heading text-4xl leading-[1.1] tracking-tight", className)}>
      {children}
    </h2>
  );
}

export function Lead({ className, children }: { className?: string; children: ReactNode }) {
  return <p className={cn("text-pretty text-lg text-muted-foreground leading-relaxed", className)}>{children}</p>;
}
