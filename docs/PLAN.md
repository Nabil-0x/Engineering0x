# Engineering0x — Build Plan

A dark, terminal-inspired personal lab that proves AI/ML + backend engineering mastery through deep, well-written content and a polished surface. The site is the artifact; the blog is the proof.

**Status**: Planning — Phase 0 (design research → `DESIGN.md`) in progress.

---

## 1. Tech Stack (locked)

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 15 (App Router, TypeScript)** | SSG-first, `output: 'export'` for GitHub Pages |
| Styling | **Tailwind CSS v4** | Token-first, matches design-system gate |
| Content | **Velite** (MDX content collections) | Type-safe frontmatter, build-time MDX |
| Motion | **GSAP** (`@gsap/react` + ScrollTrigger) | Pinning, scrubbing reveals, card stacking, hero typing (Layer A mandate — see DESIGN.md §6) |
| UI primitives | **shadcn/ui** (Radix) | Accessible base, restyled to our tokens |
| Code blocks | **Shiki** at build time | Zero runtime highlight JS → Lighthouse 100 |
| Deploy | **GitHub Actions → GitHub Pages** (static) + **Cloudflare Workers** (dynamic) | Two deploys, one repo |

**Honest tradeoff**: GitHub Pages = static export, so no API routes/SSR on the Pages side. The dynamic layer (below) covers everything a showcase needs; if we later need true server features (auth sessions, server-side streaming demos), the code stays and deployment moves to Vercel.

---

## 2. Hybrid Dynamic Layer (folded in)

```
┌─────────────────────────────┐
│  GitHub Pages (static)      │   ← marketing + content surface
│  HTML · CSS · JS · images   │
└──────────────┬──────────────┘
               │  browser fetches (client JS)
               ▼
┌─────────────────────────────┐
│  Serverless / BaaS layer    │   ← the "dynamic" brain
│  CF Workers · Supabase      │
└──────────────┬──────────────┘
               │
               ▼
┌─────────────────────────────┐
│  DB / storage / auth / AI   │
└─────────────────────────────┘
```

### Chosen services (all $0/mo, 2026 free tiers verified)

| Service | Role | Free tier | Notes |
|---|---|---|---|
| **Supabase** (Tier A) | PostgreSQL + auth + realtime, pgvector for RAG demos | 500 MB DB, 50K MAU, unlimited API requests, 5 GB egress | Pauses after 1 wk inactivity — cron ping to wake |
| **Cloudflare Worker** (Tier B) | contact-form handler, AI-proxy (LLM key server-side), GitHub-stats cache | 100K req/day, unlimited bandwidth, KV included | Secret home — never ships to client |
| **giscus** | Blog comments | Free | Comments stored in GitHub Discussions |
| **Pagefind** | Client-side site search | Free | Zero infra, static index built at build time |
| **Plausible/Umami** (optional) | Analytics | Free tier | Client-side, privacy-friendly |

### Repo layout (two deploys, one repo)

```
site/
├─ app/                    # static Next.js export → GitHub Pages
├─ workers/                # Cloudflare Worker(s) → wrangler deploy
│   ├─ contact-form.ts     #   validates + emails via Resend
│   ├─ ai-proxy.ts         #   LLM calls; key lives server-side only
│   └─ github-stats.ts     #   cached repo/star data, avoids rate limits
├─ supabase/               # project schema (when demos need a DB)
│   └─ schema.sql          #   pgvector table for RAG demo
└─ .github/workflows/
    ├─ deploy-pages.yml    #   build + deploy static site
    └─ deploy-workers.yml  #   wrangler deploy on main
```

### Rules of the dynamic layer

- Blog content is **100% static** (MDX at build time) — no runtime queries.
- Secrets live only in the Worker/BaaS — never in client JS, never in the Pages artifact.
- GitHub API calls go through the Worker with caching (raw unauthenticated = 60 req/hr).
- Images live on Pages, not in the DB (5 GB egress cap).
- Skip Tier C (Render/Fly/Railway) until a real interactive demo (streaming RAG playground) exists.

### When to escape to Vercel

If auth sessions, server-side streaming, or SSR become requirements → move deployment to Vercel (Hobby is fine for non-commercial). The repo is unchanged; only the deploy target and `output` config flip.

---

## 3. Design System (`DESIGN.md` — created before any component)

Dark engineering terminal, Awwwards-tier surface:

