import { BentoCard } from "@/components/primitives/bento-card";
import { Button } from "@/components/primitives/button";
import { CodeBlock } from "@/components/primitives/code-block";
import { Nav } from "@/components/primitives/nav";
import { PostCard, type Post } from "@/components/primitives/post-card";
import { SectionHeader } from "@/components/primitives/section-header";
import { Tag } from "@/components/primitives/tag";
import { TerminalWindow } from "@/components/primitives/terminal-window";
import labGrid from "@/public/lab-grid.svg";

const bootLines = [
  "$ whoami",
  "engineering0x — applied AI & backend",
  "$ uptime",
  "16:04:21 up 512 days, 4 lab machines",
  "$ git log --oneline -3",
  "b6f4a2e ship: phase 1 — primitives",
  "c91d2fe chore: terminal first",
  "9a3f1c8 init: the lab bench powers on",
  "$ ",
];

const buildIndexCode = `export function buildIndex(docs: Doc[]): Index {
  // tokenize, then rank by term frequency
  const terms = docs.flatMap((doc) => tokenize(doc.body));
  const index = new Map<string, number>();
  for (const term of terms) {
    index.set(term, (index.get(term) ?? 0) + 1);
  }
  return index;
}`;

const deployCode = `$ pnpm build
  ✓ static export generated in 3.2s
  ▲ 214.3 kB gzip · 56.1 kB core
$ pnpm deploy --prod
  ✓ live at /Engineering0x`;

const featuredPost: Post = {
  category: "Applied ML",
  date: "Jul 14, 2026",
  dateTime: "2026-07-14",
  title: "Fine-tuning under 10 GB of VRAM",
  excerpt:
    "A practical walkthrough of LoRA fine-tuning on a single consumer GPU: sharding, quantization, and the metrics that actually moved.",
  tags: [
    { label: "LoRA", variant: "ai" },
    { label: "PyTorch", variant: "tech" },
    { label: "shipped", variant: "status", status: "success" },
  ],
};

const backendPost: Post = {
  category: "Backend",
  date: "Jun 30, 2026",
  dateTime: "2026-06-30",
  title: "Postgres at 100k writes per second, without the drama",
  excerpt:
    "What it took to keep a write-heavy Postgres cluster boring: partitioning, connection pooling, and knowing when to say no.",
  tags: [
    { label: "PostgreSQL", variant: "tech" },
    { label: "Go", variant: "tech" },
  ],
};

const toolingPost: Post = {
  category: "Tooling",
  date: "Jun 12, 2026",
  dateTime: "2026-06-12",
  title: "A CI pipeline that fails fast and tells you why",
  excerpt:
    "Designing a pipeline where a failure is a message, not a mystery — with the exact exit codes and artifacts to prove it.",
  tags: [
    { label: "GitHub Actions", variant: "tech" },
    { label: "green", variant: "status", status: "success" },
  ],
};

