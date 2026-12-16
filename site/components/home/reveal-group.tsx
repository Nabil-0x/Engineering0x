"use client";

import * as React from "react";
import { useGSAP } from "@gsap/react";

import { reveal, useReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export interface RevealGroupProps {
  children: React.ReactNode;
  className?: string;
  /** Seconds between child reveals, default 0.08. */
  stagger?: number;
}

/**
 * RevealGroup — client wrapper that staggers the armed reveal (lib/gsap.ts)
 * across its direct children: below-the-fold children rise into place, nothing
 * is ever hidden. Under reduced motion the children render at their DOM
 * default — fully readable, zero animation.
 */
export function RevealGroup({ children, className, stagger = 0.08 }: RevealGroupProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !ref.current) return;
      const targets = Array.from(ref.current.children);
      if (targets.length === 0) return;
      reveal(targets, { stagger });
    },
    { dependencies: [reduced, stagger], scope: ref }
  );

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
