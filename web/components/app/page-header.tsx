import type { ReactNode } from "react";
import { HeaderActions } from "@/components/app/header-slot";

export function PageHeader({ title, children, action }: { title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <h2 className="text-balance font-bold font-heading text-xl tracking-tight">{title}</h2>
      {children ? <p className="text-pretty text-muted-foreground">{children}</p> : null}
      {action ? <HeaderActions>{action}</HeaderActions> : null}
    </div>
  );
}
