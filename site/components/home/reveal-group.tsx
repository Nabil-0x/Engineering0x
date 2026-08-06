"use client";

import * as React from "react";
import { useGSAP } from "@gsap/react";

import { gsap, useReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export interface RevealGroupProps {
  children: React.ReactNode;
  className?: string;
  /** Seconds between child reveals, default 0.08. */
  stagger?: number;
}

/**
 * RevealGroup — client wrapper that staggers a scroll reveal across its direct
 * children (opacity + y only, container-triggered). Under reduced motion the
 * children render at their DOM default — fully readable, zero animation.
 */
export function RevealGroup({ children, className, stagger = 0.08 }: RevealGroupProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || !ref.current) return;
      const targets = Array.from(ref.current.children);
      if (targets.length === 0) return;
      gsap.fromTo(
        targets,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          stagger,
          scrollTrigger: {
            trigger: ref.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    },
    { dependencies: [reduced, stagger], scope: ref }
  );

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
