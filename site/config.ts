/**
 * site/config.ts — the single content source for the home page.
 *
 * Edit this file, not the components. Every section reads from here.
 *
 * ── Remaining TODO — user content ──────────────────────────────────────────
 *  • twitter:  paste your X/Twitter profile URL (currently null → not rendered)
 *  • skills:   trim or extend to what you actually use
 * ────────────────────────────────────────────────────────────────────────────
 */

export type Project = {
  name: string;
  description: string;
  stack: string[];
  href?: string;
};

export type Stat = {
  figure: string;
  label: string;
};

export type SocialIcon = "mail" | "github" | "linkedin" | "x";

export type SocialLink = {
  icon: SocialIcon;
  label: string;
  href: string;
};

export const site = {
  wordmark: "~/ann-nabil",

  /* Identity */
  name: "Ann Naser Nabil",
  role: "AI/ML & backend engineer",
  headline: "From the lab bench to production.",
  intro:
    "The open lab notebook of Ann Naser Nabil — an AI/ML & backend engineer: applied research, systems that stay up, and the craft of shipping software in the open.",

  /* Availability badge (hero) */
  availability: {
    label: "open to work",
    tone: "success", // success | warning | error → status token
  },

  /* Contact + socials */
  links: {
    email: "ann.n.nabil@gmail.com",
    github: "https://github.com/nabil0x",
    linkedin: "https://www.linkedin.com/in/ann-naser-nabil",
    twitter: null, // TODO: paste your X/Twitter profile URL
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
        "A benchmark for Bengali financial misinformation detection, accepted at the COLING 2026 FinNLP workshop.",
      stack: ["Python", "Transformers", "Bangla NLP"],
      href: "https://github.com/nabil0x/FinFact-BD",
    },
    {
      name: "CB-SentiLex",
      description:
        "Bangladesh Bank monetary policy stance detection benchmark, built with a weak-supervision framework.",
      stack: ["Python", "Weak supervision", "Bangla NLP"],
      href: "https://github.com/nabil0x/CB-Sentilex-Bengali",
    },
    {
      name: "RAG Playbook",
      description:
        "RAG from zero to advanced — a hands-on curriculum of 17 projects and a capstone, one pipeline with swappable components.",
      stack: ["Jupyter", "RAG", "LLMs"],
      href: "https://github.com/nabil0x/rag-playbook",
    },
    {
      name: "Tracehouse",
      description: "A local-first terminal intelligence platform.",
      stack: ["Python", "Terminal", "Local-first"],
      href: "https://github.com/nabil0x/tracehouse",
    },
  ] as Project[],

  /* Skill matrix — grouped for the tabbed presentation */
  skills: {
    ai: ["PyTorch", "Transformers", "RAG pipelines", "LoRA fine-tuning"],
    backend: ["TypeScript", "Go", "Node.js", "Python", "PostgreSQL", "Redis", "Kafka"],
    systems: ["Kubernetes", "Docker", "GitHub Actions", "Linux"],
  },

  /* Real `git log --oneline` of this repo — the boot terminal shows the top 3 */
  gitLog: [
    "d946f45 ci: drop standalone typecheck step; rely on next build's type checking",
    "fbfa05f Add GitHub Pages deploy workflow",
    "07370a9 Add Phase 1 site scaffold and design primitives",
    "37a842e Add design system and build plan",
    "96a1b71 Initial commit",
  ],
} as const;

/** Socials actually rendered = non-null links, in this order. */
export const socials: SocialLink[] = [
  { icon: "mail", label: "Email", href: `mailto:${site.links.email}` },
  { icon: "github", label: "GitHub", href: site.links.github },
  ...(site.links.linkedin
    ? [{ icon: "linkedin" as const, label: "LinkedIn", href: site.links.linkedin }]
    : []),
  ...(site.links.twitter
    ? [{ icon: "x" as const, label: "X / Twitter", href: site.links.twitter }]
    : []),
];
