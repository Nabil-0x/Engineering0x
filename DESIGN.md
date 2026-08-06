# Engineering0x Design System

> Single source of truth for all visual decisions. No component is written without reading this file first.
> References: gpt-tasteskill (Layer A style skill) + warp (Layer B brand/design-system reference). See Section 0.

## 0. Research Log

- Embedded refs: shortlisted warp, gpt-tasteskill, designpowers/lane-c-review, ui-ux-db → picked **gpt-tasteskill** (Layer A: AIDA structure, gapless bento, GSAP motion, ban on Inter/emojis/meta-labels) + **warp** (Layer B: the flagship dark-terminal developer-product site — warm parchment text, regular-weight dominance, border-based depth, restraint) because the product is a developer portfolio and the terminal motif is the chosen signature.
- ui-ux-db: 2 domain searches (dark/neon palettes; mono+grotesk pairings) → validated Geist + Geist Mono and dark-base-with-one-accent direction.
- Lazyweb: 3 queries, 21 screens downloaded to `/tmp/lazyweb-refs/` → **vision lane skipped — no agent in this session has image input (tool genuinely unavailable)**. Substituted a factual ImageMagick color audit of 10 screens (pixel statistics, not layout): personal portfolios in the set are dark 3/3 (april-taylor `#090809` + warm parchment `#F2F0E6` — validates warm-parchment-on-dark; warp itself dark `#21211D`); B2B marketing sites light 6/6 (different genre). Accent families found: blue (devv-ai `#4485EC`, opslevel `#2F88FB`, estuary `#496AB4`), teal (roadie `#169992`), red (demilade `#E32721`). **Zero cyan, zero violet in any screen** → accent plan below is deliberately tempered: one cyan interactive accent, violet as rare semantic ink only.
- Imagen drafts: skipped — no Imagen account (tool unavailable). Reference-fidelity contract is taken from warp + gpt-tasteskill anatomy instead.
- Skipped lanes: vision-based layout grammar (no vision-capable model in session); Imagen (no account).

## 1. Atmosphere & Identity

