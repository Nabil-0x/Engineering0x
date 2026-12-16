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
  /** Vertical travel in px, default 24. */
  y?: number;
  /** Stagger between targets, seconds. */
  stagger?: number;
  /** Duration in seconds, default 0.6. */
  duration?: number;
}

/**
 * Armed reveal (family rule 1.4.2: content is never hidden waiting for JS).
 *
 * Only targets that are below the viewport when this runs are "armed", and the
 * armed state never hides them: it is a 24px offset, not an opacity. They
 * settle into place once when they scroll in. Targets already in view, SSR, no
 * JS and reduced motion (callers skip this) all get the finished state, and a
 * full-page capture shows every section at full strength. This replaces the
 * old scrubbed 10%-opacity header reveal.
 */
export function reveal(targets: Element | Element[], options: RevealOptions = {}) {
  const { y = 24, stagger = 0, duration = 0.6 } = options;
  const list = (Array.isArray(targets) ? targets : [targets]).filter(
    (el) => el.getBoundingClientRect().top > window.innerHeight
  );
  if (list.length === 0) return null;

  gsap.set(list, { y });
  return ScrollTrigger.batch(list, {
    start: "top bottom-=48px",
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { y: 0, duration, ease: "power2.out", stagger, overwrite: true }),
  });
}
