"use client";

import type { LucideIcon } from "lucide-react";
import { LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useId } from "react";
import { cn } from "@/lib/utils";

export interface Connector {
  id: string;
  name: string;
  kind: string;
  description: string;
  icon: LucideIcon;
  status: string;
}

export interface ConnectorMarketplaceProps {
  connectors: Connector[];
  className?: string;
}

export function ConnectorMarketplace({ connectors, className }: ConnectorMarketplaceProps) {
  const uid = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  const spring = reduce ? { duration: 0 } : ({ type: "spring", stiffness: 480, damping: 42 } as const);

  return (
    <LayoutGroup id={uid}>
      <div
        className={cn("relative isolate mx-auto flex w-full max-w-[1100px] overflow-hidden rounded-2xl border bg-card", className)}
      >
        <div className="@container min-w-0 flex-1 p-3 sm:p-4">
          <motion.ul className="grid gap-3 @xl:grid-cols-2 @3xl:grid-cols-3" layout={!reduce}>
            {connectors.map((connector) => (
              <motion.li
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col rounded-2xl border bg-card p-4 shadow-xs/5"
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                key={connector.id}
                layout={!reduce}
                transition={spring}
              >
                <div className="flex items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-foreground shadow-xs/5 [&_svg]:size-5 [&_svg]:relative">
                    <connector.icon />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-sm">{connector.name}</h3>
                    <p className="text-muted-foreground text-xs">{connector.kind}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-muted-foreground text-xs">{connector.status}</span>
                </div>
                <p className="mt-3 text-pretty text-muted-foreground text-sm leading-relaxed">{connector.description}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </LayoutGroup>
  );
}
