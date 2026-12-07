"use client";

import type { ReactNode } from "react";
import { Frame, st } from "../primitives";
import { MotionStyles } from "./motion";

export function ChapterSlide({
  number,
  title,
  line,
  contents,
  art,
}: {
  number: string;
  title: string;
  line: string;
  contents: readonly string[];
  art: ReactNode;
}) {
  return (
    <Frame tone="green">
      <MotionStyles />
      <div className="relative min-h-0 flex-1">
        <div className="absolute top-0 right-0 size-[360px]">{art}</div>
        <div className="absolute bottom-0 left-0">
          <p
            className="dg-in h-[150px] whitespace-nowrap font-extrabold font-heading text-[180px] text-transparent leading-[150px] tracking-[-0.04em] tabular-nums [-webkit-text-stroke:3px_var(--ink)]"
            style={st(0)}
          >
            {number}
          </p>
          <h2
            className="dg-in mt-3 h-[76px] whitespace-nowrap font-extrabold font-heading text-[76px] leading-[76px] tracking-[-0.03em]"
            style={st(2)}
          >
            {title}
          </h2>
          <p className="dg-in mt-3 h-[30px] whitespace-nowrap text-[22px] leading-[30px]" style={st(4)}>
            {line}
          </p>
          <ul className="mt-6 flex h-8 flex-nowrap items-center gap-2">
            {contents.map((item, i) => (
              <li
                className="dg-in flex h-8 shrink-0 items-center whitespace-nowrap rounded-full bg-ink/10 px-3.5 font-bold text-[14px] leading-none"
                key={item}
                style={st(6 + i)}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Frame>
  );
}
