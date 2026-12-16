"use client";

import * as React from "react";
import { useGSAP } from "@gsap/react";

import { gsap, useReducedMotion } from "@/lib/gsap";
import { heatOf } from "@/lib/heat";
import { cn } from "@/lib/utils";
import { highlightCode } from "./code-block";

export type TerminalVariant = "boot" | "code" | "metric";

export interface BenchLogLine {
  name: string;
  note?: string;
  /** Status text; heat via heatOf(). No status = no pill. */
  status?: string;
}

export interface TerminalWindowProps {
  variant: TerminalVariant;
  /** Chrome bar label, e.g. "~/ann-naser-nabil — zsh". */
  title?: string;
  /** Boot variant: "$ " lines are typed (~35ms/char), output lines print whole. */
  lines?: string[];
  /** Boot variant: the bench log printed after `$ bench --log`. */
  log?: BenchLogLine[];
  /** Boot variant: final `$ open <label>` line, the label a real link. */
  open?: { label: string; href: string };
  /** Code variant: static syntax block. */
  code?: string;
  /** Metric variant: status lines. */
  children?: React.ReactNode;
  /** Optional footer status line. */
  footer?: string;
  className?: string;
}

const typed = (text: string) =>
  text.split("").map((ch, j) => (
    <span key={j} className="tw-char">
      {ch === " " ? "\u00A0" : ch}
    </span>
  ));

/**
 * TerminalWindow — DESIGN.md §5.1, the signature element: the bench log.
 * Frame = the family plate with three steel rivets where the traffic lights
 * were; mono title; a 2% scanline. Boot = GSAP typewriter over static text:
 * commands type character by character, their output prints line by line,
 * then `$ bench --log` prints one line per project and post with its heat
 * pill. Reduced motion renders everything at once (no typing, no caret blink).
 */
export function TerminalWindow({
  variant,
  title = "~/ann-naser-nabil — zsh",
  lines = [],
  log = [],
  open,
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
      const rows = bodyRef.current.querySelectorAll<HTMLElement>("[data-row]");
      if (!rows.length) return;

      const tl = gsap.timeline();
      rows.forEach((row) => {
        if (row.dataset.row === "cmd") {
          const chars = row.querySelectorAll<HTMLElement>(".tw-char");
          gsap.set(chars, { opacity: 0 });
          tl.to(chars, { opacity: 1, duration: 0.01, ease: "none", stagger: 0.03 }, "+=0.16");
        } else {
          gsap.set(row, { opacity: 0 });
          tl.to(row, { opacity: 1, duration: 0.01, ease: "none" }, "+=0.09");
        }
      });
      tl.to(
        caretRef.current,
        { opacity: 0, duration: 1, repeat: -1, yoyo: true, ease: "steps(1)" },
        "+=0.25"
      );
    },
    { dependencies: [reduced, variant], scope: rootRef }
  );

  const caret = (
    <span ref={caretRef} aria-hidden className="text-accent-primary">
      {"\u258D"}
    </span>
  );

  return (
    <div
      ref={rootRef}
      className={cn("gs-plate bench-term relative overflow-hidden", className)}
    >
      {/* chrome bar: three steel rivets */}
      <div className="flex h-8 items-center gap-2 border-b border-border-subtle px-4">
        <span aria-hidden className="bench-rivet" />
        <span aria-hidden className="bench-rivet" />
        <span aria-hidden className="bench-rivet" />
        <span className="ml-2 font-mono text-[0.68rem] text-text-tertiary">{title}</span>
      </div>

      {/* body */}
      <div
        ref={bodyRef}
        className="relative p-3 font-mono text-[0.8rem] leading-relaxed text-text-primary sm:p-6 sm:text-sm"
      >
        {variant === "boot" ? (
          <div aria-live="polite" className="whitespace-pre-wrap break-words">
            {lines.map((line, i) =>
              line.startsWith("$") ? (
                <p key={i} data-row="cmd" className="min-h-[1.5em]">
                  {typed(line)}
                  {!log.length && !open && i === lines.length - 1 ? caret : null}
                </p>
              ) : (
                <p key={i} data-row="out" className="min-h-[1.5em] text-text-secondary">
                  {line}
                </p>
              )
            )}
            {log.length ? (
              <>
                <p data-row="cmd" className="min-h-[1.5em]">
                  {typed("$ bench --log")}
                </p>
                <ul aria-label="Bench log" className="whitespace-normal">
                  {log.map((entry) => {
                    const heat = entry.status ? heatOf(entry.status) : null;
                    return (
                      <li key={entry.name} data-row="out" className="bench-log">
                        {heat ? (
                          <span className={cn("gs-pill", `is-${heat}`)}>{heat}</span>
                        ) : (
                          <span aria-hidden />
                        )}
                        <span className="bench-log__name">{entry.name}</span>
                        {entry.note ? <span className="bench-log__note">{entry.note}</span> : null}
                      </li>
                    );
                  })}
                </ul>
              </>
            ) : null}
            {open ? (
              <p data-row="cmd" className="min-h-[1.5em]">
                {typed("$ open ")}
                <a href={open.href} className="bench-log__open">
                  {typed(open.label)}
                </a>
                {caret}
              </p>
            ) : null}
          </div>
        ) : variant === "code" ? (
          <pre className="overflow-x-auto whitespace-pre">
            <code>{highlightCode(code ?? "")}</code>
          </pre>
        ) : (
          <div className="flex flex-col gap-2">{children}</div>
        )}

        {footer ? (
          <p className="mt-4 border-t border-border-subtle pt-3 font-mono text-[0.68rem] text-text-tertiary">
            {footer}
          </p>
        ) : null}
      </div>

      {/* scanline — texture, never over content */}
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