export default function Home() {
  return (
    <main id="main" className="w-full max-w-full overflow-x-hidden">
      <Nav />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid" />
        <div className="relative mx-auto max-w-6xl px-4 py-32 md:py-48">
          <h1 className="max-w-5xl text-[clamp(3rem,5vw,5.5rem)] leading-none tracking-[-0.02em] text-text-primary">
            From the lab bench to production.
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-[1.4] tracking-[-0.005em] text-text-secondary">
            Engineering0x is the open lab notebook of an AI/ML and backend engineer:
            applied research, systems that stay up, and the craft of shipping software
            in the open.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild>
              <a href="#work">View the work</a>
            </Button>
            <Button asChild variant="secondary">
              <a href="#writing">Read the writing</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Boot terminal — the signature */}
      <section className="mx-auto w-full max-w-4xl px-4 py-32 md:py-48">
        <TerminalWindow
          variant="boot"
          title="engineering0x — zsh"
          lines={bootLines}
          footer="boot complete — 1.8s · 4 jobs running"
        />
      </section>

      {/* Bento — gapless: 2x2 image, 2x1 typography, 1x1 typography, 1x1 metric, 1x1 metric = 9 cells */}
      <section id="work" className="py-32 md:py-48">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            overline="Work"
            title="A lab bench, not a showcase"
            meta="A running record of systems, experiments and the occasional yak shave — written where the work happens."
          />
          <div className="mt-12 grid grid-flow-dense grid-cols-1 gap-6 md:grid-cols-3 md:auto-rows-fr">
            <BentoCard
              variant="image"
              image={{ src: labGrid.src, alt: "Abstract dashboard of the Engineering0x lab" }}
              overline="Field notes"
              title="Building at the terminal"
              description="A running log of applied AI and backend work — data pipelines, inference services, and the boring infrastructure that keeps them alive."
              meta="40+ entries · updated weekly"
            />
            <BentoCard
              variant="typography"
              overline="Systems"
              title="Backend systems engineered to stay boring"
              description="Databases, queues and services designed so that midnight pages never happen. The goal is boring: it means everything is working."
            />
            <BentoCard
              variant="typography"
              overline="ML"
              title="Applied ML, end to end"
              description="From data cleaning to production inference, with the trade-offs written down."
            />
            <BentoCard variant="metric" figure="12" caption="side projects shipped" />
            <BentoCard variant="metric" figure="99.9%" caption="uptime across the lab stack" />
          </div>
        </div>
      </section>

      {/* Tags */}
      <section className="py-32 md:py-48">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            overline="Tooling"
            title="The stack, in tags"
            meta="Tech, AI, status and neutral — every variant of the tag primitive, on one bench."
          />
          <div className="mt-12 flex flex-wrap gap-3">
            <Tag variant="tech" label="TypeScript" />
            <Tag variant="tech" label="Go" />
            <Tag variant="tech" label="PostgreSQL" />
            <Tag variant="tech" label="Kubernetes" />
            <Tag variant="ai" label="Transformers" />
            <Tag variant="ai" label="RAG pipelines" />
            <Tag variant="ai" label="LoRA fine-tuning" />
            <Tag variant="status" status="success" label="CI passing" />
            <Tag variant="status" status="warning" label="deploying" />
            <Tag variant="status" status="error" label="blocked" />
            <Tag variant="neutral" label="open source" />
            <Tag variant="neutral" label="RFC in progress" />
          </div>
        </div>
      </section>

      {/* Post cards */}
      <section id="writing" className="py-32 md:py-48">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            overline="Writing"
            title="Notes from the lab bench"
            meta="Field reports, post-mortems and tutorials — every post is a transcript of work that actually ran."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <PostCard post={featuredPost} featured />
            <PostCard post={backendPost} />
            <PostCard post={toolingPost} />
          </div>
        </div>
      </section>

      {/* Code block + terminal variants */}
      <section className="py-32 md:py-48">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            overline="Under the hood"
            title="The primitives, in code"
            meta="Static, tokenized, and scrollable within their own bounds — the page never scrolls sideways."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <CodeBlock language="typescript" code={buildIndexCode} />
            <TerminalWindow variant="code" title="engineering0x — zsh" code={deployCode} />
          </div>
          <div className="mt-6">
            <TerminalWindow variant="metric" title="engineering0x — deploy" footer="exit 0 · 4 workers healthy">
              <p>
                <span className="text-status-success">{"\u2713"}</span> build completed — 3.2s
              </p>
              <p>
                <span className="text-status-success">{"\u2713"}</span> tests passed — 214 suites
              </p>
              <p>
                <span className="text-status-success">{"\u2713"}</span> static export emitted — out/
              </p>
              <p>
                <span className="text-accent-primary">{"\u25CF"}</span> serving — 4 workers
              </p>
              <p>
                <span className="text-status-warning">{"!"}</span> 1 warning — unused import in auth.ts
              </p>
            </TerminalWindow>
          </div>
        </div>
      </section>

      {/* Buttons gallery */}
      <section className="py-32 md:py-48">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            overline="Interactions"
            title="Primary, secondary, ghost, and every state"
            meta="Hover, press and focus are live on these controls; disabled and loading are rendered here. Every button keeps a 44px touch target."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="flex flex-col gap-4 rounded-xl border border-border-default bg-surface-secondary p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-tertiary">
                Primary
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button>Deploy now</Button>
                <Button loading>Deploy now</Button>
                <Button disabled>Deploy now</Button>
              </div>
            </div>
            <div className="flex flex-col gap-4 rounded-xl border border-border-default bg-surface-secondary p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-tertiary">
                Secondary
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="secondary">View docs</Button>
                <Button variant="secondary" loading>
                  View docs
                </Button>
                <Button variant="secondary" disabled>
                  View docs
                </Button>
              </div>
            </div>
            <div className="flex flex-col gap-4 rounded-xl border border-border-default bg-surface-secondary p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-text-tertiary">
                Ghost
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="ghost">Read the RFC</Button>
                <Button variant="ghost" loading>
                  Read the RFC
                </Button>
                <Button variant="ghost" disabled>
                  Read the RFC
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
