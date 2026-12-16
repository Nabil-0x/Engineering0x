/**
 * site/config.ts — the single content source for the home page.
 *
 * Edit this file, not the components. Every section reads from here.
 *
 * ── Remaining TODO — user content ──────────────────────────────────────────
 *  • skills:   trim or extend to what you actually use
 * ────────────────────────────────────────────────────────────────────────────
 */

import type { Post } from "@/components/primitives/post-card";

export type Project = {
  name: string;
  description: string;
  stack: string[];
  href?: string;
  /**
   * Status for the hero's bench log, set only from a fact already on the page
   * (heat via heatOf() in lib/heat.ts). Leave it out when unknown: the log then
   * prints the line without a heat pill rather than invent one.
   */
  status?: string;
  /** Short note for the bench log line. */
  logNote?: string;
};

export type Stat = {
  figure: string;
  label: string;
};

export type SocialIcon = "mail" | "github" | "linkedin" | "x" | "glyphsmith";

export type SocialLink = {
  icon: SocialIcon;
  label: string;
  href: string;
};

export const site = {
  wordmark: "~/ann-naser-nabil",

  /* Identity */
  name: "Ann Naser Nabil",
  role: "researcher and AI systems builder",
  headline: "From the lab bench to production.",
  intro:
    "The open lab notebook of Ann Naser Nabil — a researcher and AI systems builder: applied research, systems that stay up, and the craft of shipping software in the open.",

  /* Availability badge (hero): the hub's commission framing */
  availability: {
    label: "Open to commissions",
    href: "https://glyphsmith.dev/#contact",
    tone: "success", // success | warning | error → status token
  },

  /* Contact + socials */
  links: {
    email: "ann.n.nabil@gmail.com",
    github: "https://github.com/nabil0x",
    linkedin: "https://www.linkedin.com/in/ann-naser-nabil",
    twitter: "https://x.com/ann_naser",
  },

  /* Nav anchors — order matters; only link to sections that exist on the page */
  nav: [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Writing", href: "#writing" },
    { label: "Contact", href: "#contact" },
  ],

  /* Bento metric cards (#work) — two slots, fed by the bento grid in page.tsx */
  stats: [
    { figure: "15", label: "public repositories" },
    { figure: "4", label: "NLP benchmarks & datasets" },
  ] as Stat[],

  /* Featured projects — the Projects section renders only when non-empty */
  projects: [
    {
      name: "FinFact-BD",
      description:
        "A benchmark for Bengali financial misinformation detection. Paper in preparation.",
      stack: ["Python", "Transformers", "Bangla NLP"],
      href: "https://github.com/nabil0x/FinFact-BD",
      status: "in preparation", // paper not yet submitted
      logNote: "paper in preparation",
    },
    {
      name: "CB-SentiLex",
      description:
        "Bangladesh Bank monetary policy stance detection benchmark, built with a weak-supervision framework.",
      stack: ["Python", "Weak supervision", "Bangla NLP"],
      href: "https://github.com/nabil0x/CB-Sentilex-Bengali",
      status: "in revision", // paper in revision; benchmark released with a DOI
      logNote: "benchmark + DOI",
    },
    {
      name: "RAG Playbook",
      description:
        "A hands-on RAG portfolio: 34 project cards and 10 concept tracks — every lab swaps one pipeline component and measures what changed.",
      stack: ["Jupyter", "RAG", "LLMs"],
      href: "https://github.com/nabil0x/rag-playbook",
      logNote: "34 project cards · 10 concept tracks",
    },
    {
      name: "Tracehouse",
      description: "A local-first terminal intelligence platform.",
      stack: ["Rust", "Terminal", "Local-first"],
      href: "https://github.com/nabil0x/tracehouse",
      logNote: "local-first terminal platform",
    },
  ] as Project[],

  /* Featured writing — the Writing section renders only when non-empty */
  posts: [
    {
      category: "Research",
      date: "Jun 8, 2026",
      dateTime: "2026-06-08",
      title: "BENI Global 10: economic narratives across 10 languages",
      excerpt:
        "A multilingual economic narrative corpus — 522,397 economically-relevant articles in 10 languages across 7 language families, filtered from 2.8M raw documents. Preprint on arXiv (2606.10225).",
      tags: [
        { label: "Bangla NLP", variant: "ai" },
        { label: "Multilingual", variant: "ai" },
        { label: "arXiv preprint", variant: "status", status: "success" },
      ],
      href: "https://github.com/nabil0x/beni-multilingual",
      status: "arXiv preprint", // arXiv:2606.10225
      logNote: "522K articles · 10 languages",
    },
    {
      category: "Research",
      date: "Jul 13, 2026",
      dateTime: "2026-07-13",
      title: "CB-SentiLex: an auditable weak-supervision framework for central bank stance",
      excerpt:
        "Stance detection over Bangladesh Bank monetary policy statements (2006–2026): 7,432 classified sentences, a curated lexicon and a trained DistilBERT checkpoint, released with a DOI (10.5281/zenodo.21337423). Paper in revision.",
      tags: [
        { label: "Bangla NLP", variant: "ai" },
        { label: "Weak supervision", variant: "tech" },
        { label: "in revision", variant: "status", status: "warning" },
        { label: "DOI", variant: "status", status: "success" },
      ],
      href: "https://github.com/nabil0x/CB-Sentilex-Bengali",
      status: "in revision",
    },
    {
      category: "Tutorial",
      date: "Aug 2, 2026",
      dateTime: "2026-08-02",
      title: "RAG the way it is actually engineered",
      excerpt:
        "34 project cards and 10 concept tracks: every lab swaps one part of the RAG pipeline — loading, chunking, retrieval, reranking, evaluation — and measures what changed.",
      tags: [
        { label: "RAG", variant: "ai" },
        { label: "LLMs", variant: "ai" },
        { label: "notebooks", variant: "tech" },
      ],
      href: "https://github.com/nabil0x/rag-playbook",
    },
  ] as Post[],

  /* Skill matrix — grouped for the tabbed presentation */
  skills: {
    ai: ["Python", "PyTorch", "Transformers", "RAG pipelines", "LoRA fine-tuning"],
    backend: ["TypeScript", "Node.js", "FastAPI", "DuckDB", "PostgreSQL", "n8n"],
    systems: ["Docker", "GitHub Actions", "Linux", "CI/CD"],
  },
} as const;

/**
 * The bench log: one line per project, then each post whose link is not
 * already a project's (so a repo is logged once). Read by the hero terminal.
 */
export const benchLog = [
  ...site.projects.map((p) => ({ name: p.name, note: p.logNote, status: p.status })),
  ...site.posts
    .filter((post) => !site.projects.some((p) => p.href === post.href))
    .map((post) => ({ name: post.title.split(":")[0], note: post.logNote, status: post.status })),
];

/** Socials actually rendered = non-null links, in this order. */
export const socials: SocialLink[] = [
  { icon: "mail", label: "Email", href: `mailto:${site.links.email}` },
  { icon: "glyphsmith", label: "Glyphsmith", href: "https://glyphsmith.dev/" },
  { icon: "github", label: "GitHub", href: site.links.github },
  ...(site.links.linkedin
    ? [{ icon: "linkedin" as const, label: "LinkedIn", href: site.links.linkedin }]
    : []),
  ...(site.links.twitter
    ? [{ icon: "x" as const, label: "X / Twitter", href: site.links.twitter }]
    : []),
];
