"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

export function HeroWordSlider({ words, interval = 2400 }: { words: string[]; interval?: number }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [words.length, interval]);

  const word = words[index] ?? "";

  return (
    <span className="inline-grid align-bottom">
      {words.map((w) => (
        <span aria-hidden className="invisible px-[0.12em] pb-[0.06em] [grid-area:1/1]" key={w}>
          {w}
        </span>
      ))}
      <span className="sr-only">{words[0]}</span>
      <motion.span
        aria-hidden
        className="relative inline-flex justify-self-start overflow-hidden rounded-[0.08em] bg-green px-[0.12em] pb-[0.06em] text-[#121212] [grid-area:1/1]"
        layout
        transition={{ type: "spring", stiffness: 320, damping: 34 }}
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            animate={{ y: 0, opacity: 1 }}
            className="inline-block whitespace-nowrap"
            exit={reduce ? { opacity: 0 } : { y: "-100%", opacity: 0 }}
            initial={reduce ? { opacity: 0 } : { y: "100%", opacity: 0 }}
            key={word}
            layout="position"
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
          </motion.span>
        </AnimatePresence>
      </motion.span>
    </span>
  );
}