A personal lab bench in a dark server room — one workstation lit against the void. The page boots like the machine it documents: a CRT terminal window flickers to life and types the intro, then the site unfolds in calm, magazine-paced chapters. Warm parchment text on a cool near-black canvas keeps it readable and human (warp's lesson: warm text, not pure white, so the dark never feels cold). Cyan is reserved — it appears only where the machine is *alive*: the caret, links, focus, the single primary action. The rest of the palette stays near-monochrome so the rare cyan moments carry real signal.

The signature is **the booting terminal window**: chrome dots, a mono title bar, typed lines with a blinking block caret, a faint scanline and a soft phosphor edge — the one element allowed to glow. Everything else rests flat, separated by tonal shifts and semi-transparent borders (warp: borders, not shadows). Feels like: a senior engineer's clean workspace — dense with craft, generous with space, zero noise.

## 2. Color

### Palette

| Role | Token | Dark | Usage |
|------|-------|------|-------|
| Surface/primary | `--surface-primary` | `#0B0E14` | Main background (cool navy-black; devv-ai-family) |
| Surface/secondary | `--surface-secondary` | `#10151E` | Cards, panels (tonal shift) |
| Surface/elevated | `--surface-elevated` | `#161C28` | Modals, popovers, terminal body |
| Surface/veil | `--surface-veil` | `rgba(255,255,255,0.04)` | Frosted surface differentiation (warp) |
| Text/primary | `--text-primary` | `#FAF9F6` | Headlines, body — warm parchment, never pure white |
| Text/secondary | `--text-secondary` | `#AEAEAB` | Body paragraphs, descriptions (warp ash) |
| Text/tertiary | `--text-tertiary` | `#868584` | Captions, labels, muted info (warp stone) |
| Border/default | `--border-default` | `rgba(226,226,226,0.35)` | Mist border: cards, dividers (warp) |
| Border/subtle | `--border-subtle` | `rgba(226,226,226,0.12)` | Soft separations |
| Accent/primary | `--accent-primary` | `#22D3EE` | **Interactive only**: links, caret, focus rings, single primary CTA |
| Accent/hover | `--accent-hover` | `#67E8F9` | Hover state of accent elements |
| Accent/ink | `--accent-ink` | `#8B5CF6` | **Rare semantic ink**: AI/model labels, model-name tags, AI code keywords only |
| Status/success | `--status-success` | `#34D399` | Confirmations (deploy green) |
| Status/warning | `--status-warning` | `#FBBF24` | Cautions |
| Status/error | `--status-error` | `#F87171` | Errors, destructive |
| Status/info | `--status-info` | `#22D3EE` | Informational |
| Grid/line | `--grid-line` | `rgba(34,211,238,0.08)` | Faint engineering grid in hero/terminal backdrop |
| Syntax/keyword | `--syntax-keyword` | `#22D3EE` | Terminal code: keywords |
| Syntax/string | `--syntax-string` | `#A5B4FC` | Terminal code: strings |
| Syntax/number | `--syntax-number` | `#FBBF24` | Terminal code: numbers |
| Syntax/comment | `--syntax-comment` | `#64748B` | Terminal code: comments |
| Syntax/fn | `--syntax-fn` | `#FAF9F6` | Terminal code: functions |

### Rules
- Surface hierarchy via tonal shift + 0.04 veil overlays; borders only for containment. No shadows, no glassmorphism.
- **Accent is used ONLY for interactive elements and live machine states (caret, cursor, focus). Never decorative.**
- `--accent-ink` violet: 5% of the UI at most. If a screen has more violet than cyan, it is wrong.
- Never introduce a color not in this table. Extend the table first.

## 3. Typography

### Font Stack
- **Primary**: Geist (variable, weight 400–500 only — never 700+). Fallback: `system-ui, -apple-system, sans-serif`.
- **Mono**: Geist Mono. Fallback: `ui-monospace, SFMono-Regular, Menlo, monospace`.
- Two families max. No serif. gpt-tasteskill bans Inter; warp bans bold.

### Scale

| Level | Size | Weight | Line Height | Tracking | Usage |
|-------|------|--------|-------------|----------|-------|
| Display | `clamp(3rem, 5vw, 5.5rem)` | 400 | 1.0 | -0.02em | Hero H1 — 2–3 lines max, ultra-wide container |
| H1 | 56px / 3.5rem | 400 | 1.1 | -0.015em | Page titles |
| H2 | 40px / 2.5rem | 400 | 1.15 | -0.01em | Section headers (warp feature heading) |
| H3 | 24px / 1.5rem | 500 | 1.2 | 0 | Card titles, emphasized intros |
| Body/lg | 20px / 1.25rem | 400 | 1.4 | -0.005em | Lead paragraphs |
| Body | 18px / 1.125rem | 400 | 1.5 | 0 | Default text (warp body) |
| Body/sm | 16px / 1rem | 400 | 1.5 | 0 | Secondary info, nav links |
| Caption | 14px / 0.875rem | 400 | 1.4 | 0.02em | Metadata, captions |
| Overline | 12px / 0.75rem | 400 | 1.3 | 0.12em | Editorial category labels — **uppercase** |
| Micro | 11px / 0.6875rem | 400 | 1.3 | 0 | Terminal-only smallest text (never body) |
| Code | 16px / 1rem | 400 | 1.5 | 0 | Terminal, inline code, syntax — Geist Mono |

### Rules
- **Regular-weight dominance**: 400 everywhere by default; 500 only for emphasis (card titles, buttons, active nav). No 700 anywhere.
- Overline labels: uppercase transform + 0.12em tracking. These replace cheap meta-labels ("SECTION 01" banned) — they carry real taxonomy (topic, category, date).
- Body text never below 14px outside terminal chrome.
- Headings wrapping 4+ lines are a failure — widen the container, shrink via `clamp()`. Hero is hard-capped at 3 lines (gpt-tasteskill iron rule).
- Inline code and keys render in Geist Mono at 0.9em of surrounding text.

## 4. Spacing & Layout

### Base Unit
All spacing derives from a base of **4px**.

| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | 4px | Tight: icon-to-label, caret gaps |
| `--space-2` | 8px | Compact: list items, inline groups |
| `--space-3` | 12px | Default: field padding, tag padding |
| `--space-4` | 16px | Standard: card padding (min), nav height rhythm |
| `--space-5` | 20px | Comfortable: section inner spacing |
| `--space-6` | 24px | Generous: card padding (default), grid gutter |
| `--space-8` | 32px | Separated: between card groups |
| `--space-10` | 40px | Sections within a page |
| `--space-12` | 48px | Major section breaks |
| `--space-16` | 64px | Page-level vertical rhythm |
| `--space-20` | 80px | Hero spacing, chapter padding (mobile) |
| `--space-24` | 96px | Chapter padding (tablet) |
| `--space-32` | 128px | Cinematic chapter padding (desktop) — gpt-tasteskill `py-32` |
| `--space-48` | 192px | Massive chapter breaks (desktop wide) — gpt-tasteskill `py-48` |

### Grid
- Max content width: `max-w-6xl` (1152px). Hero H1 container: `max-w-5xl`–`max-w-6xl` (ultra-wide, never narrow).
- Column system: 12-column, 24px gutter, 16px page margin at mobile.
- Bento grids: `grid-flow-dense` always; col/row spans must interlock with zero dead cells (verified per grid).
- Breakpoints: sm 640px, md 768px, lg 1024px, xl 1280px, 2xl 1536px.
- Chapter rhythm: `py-32 md:py-48` on every major section — sections read as distinct cinematic chapters (gpt-tasteskill spacing rule).
- Horizontal-scroll guard: `<main className="overflow-x-hidden w-full max-w-full">` on every page.

### Rules
- Tokenize design intent (steps, widths, gutters, section gaps). Keep browser mechanics raw: `clamp()`, `minmax()`, intrinsic sizing, container units.
- Asymmetric layouts are intentional (bento variety, editorial split) — never accidental.
- Border radius scale (warp): 4px small controls, 6px tags, 8px images/cards, 12px feature cards, 14px large containers, 50px pill buttons.

## 5. Components

### 5.1 TerminalWindow — *the signature*
- **Structure**: `div.terminal` → chrome bar (3 dots: `#F87171 / #FBBF24 / #34D399`, mono title like `engineering0x — zsh`), body `pre/div` with mono content, optional footer status line.
- **Variants**: boot (typed intro sequence), code (static syntax block), metric (live-ish status lines).
- **Spacing**: `--space-6` body padding; chrome height `--space-8`; radius 12px.
- **States**: default; `is-typing` (caret blinks); focus-within (border → `--accent-primary`); reduced-motion (no caret blink, content revealed statically).
- **Accessibility**: content is real text (never image); caret is decorative (`aria-hidden`); scanline is `pointer-events-none` + 2% opacity so it never harms readability; typed text readable by AT (announce via `aria-live="polite"` only for the boot block, then static).
- **Motion**: boot = typewriter (GSAP timeline, ~60ms/char, ends with blinking block caret); glow = soft `box-shadow` phosphor edge on the window only — the single sanctioned glow in the system.
- **Layout**: full-width within `max-w-4xl`; centered below hero headline.

### 5.2 Nav
- **Structure**: sticky top bar → brand (mono `~/engineering0x` + caret glyph) left, links right, CTA pill at end.
- **Variants**: desktop split (links inline), mobile (collapsed → simple sheet).
- **Spacing**: height `--space-16`; link gap `--space-8`; backdrop `--surface-primary` at 92% + `backdrop-blur` (only sanctioned blur — nav scrim, not glass cards).
- **States**: link default `--text-tertiary` → hover/active `--text-primary`; active page gets cyan underline offset; focus ring visible.
- **Accessibility**: full keyboard; skip-to-content link first tab stop; mobile sheet focus-trapped.
- **Motion**: underline slide-in on hover (transform only); sheet slides via transform.
- **Layout**: shell row; sticky with scroll owner = document.

### 5.3 Button
- **Structure**: `<button>`/`<Link>` with label.
- **Variants**: primary (fill `--accent-primary`, text `#04121A` — the one loud element), secondary (dark pill `--surface-elevated`, border mist, text `--text-primary`), ghost (text only, underline on hover).
- **Spacing**: pill 50px radius, `--space-4` horizontal / `--space-2` vertical padding; icon gap `--space-2`.
- **States**: default, hover (brightness/opacity shift — never dramatic), active (translateY 1px), focus (2px cyan ring offset), disabled (40% opacity, no pointer), loading (label → `…` with mono pulse), empty/error (not applicable to buttons — forms use Tag/input).
- **Accessibility**: min touch target 44px; contrast — primary cyan on dark ≈ 10:1.
- **Motion**: press = 100ms ease-out scale 0.98; no layout animation.
- **Layout**: cluster (inline-flex, gap `--space-3`).

### 5.4 BentoCard
- **Structure**: grid cell → optional inline image slot (grayscale, contrast-125), mono overline, H3 title, body/sm text, optional footer meta row.
- **Variants**: image-led (2×2), typography-led (2×1), metric-led (1×1 with mono figure).
- **Spacing**: padding `--space-6`; radius 12px; background `--surface-secondary` + `--surface-veil`; border mist.
- **States**: default; hover (inner media `scale-105` 700ms ease-out inside `overflow-hidden`, border → `rgba(226,226,226,0.5)`); focus (keyboard: 2px cyan ring); empty (never render a cell without content — grids are gapless by construction).
- **Accessibility**: cards are links or `article`; media has alt text.
- **Motion**: media scale on hover (transform only); entrance = 600ms fade+rise via GSAP stagger.
- **Layout**: bento grid primitive, `grid-flow-dense`, interlocking spans, zero dead cells.

### 5.5 Tag
- **Structure**: mono pill → dot + label.
- **Variants**: tech (dot `--accent-primary`), ai (dot `--accent-ink` — violet usage lives here), status (dot success/warning/error), neutral.
- **Spacing**: 6px radius, `--space-2` padding, gap `--space-1`.
- **States**: default; hover (bg veil); focus ring; disabled N/A.
- **Accessibility**: meaningful label text; dot is decorative.
- **Motion**: none.
- **Layout**: cluster.

### 5.6 PostCard
- **Structure**: article → overline (category + date), H3 title, body/sm excerpt, tag row, "read" link with mono arrow.
- **Variants**: featured (larger, spans 2 cols in list), standard.
- **Spacing**: `--space-6` padding, 12px radius, mist border.
- **States**: default; hover (title → `--accent-primary`, arrow slides 4px); focus ring; loading N/A (static SSG); empty (list never empty — archive falls back to "no posts yet" neutral card).
- **Accessibility**: whole card clickable via stretched link; date machine-readable.
- **Motion**: hover arrow slide (transform only); entrance stagger.
- **Layout**: stack of cards; featured variant spans wider.

### 5.7 SectionHeader
- **Structure**: overline label (mono, uppercase, `--text-tertiary`) → H2 → optional meta line.
- **Variants**: standard (left), centered (used once, manifesto).
- **Spacing**: `--space-6` below header block.
- **States**: N/A (static).
- **Accessibility**: header landmark; overline precedes heading in DOM order.
- **Motion**: overline + heading scrub-reveal (opacity 0.1 → 1, GSAP scrub — gpt-tasteskill).
- **Layout**: stack; narrow container (`max-w-2xl`) for manifestos.

### 5.8 CodeBlock (Shiki)
- **Structure**: `<pre>` + `<code>`, mono, horizontal scroll inside a `max-w` container (no page-level overflow).
- **Variants**: terminal frame (inside TerminalWindow), plain block.
- **Spacing**: `--space-6` padding, 12px radius, `--surface-elevated` bg, mist border.
- **States**: N/A (static build-time highlight); copy button (ghost, mono) with copied state → `--status-success`.
- **Accessibility**: `aria-label` with language; horizontal scroll reachable by keyboard; copy button labeled.
- **Motion**: copy feedback = 150ms opacity swap.
- **Layout**: scroll owner = the code block itself, not the page.

## 6. Motion & Interaction

### Timing

| Type | Duration | Easing | Usage |
|------|----------|--------|-------|
| Micro | 100–150ms | ease-out | Button press, tag hover, copy feedback |
| Standard | 200–300ms | ease-in-out | Nav underline, card border shift |
| Emphasis | 400–600ms | `cubic-bezier(0.16, 1, 0.3, 1)` | Hero entry, section reveals |
| Scroll-driven | tied to scroll | linear | Pinning, scrubbing reveals, parallax |
| Typewriter | ~60ms/char | linear | Boot sequence (single use) |
| Caret blink | 1s on/off | steps(2) | Terminal caret (single use) |

### Engine
- **GSAP (`@gsap/react` + `ScrollTrigger`) is the motion engine** — supersedes PLAN.md's Framer Motion note (Layer A mandate: real ScrollTrigger pinning/scrubbing/stacking). Framer Motion not installed.
- Mandated patterns (gpt-tasteskill): pinned section title left + gallery scrolls right; scrubbing word-reveal (opacity 0.1 → 1.0); card stacking on scroll; media `group-hover:scale-105 transition-transform duration-700 ease-out` inside `overflow-hidden`; image scale 0.8 → 1.0 into view, fade to 0.2 out.
- Only animate `transform` and `opacity`. Never layout properties.
- Scroll-triggered effects use ScrollTrigger (which observes scroll position); all entrance effects respect `prefers-reduced-motion`.
- Every interactive element has hover + active + focus states.
- No decorative ambient animation (glow/marquee/gradient drift) — motion only where content has a state change.

### Reduced Motion
`prefers-reduced-motion: reduce` → disable typewriter (render static), caret blink, scrub reveals (fade-in only), pinning, hover scaling. Content must be fully readable with zero animation.

## 7. Depth & Surface

### Strategy: borders-only (warp)
No shadows, no glassmorphism, no decorative gradients. Depth is communicated by:
- **Tonal shift**: `--surface-secondary` → `--surface-elevated` for rising layers.
- **Veil overlays**: `rgba(255,255,255,0.04)` on cards.
- **Semi-transparent borders**: `--border-default` (35%) for containment; `--border-subtle` (12%) for soft separation.

| Level | Treatment | Use |
|-------|-----------|-----|
| 0 (Flat) | `--surface-primary`, no border | Page canvas |
| 1 (Veil) | `+ --surface-veil` | Card surfaces |
| 2 (Border) | `+ 1px --border-default` | Containment, section separators |
| 3 (Glow) | `+ phosphor box-shadow`, **terminal window only** | The signature element — the single sanctioned glow |

## 8. Accessibility Constraints & Accepted Debt

### Constraints
- WCAG target **2.2 AA**: contrast floor 4.5:1 body / 3:1 large text. Verified: parchment `#FAF9F6` on `#0B0E14` ≈ 15:1; cyan `#22D3EE` on `#0B0E14` ≈ 10:1; tertiary `#868584` on `#0B0E14` ≈ 5.3:1 — all pass.
- Visible focus on every interactive element (2px cyan ring, offset).
- Full keyboard reachability; skip-to-content link first; focus-trapped mobile nav.
- `prefers-reduced-motion` respected (Section 6).
- Typewriter boot content: static text present in DOM; animation is progressive enhancement.
- Terminal scanline at ≤2% opacity, `pointer-events-none` — decorative, never over text.

### Accepted Debt
| Item | Location | Why accepted | Owner / Exit |
|------|----------|--------------|--------------|
| Mono micro 11px (terminal chrome only) | TerminalWindow | Denied to body text; chrome-only, non-essential info | Revisit if WCAG AAA required |
| `backdrop-blur` on sticky nav | Nav | Scrim legibility over scrolling content; single sanctioned blur | Revert to solid `--surface-primary` if perf > budget |
| Violet ink below 4.5:1 at 11px (tag dots are decorative, labels are `--text-tertiary`) | Tag (ai variant) | Dots are non-textual; labels carry information in compliant color | Keep dot ≥ 4px with adjacent label |

## Validation Checklist (per component)
- [ ] All colors from Section 2 tokens — no raw hex outside this file.
- [ ] Font sizes from Section 3 scale — no arbitrary sizes.
- [ ] Spacing intent maps to Section 4 tokens; browser mechanics stay raw.
- [ ] Interactive elements have default/hover/active/focus (+disabled/loading/empty where applicable).
- [ ] Depth matches Section 7 (borders-only; glow only on TerminalWindow).
- [ ] Component reused 2+ times → documented in Section 5.
- [ ] Motion follows Section 6 timing; reduced-motion verified.
- [ ] Survives content stress: empty, long label, unbroken string; one readable column at 375px, no horizontal scroll of primary content.
- [ ] Primitive showcase built + QA'd at 375/768/1280px before composing product screens.
