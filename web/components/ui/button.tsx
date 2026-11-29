"use client";

import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent font-bold uppercase tracking-[0.06em] outline-none transition-[background-color,color,opacity] duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-60 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    defaultVariants: {
      size: "default",
      variant: "default",
    },
    variants: {
      size: {
        default: "h-11 px-6 text-[14px]",
        lg: "h-[58px] px-8 text-[15px]",
        sm: "h-9 px-4 text-[13px]",
        xs: "h-7 px-3 text-[12px]",
        icon: "size-10",
        "icon-sm": "size-9",
      },
      variant: {
        default: "bg-primary text-primary-foreground hover:opacity-85",
        green: "bg-green text-ink hover:brightness-95",
        outline:
          "border-2 border-foreground bg-transparent px-7 text-foreground hover:bg-accent",
        ghost: "text-foreground hover:bg-accent",
        secondary: "bg-secondary text-secondary-foreground hover:opacity-85",
        destructive: "bg-destructive text-destructive-foreground hover:opacity-85",
      },
    },
  },
);

export interface ButtonProps extends useRender.ComponentProps<"button"> {
  variant?: VariantProps<typeof buttonVariants>["variant"];
  size?: VariantProps<typeof buttonVariants>["size"];
}

export function Button({
  className,
  variant,
  size,
  render,
  ...props
}: ButtonProps): React.ReactElement {
  return useRender({
    defaultTagName: "button",
    props: {
      type: render ? undefined : "button",
      ...props,
      className: cn(buttonVariants({ className, size, variant })),
      "data-slot": "button",
    },
    render,
  });
}
