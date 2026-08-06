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
 * Scrub reveal (opacity 0.1 -> 1, tied to scroll). Under reduced motion the
 * header stays at its DOM default (fully readable, zero animation).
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
      reveal(ref.current, { from: 0.1, to: 1, y: 0, scrub: true });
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
      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent-primary">
        {overline}
      </p>
      <h2 className="text-4xl leading-[1.15] tracking-[-0.01em] text-text-primary">
        {title}
      </h2>
      {meta ? <p className="text-base text-text-tertiary">{meta}</p> : null}
    </header>
  );
}
