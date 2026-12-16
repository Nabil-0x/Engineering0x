"use client";

import * as React from "react";
import { useGSAP } from "@gsap/react";

import { reveal, useReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export interface SectionHeaderProps {
  overline: string;
  title: string;
  meta?: string;
  align?: "left" | "center";
  className?: string;
}

/**
 * SectionHeader — DESIGN.md §5.7. Overline + H2 + optional meta line.
 * Armed reveal (lib/gsap.ts): a short rise when it scrolls in, never hidden.
 * Under reduced motion the header stays at its DOM default (zero animation).
 */
export function SectionHeader({
  overline,
  title,
  meta,
  align = "left",
  className,
}: SectionHeaderProps) {
  const ref = React.useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !ref.current) return;
      reveal(ref.current, { y: 16 });
    },
    { dependencies: [reduced], scope: ref }
  );

  return (
    <header
      ref={ref}
      className={cn(
        "flex max-w-2xl flex-col gap-3",
        align === "center" && "mx-auto items-center text-center",
        className
      )}
    >
      <p className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-accent-primary">
        {overline}
      </p>
      <h2 className="text-[clamp(1.6rem,1.2rem+1.4vw,2.3rem)] font-semibold leading-[1.1] tracking-[-0.005em] text-text-primary">
        {title}
      </h2>
      {meta ? <p className="mt-1 text-base leading-[1.6] text-text-secondary">{meta}</p> : null}
    </header>
  );
}
