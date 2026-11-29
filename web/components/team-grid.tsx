"use client";

import { motion, MotionConfig } from "motion/react";
import Image from "next/image";
import { type ReactNode, useId, useState } from "react";
import { cn } from "@/lib/utils";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: { src: string; alt: string };
}

export interface TeamGridProps {
  title?: ReactNode;
  description?: ReactNode;
  members: TeamMember[];
  className?: string;
}

const ease = [0.23, 1, 0.32, 1] as const;

function MemberCard({ member }: { member: TeamMember }) {
  const bioId = useId();
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [pinned, setPinned] = useState(false);
  const open = hover || focus || pinned;

  return (
    <motion.li
      animate={{ opacity: 1, scale: 1 }}
      className="group/card relative scroll-mt-20"
      exit={{ opacity: 0, scale: 0.97 }}
      id={member.id}
      initial={{ opacity: 0, scale: 0.97 }}
      layout="position"
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setFocus(false)}
      onFocus={() => setFocus(true)}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
      transition={{ duration: 0.3, ease }}
    >
      <article className="relative isolate overflow-hidden rounded-2xl border bg-card shadow-xs/5 transition-shadow duration-200 group-hover/card:shadow-md/5">
        <button
          aria-controls={bioId}
          aria-expanded={open}
          aria-label={`More about ${member.name}`}
          className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
          onClick={() => setPinned((p) => !p)}
          type="button"
        >
          <Image
            alt={member.image.alt}
            className="absolute inset-0 size-full object-cover"
            fill
            sizes="(min-width: 768px) 25vw, 50vw"
            src={member.image.src}
          />
        </button>

        <div aria-hidden={open} className="p-4">
          <h3 className="font-medium text-sm">{member.name}</h3>
          <p className="text-muted-foreground text-xs">{member.role}</p>
        </div>

        <motion.div
          animate={open ? { y: "0%", opacity: 1 } : { y: "12%", opacity: 0 }}
          className={cn("absolute inset-0 flex flex-col bg-card p-4", !open && "pointer-events-none")}
          id={bioId}
          inert={!open}
          initial={false}
          transition={{ duration: 0.22, ease }}
        >
          <p className="font-medium text-sm">{member.name}</p>
          <p className="mt-2.5 text-pretty text-xs leading-relaxed">{member.role}</p>
          <p className="mt-2.5 line-clamp-5 text-pretty text-xs leading-relaxed">{member.bio}</p>
        </motion.div>
      </article>
    </motion.li>
  );
}

export function TeamGrid({ title, description, members, className }: TeamGridProps) {
  return (
    <MotionConfig reducedMotion="user">
      <section className={cn("mx-auto w-full max-w-[1100px]", className)}>
        <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            {title && <h2 className="text-balance font-heading font-semibold text-3xl tracking-tight sm:text-4xl">{title}</h2>}
            {description && <p className="mt-3 text-pretty text-muted-foreground text-sm leading-relaxed">{description}</p>}
          </div>
        </header>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {members.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </ul>
      </section>
    </MotionConfig>
  );
}
