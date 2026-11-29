import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

export function Placeholder({ title, description, icon: Icon }: { title: string; description: string; icon: LucideIcon }) {
  return (
    <>
      <div className="flex flex-col gap-1">
        <h2 className="text-balance font-bold font-heading text-xl tracking-tight">{title}</h2>
      </div>
      <div className="rounded-2xl border bg-card shadow-xs/5">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Icon />
            </EmptyMedia>
            <EmptyTitle>{title} is on its way</EmptyTitle>
            <EmptyDescription>{description}</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button render={<Link href="/app" />} size="sm" variant="outline">
              Back to home
            </Button>
          </EmptyContent>
        </Empty>
      </div>
    </>
  );
}