- **Base**: near-black blue `#0B0E14`, elevated `#11151D`, glass cards with `backdrop-blur`
- **Accents**: terminal cyan `#22D3EE` (primary) + violet `#8B5CF6` (secondary), semantic green/amber/red for status
- **Type**: Inter for body, **Geist Mono** for terminal/code/labels — monospace everywhere metadata lives
- **Texture**: faint grid background + noise, accent glow, 12–16px card radius
- **Motion**: 150–300ms ease-out, transform/opacity only, every animation maps to a real state
- **No emojis as icons** — Lucide SVG set

---

## 4. Site Architecture

**Pages**: Home · Blog archive · Post · Projects · About
**Home sections** (ordered by visitor decision path):
1. **Hero** — animated terminal that "boots" into your intro (types out who you are + skills), availability badge, social links
2. **Stats bar** — experience, posts published, projects shipped (honest numbers)
3. **About** — bio + "currently building" focus
4. **Skill Matrix** — tabbed: `AI/ML` (PyTorch, Transformers, RAG, fine-tuning) · `Backend` (Go/Node/Python, PostgreSQL, Redis, Kafka, Docker/K8s) · `Systems`. Terminal-style presentation
5. **Featured projects** — 3 cards with tech tags + hover glow
6. **Latest posts** — 3 with read time → full archive
7. **Contact CTA** + footer (RSS, sitemap, source link — dogfood the repo)

---

## 5. Blog Engine (the showcase core)

- **Velite collections**: `posts/` MDX with typed frontmatter (title, description, date, category, tags, draft, series)
- **Categories**: `ai-ml-engineering` · `backend-engineering` · `systems-and-databases` · `engineering-practice`
- **Post template**: hero, sticky TOC, Shiki code blocks, callouts, related/prev-next, author box, giscus comments
- **Search**: Pagefind client-side index
- **Content roadmap — 6 starter posts that *prove* the knowledge**:
  1. *RAG from First Principles* (chunking, embeddings, reranking)
  2. *Fine-Tuning vs RAG: When to Use What*
  3. *Designing for 10× Load: Caching, Queues, Backpressure*
  4. *PostgreSQL Internals: MVCC, Indexes, Query Planning*
  5. *Attention, Visually* (transformer deep-dive with diagrams)
  6. *A CI/CD Pipeline That Actually Ships* (dogfood this repo)

---

## 6. Performance & SEO (Lighthouse 100, built-in not bolted-on)

- Static export + `generateStaticParams` → near-zero client JS on content pages
- Self-hosted variable fonts (`next/font`), `next/image` AVIF/WebP
- Metadata API, `sitemap.ts`, RSS feed, robots.txt, **auto-generated OG images** per post
- Shiki highlighting at build time — no runtime highlight payload

---

## 7. GitHub Actions Deployment (two workflows)

### `deploy-pages.yml` — static site
- **CI job** (on PR + push): `pnpm install → lint → typecheck → build` — gate keeps the site green
- **CD job** (on `main`): build → `actions/configure-pages` → `upload-pages-artifact` → `deploy-pages`
- Repo settings: Pages source = GitHub Actions; site at `https://nabil0x.github.io/Engineering0x`

### `deploy-workers.yml` — dynamic layer
- Trigger: push to `main` (paths: `workers/**`, `supabase/**`)
- Job: `wrangler deploy` for the Worker(s); Supabase migrations via CLI when schema changes
- Secrets: stored as GitHub Actions secrets → `wrangler secret put`

---

## 8. Execution Milestones

| Phase | Deliverable |
|---|---|
| **0. Design research** | Lazyweb real-product screens + brand reference → `DESIGN.md` (tokens, primitives, motion rules) |
| **1. Scaffold** | Next.js + Tailwind + tokens + shadcn primitives |
| **2. Shell** | Layout, header/footer, Hero terminal, home sections |
| **3. Blog engine** | Velite, post template, Shiki, TOC, related posts, Pagefind |
| **4. Content** | Projects, About, 6 starter posts |
| **5. Dynamic layer** | CF Worker (contact-form, ai-proxy, github-stats), giscus wiring, Supabase schema |
| **6. Ship** | Both GH Actions workflows, Lighthouse 100 audit (Playwright), `/visual-qa` at 375/768/1280px |
| **7. Launch polish** | OG images, RSS, sitemap, final audit report |

---

## 9. Quality Gates (non-negotiable)

- `DESIGN.md` exists **before** any component is written.
- Every color/font-size/spacing value traces back to a token in `DESIGN.md`.
- Lighthouse 100 in every category, measured on real Playwright Chromium (never the CLI).
- `/visual-qa` at 375/768/1280px, all pages, interaction states driven — dual-oracle gate before "done".
- No emojis as icons; GPU-composited animation only; every animation maps to a real state.
