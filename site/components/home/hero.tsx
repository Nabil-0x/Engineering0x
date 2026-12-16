"use client";

import { Button } from "@/components/primitives/button";
import { Tag } from "@/components/primitives/tag";
import { TerminalWindow } from "@/components/primitives/terminal-window";
import { benchLog, site } from "@/config";
import { current } from "@/lib/family";
import { SocialLinks } from "./social-links";

/**
 * Boot lines are built from config: the machine types who it is, its main
 * work, the product in build, the research log, and a deploy status. The
 * checkmark is the escape character \u2713 (a string char, not an emoji).
 */
const bootLines = [
  "$ whoami",
  `${site.name} — ${site.role}`,
  "$ work --focus",
  "information retrieval \u00B7 AI automation",
  "$ project --status",
  "doshomikielts.com — MVP launched",
  "$ git log --oneline -3",
  "BENI Global 10 — 522K articles \u00B7 10 languages",
  "CB-SentiLex — central bank stance benchmark",
  "RAG playbook — 34 projects \u00B7 10 concept tracks",
  "$ deploy --status",
  "\u2713 live at nabil.dev.bd",
];

/**
 * Hero — DESIGN.md §1 atmosphere. Faint engineering grid backdrop, eyebrow,
 * the Chapter V opening line (family story, read from family.json), headline,
 * intro, availability badge, socials and CTAs, then the booting terminal and
 * its bench log (the signature). Static entrance: the typewriter is the
 * animation — no competing mount animation.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid" />
      <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-[72px] md:pb-16 md:pt-28">
        <p className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-accent-primary">
          {site.name} — {site.role}
        </p>
        <p className="gs-opening mt-6">
          <span className="gs-opening__mark">
            Chapter {current.numeral} · {current.chapterTitle}
          </span>
          {current.opening}
        </p>
        <h1 className="mt-8 max-w-4xl text-[clamp(2.2rem,1.4rem+3vw,3.6rem)] font-bold leading-[1.05] tracking-[-0.01em] text-text-primary">
          {site.headline}
        </h1>
        <p className="mt-6 max-w-2xl text-[1.0625rem] leading-[1.7] text-text-secondary md:text-lg">
          {site.intro}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href={site.availability.href}>
            <Tag variant="status" status={site.availability.tone} label={site.availability.label} />
          </a>
          <SocialLinks />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <a href="#work">View the work</a>
          </Button>
          <Button asChild variant="secondary">
            <a href="#writing">Read the writing</a>
          </Button>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-4xl px-4 pb-[72px] md:pb-28">
        <TerminalWindow
          variant="boot"
          title={`${site.wordmark} — zsh`}
          lines={bootLines}
          log={benchLog}
          open={{ label: "glyphsmith.dev", href: "https://glyphsmith.dev/" }}
          footer="boot complete — static export · 0 runtime deps"
        />
      </div>
    </section>
  );
}
