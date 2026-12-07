"use client";

import { MotionConfig } from "motion/react";
import Link from "next/link";
import type React from "react";
import { UpdatesForm } from "@/components/footer/updates-form";
import { FooterWordmark } from "@/components/footer/wordmark";
import { cn } from "@/lib/utils";

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface MegaFooterProps {
  brand: { name: string; mark?: React.ReactNode; tagline: string; note: string; href?: string };
  columns: FooterColumn[];
  legal: FooterLink[];
  copyright: string;
  origin: string;
  className?: string;
}

const linkClass =
  "inline-flex min-h-10 items-center whitespace-nowrap rounded-sm text-muted-foreground outline-none transition-colors duration-150 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 lg:min-h-8";

export function MegaFooter({ brand, columns, legal, copyright, origin, className }: MegaFooterProps) {
  return (
    <MotionConfig reducedMotion="user">
      <footer className="w-full overflow-hidden border-t border-border bg-background">
        <div className={cn("mx-auto w-full max-w-6xl px-6 pt-16 lg:px-8 lg:pt-24", className)}>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <div>
              <Link
                aria-label={`${brand.name} home`}
                className="inline-flex min-h-10 items-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
                href={brand.href ?? "/"}
              >
                {brand.mark}
              </Link>
              <p className="mt-5 max-w-md text-balance font-bold text-2xl leading-tight tracking-tight sm:text-3xl">
                {brand.tagline}
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 lg:w-auto lg:min-w-96 lg:items-end">
              <UpdatesForm />
              <p className="whitespace-nowrap text-muted-foreground text-sm">{brand.note}</p>
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-border pt-12 lg:mt-16 lg:grid-cols-5 lg:gap-x-8 lg:pt-16"
          >
            {columns.map((column) => (
              <div className="min-w-0" key={column.title}>
                <h3 className="whitespace-nowrap font-bold text-sm">{column.title}</h3>
                <ul className="mt-3 flex flex-col">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link className={cn(linkClass, "text-sm")} href={link.href}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="mt-12 lg:mt-20">
            <FooterWordmark />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-6 border-t border-border py-4 text-xs">
            <div className="flex items-center gap-x-5">
              <p className="whitespace-nowrap text-muted-foreground">{copyright}</p>
              {legal.map((link) => (
                <Link className={linkClass} href={link.href} key={link.label}>
                  {link.label}
                </Link>
              ))}
            </div>
            <p className="flex min-h-10 items-center whitespace-nowrap text-muted-foreground">{origin}</p>
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
}
