"use client";

import { motion } from "motion/react";
import { RhythmLine, ease, useLive, usePhase } from "@/components/sections/ai-engine/shared";
import { Progress, ProgressIndicator, ProgressTrack } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const PEOPLE = [
  { id: "priya", initials: "PL", name: "Priya Lal", fill: 62, rank: 1, level: "Slipping", marks: [true, true, true, true, false] },
  { id: "dana", initials: "DM", name: "Dana Morin", fill: 36, rank: 2, level: "Worth watching", marks: [true, true, true, true, true] },
  { id: "sam", initials: "SO", name: "Sam Okafor", fill: 90, rank: 0, level: "Most at risk", marks: [true, true, true, false, false] },
];
const RANKED = [...PEOPLE].sort((a, b) => a.rank - b.rank);
const STEPS = [700, 1500, 5800] as const;

export function DriftVisual() {
  const { ref, calm, live } = useLive<HTMLUListElement>();
  const phase = usePhase(STEPS, live, calm);
  const rows = phase === 2 ? RANKED : PEOPLE;

  return (
    <ul className="flex flex-col gap-5" ref={ref}>
      {rows.map((person) => (
        <motion.li
          className="grid grid-cols-[2rem_minmax(0,1fr)_3rem] items-center gap-3"
          key={person.id}
          layout="position"
          transition={{ duration: calm ? 0 : 0.6, ease }}
        >
          <span className="flex size-8 items-center justify-center rounded-full bg-white/10 font-bold text-xs">
            {person.initials}
          </span>
          <div className="flex min-w-0 flex-col gap-2">
            <p className="truncate font-bold text-sm leading-none">{person.name}</p>
            <span className="sr-only">{person.level}</span>
            <Progress aria-hidden value={phase === 0 ? 0 : person.fill}>
              <ProgressTrack className="bg-white/10">
                <ProgressIndicator
                  className={cn(
                    "rounded-full duration-700 motion-reduce:transition-none",
                    phase === 2 && person.rank === 0 ? "bg-green" : "bg-white/45",
                  )}
                />
              </ProgressTrack>
            </Progress>
          </div>
          <RhythmLine marks={person.marks} />
        </motion.li>
      ))}
    </ul>
  );
}
