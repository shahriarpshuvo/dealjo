"use client";

import { motion, MotionConfig } from "motion/react";
import type React from "react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface FooterLink {
  label: string;
  href: string;
  badge?: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface MegaFooterProps {
  brand: { name: string; mark?: React.ReactNode; tagline?: string; href?: string };
  columns: FooterColumn[];
  legal?: FooterLink[];
  copyright?: string;
  className?: string;
}

const linkClass =
  "relative rounded-sm text-muted-foreground after:absolute after:-inset-x-1 after:-inset-y-1.5 after:content-['']  text-sm outline-none transition-colors duration-150 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring";

export function MegaFooter({ brand, columns, legal = [], copyright, className }: MegaFooterProps) {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <MotionConfig reducedMotion="user">
      <footer className={cn("relative mx-auto w-full max-w-[1100px] overflow-hidden", className)}>
        <div className="grid gap-12 border-t pt-12 sm:pt-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,2fr)] lg:gap-16">
          <div>
            <a
              className="inline-flex items-center gap-2 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
              href={brand.href ?? "/"}
            >
              {brand.mark}
            </a>
            {brand.tagline && (
              <p className="mt-3 max-w-xs text-pretty text-muted-foreground text-sm leading-relaxed">{brand.tagline}</p>
            )}
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-[repeat(var(--cols),minmax(0,1fr))]"
            style={{ "--cols": columns.length } as React.CSSProperties}
          >
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="font-medium text-sm">{column.title}</h3>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li className="flex items-center gap-2" key={link.label}>
                      <a className={linkClass} href={link.href}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div aria-hidden className="pointer-events-none mt-10 select-none overflow-hidden sm:mt-14">
          <motion.p
            className="bg-linear-to-b from-foreground/14 via-foreground/6 to-foreground/0 bg-clip-text text-center font-heading font-semibold text-[clamp(4rem,19vw,13.5rem)] text-transparent leading-[0.8] tracking-[-0.06em]"
            initial={{ opacity: 0, y: "16%" }}
            transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            viewport={{ once: true, amount: 0.4 }}
            whileInView={{ opacity: 1, y: "0%" }}
          >
            {brand.name.toLowerCase()}
          </motion.p>
        </div>

        <div className="relative flex flex-col gap-5 border-t py-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
            <p className="min-h-4 text-muted-foreground text-xs">{copyright ?? (year && `© ${year} ${brand.name}`)}</p>
            {legal.length > 0 && (
              <ul className="flex flex-wrap gap-x-4 gap-y-2">
                {legal.map((link) => (
                  <li key={link.label}>
                    <a className={cn(linkClass, "text-xs")} href={link.href}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
}
