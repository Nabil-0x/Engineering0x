"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

/**
 * Tracks prefers-reduced-motion. The initializer reads matchMedia synchronously
 * on the client (SSR-safe guard), so the very first client render already sees
 * the correct value — no false-first-render race that would let an animation
 * start before the preference is known. The effect only tracks live changes.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}

export interface RevealOptions {
  /** Starting opacity, default 0. */
  from?: number;
  /** Ending opacity, default 1. */
  to?: number;
  /** Vertical travel in px, default 24. Pass 0 for opacity-only reveals. */
  y?: number;
  /** ScrollTrigger start string, default "top 85%". */
  start?: string;
  /** Tie the tween to scroll (scrub). */
  scrub?: boolean;
  /** Stagger between targets, seconds. */
  stagger?: number;
  /** Duration in seconds, default 0.6 (ignored when scrub). */
  duration?: number;
}

/**
 * Small scroll reveal: opacity from->to (+ optional rise), either scrubbed to
 * scroll position or played once on enter. Only transforms opacity and y.
 */
export function reveal(targets: gsap.DOMTarget, options: RevealOptions = {}) {
  const { from = 0, to = 1, y = 24, start = "top 85%", scrub = false, stagger = 0, duration = 0.6 } =
    options;

  return gsap.fromTo(
    targets,
    { opacity: from, y },
    scrub
      ? {
          opacity: to,
          y: 0,
          ease: "none",
          scrollTrigger: { trigger: targets, start, end: "top 30%", scrub: true },
        }
      : {
          opacity: to,
          y: 0,
          duration,
          ease: "power2.out",
          stagger,
          scrollTrigger: { trigger: targets, start, toggleActions: "play none none none" },
        }
  );
}
