"use client";

import { CheckIcon, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

export function DoneButton({
  label,
  done,
  icon: Icon,
  variant = "outline",
  onClick,
}: {
  label: string;
  done: string;
  icon: LucideIcon;
  variant?: "outline" | "default";
  onClick?: () => void;
}) {
  const [state, setState] = useState<"idle" | "done">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <Button
      onClick={() => {
        onClick?.();
        setState("done");
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setState("idle"), 2500);
      }}
      size="sm"
      variant={variant}
    >
      {state === "done" ? <CheckIcon /> : <Icon />}
      {state === "done" ? done : label}
    </Button>
  );
}
