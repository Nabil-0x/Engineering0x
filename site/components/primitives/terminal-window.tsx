"use client";

import * as React from "react";
import { useGSAP } from "@gsap/react";

import { gsap, useReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { highlightCode } from "./code-block";

export type TerminalVariant = "boot" | "code" | "metric";

export interface TerminalWindowProps {
  variant: TerminalVariant;
  /** Chrome bar label, e.g. "~/ann-naser-nabil — zsh". */
  title?: string;
  /** Boot variant: lines typed in sequence (~60ms/char). */
  lines?: string[];
  /** Code variant: static syntax block. */
  code?: string;
  /** Metric variant: status lines. */
  children?: React.ReactNode;
  /** Optional footer status line. */
  footer?: string;
  className?: string;
}

/**
 * TerminalWindow — DESIGN.md §5.1, the signature element.
 * Chrome dots (status error/warning/success), mono title, phosphor glow
 * (color-mix of --accent-primary — the single sanctioned glow), and a 2%
 * scanline overlay. Boot = GSAP typewriter over static text (reduced motion
 * renders everything statically, no caret blink).
 */
export function TerminalWindow({
  variant,
  title = "~/ann-naser-nabil — zsh",
  lines = [],
  code,
  children,
  footer,
  className,
}: TerminalWindowProps) {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const bodyRef = React.useRef<HTMLDivElement>(null);
  const caretRef = React.useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced || variant !== "boot" || !bodyRef.current || !caretRef.current) return;
      const chars = bodyRef.current.querySelectorAll<HTMLElement>(".tw-char");
      if (!chars.length) return;

      // Typewriter: reveal each character (~60ms/char), then blink the caret.
      gsap.set(chars, { opacity: 0 });
      const tl = gsap.timeline();
      tl.to(chars, { opacity: 1, duration: 0.01, ease: "none", stagger: 0.06 });
      tl.to(
        caretRef.current,
        { opacity: 0, duration: 1, repeat: -1, yoyo: true, ease: "steps(1)" },
        "+=0.25"
      );
    },
    { dependencies: [reduced, variant], scope: rootRef }
  );

  return (
    <div
      ref={rootRef}
      className={cn(
        "relative overflow-hidden rounded-xl border border-border-default bg-surface-elevated shadow-[0_0_40px_color-mix(in_srgb,var(--accent-primary)_12%,transparent)]",
        className
      )}
    >
      {/* chrome bar */}
      <div className="flex h-8 items-center gap-2 border-b border-border-subtle px-4">
        <span aria-hidden className="size-2.5 rounded-full bg-status-error" />
        <span aria-hidden className="size-2.5 rounded-full bg-status-warning" />
        <span aria-hidden className="size-2.5 rounded-full bg-status-success" />
        <span className="ml-2 font-mono text-[11px] text-text-tertiary">{title}</span>
      </div>

      {/* body */}
      <div
        ref={bodyRef}
        className="relative p-6 font-mono text-sm leading-relaxed text-text-primary"
      >
        {variant === "boot" ? (
          <div aria-live="polite" className="whitespace-pre-wrap">
            {lines.map((line, i) => (
              <p key={i} className="min-h-[1.5em]">
                {line.split("").map((ch, j) => (
                  <span key={j} className="tw-char">
                    {ch === " " ? "\u00A0" : ch}
                  </span>
                ))}
                {i === lines.length - 1 ? (
                  <span ref={caretRef} aria-hidden className="text-accent-primary">
                    {"\u258D"}
                  </span>
                ) : null}
              </p>
            ))}
          </div>
        ) : variant === "code" ? (
          <pre className="overflow-x-auto whitespace-pre">
            <code>{highlightCode(code ?? "")}</code>
          </pre>
        ) : (
          <div className="flex flex-col gap-2">{children}</div>
        )}

        {footer ? (
          <p className="mt-4 border-t border-border-subtle pt-3 font-mono text-[11px] text-text-tertiary">
            {footer}
          </p>
        ) : null}
      </div>

      {/* scanline — decorative, never over content */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, var(--text-primary) 0px, var(--text-primary) 1px, transparent 1px, transparent 4px)",
        }}
      />
    </div>
  );
}
