import type React from "react";

interface StatTileProps {
  label: string;
  children: React.ReactNode;
}

export function StatTile({ label, children }: StatTileProps) {
  return (
    <div className="grid min-w-0 gap-1 rounded-xl border bg-background p-3 sm:p-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="truncate text-lg font-bold tabular-nums sm:text-xl">{children}</p>
    </div>
  );
}
