"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function ParallaxPhoto({
  src,
  alt,
  sizes,
  className,
  imageClassName,
  shift = 4,
  children,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imageClassName?: string;
  shift?: number;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefers = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const still = !mounted || Boolean(prefers);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${shift}%`, `${shift}%`]);

  return (
    <div className={cn("relative isolate overflow-hidden bg-muted", className)} ref={ref}>
      <motion.div className="absolute inset-x-0 inset-y-[-6%]" style={still ? undefined : { y }}>
        <Image alt={alt} className={cn("object-cover", imageClassName)} fill sizes={sizes} src={src} />
      </motion.div>
      {children}
    </div>
  );
}
