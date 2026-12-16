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

A personal lab bench in a dark server room — one workstation lit against the void. The page boots like the machine it documents: a CRT terminal window flickers to life and types the intro, then the site unfolds in calm, magazine-paced chapters. Warm parchment text on a cool near-black canvas keeps it readable and human (warp's lesson: warm text, not pure white, so the dark never feels cold). Blue temper (`#8DA6DB`, the family's colour for working tools) is reserved — it appears only where the machine is *alive*: the caret, links, focus, the primary action, status. The rest of the palette stays near-monochrome so the rare blue moments carry real signal. The site is Chapter V of the Glyphsmith family: the header carries the family lockup (gold S, wordmark, `CH. V · THE ENGINEERING`), the hero carries the chapter's opening line, and the page ends with the chapter handoff (IV ← → VI) and the hallmark footer with the story map.

The signature is **the bench log**: the booting terminal window (a family plate with three steel rivets, a mono title bar, typed commands with a blinking block caret, a faint scanline) that ends by printing `$ bench --log`, one line per project and post from `config.ts` with its heat pill, then `$ open glyphsmith.dev`. Everything else rests flat, separated by tonal shifts and semi-transparent borders (warp: borders, not shadows). Feels like: a senior engineer's clean workspace — dense with craft, generous with space, zero noise.

## 2. Color

This site is **Chapter V · The engineering** of the Glyphsmith family ("the bench"). Its colours come from the family kit, vendored at `site/public/glyphsmith/glyphsmith-family.css` (canonical source: the glyphsmith repo, `docs/family-kit/`; edit there and re-copy, never fork). `<html data-gs-site="dev">` selects this workshop's temper, **blue `#8DA6DB`**. The site tokens in `site/app/globals.css` map onto the family tokens; components reference the site tokens only.

### Palette

| Role | Token | Value | Usage |
|------|-------|-------|-------|
| Surface/primary | `--surface-primary` | `var(--gs-night)` `#141720` | Main background (the family night) |
| Surface/secondary | `--surface-secondary` | `var(--gs-night-2)` `#1B1F2A` | Plates (cards, panels, terminal) |
| Surface/elevated | `--surface-elevated` | `var(--gs-night-3)` `#262B38` | Mobile sheet, plate hover |
| Surface/veil | `--surface-veil` | `rgb(237 231 218 / .03)` | Hover wash on icon buttons |
| Text/primary | `--text-primary` | `var(--gs-ash)` `#EDE7DA` | Headlines, body |
| Text/secondary | `--text-secondary` | `var(--gs-ash-2)` (ash at .78) | Paragraphs, descriptions |
| Text/tertiary | `--text-tertiary` | `var(--gs-steel)` `#8A90A0` | Captions, labels; the floor for any text (5.6:1) |
| Border/default | `--border-default` | `rgb(237 231 218 / .22)` | Containment where a plate is not used |
| Border/subtle | `--border-subtle` | `var(--gs-hairline)` | Header rule, dividers |
| Accent/primary | `--accent-primary` | `var(--gs-t-blue)` `#8DA6DB` | The temper: links, caret, focus, kickers, hot buttons, stat figures |
| Accent/hover | `--accent-hover` | `#B4C6EC` | Hover of accent elements |
| Accent/ink | `--accent-ink` | `var(--gs-t-purple)` `#B98BC6` | Rare semantic ink (AI labels) |
| Status/success | `--status-success` | `var(--gs-t-blue)` | The availability dot |
| Status/warning | `--status-warning` | `#FF9A4A` | Cautions (heat orange) |
| Status/error | `--status-error` | `#F87171` | Errors |
| Grid/line | `--grid-line` | `rgb(141 166 219 / .06)` | Faint engineering grid behind the hero |
| Syntax/keyword | `--syntax-keyword` | `var(--gs-t-blue)` | Code: keywords |
| Syntax/number | `--syntax-number` | `var(--gs-hot)` `#FFC15A` | Code: numbers |
| Syntax/comment | `--syntax-comment` | `var(--gs-steel)` | Code: comments |

**Heat** (family vocabulary, the only way status is shown): `cold` (hollow steel), `heating` (orange, dashed, shimmer), `forged` (solid blue temper). `heatOf()` in `site/lib/heat.ts` maps status text to heat with the family regex. The gold S (`--gs-gold`) belongs to the hub and is used only for the glyph.

### Rules
- Surfaces are family plates (`.gs-plate`: night-2, chamfered corners, hairline). No rounded glass cards, no gradients, no glows except heat markers.
- The blue temper marks what is live or interactive; it is never decoration.
- Never introduce a colour outside the family tokens. Extend the kit first.
- Text contrast ≥ 4.5:1: `--gs-steel` is the lowest text colour allowed on night.

## 3. Typography

### Font Stack (family kit, self-hosted in `public/glyphsmith/fonts/`)
- **Display**: Chakra Petch 600/700 — every heading (h1–h3) and stat figure.
- **Body**: Inter 400/500/600.
- **Mono**: JetBrains Mono 400/500 — the wordmark, terminal, kickers, labels, dates, tags.
- No Google Fonts, no next/font. Only Chakra Petch 600 and Inter 400 are preloaded.

### Scale (family roles)

| Role | Size | Font | Usage |
|------|------|------|-------|
| Page title | `clamp(2.2rem, 1.4rem + 3vw, 3.6rem)` / 1.05 | Chakra Petch 700 | Hero h1 (one per page) |
| Section h2 | `clamp(1.6rem, 1.2rem + 1.4vw, 2.3rem)` / 1.1 | Chakra Petch 600 | Section headers |
| Item title | 1.12rem (1.25–1.5rem on desktop for posts and projects) / 1.3 | Chakra Petch 600 | Card titles |
| Stat figure | 2.2rem | Chakra Petch 700, blue | Bento metrics |
| Body | 1rem–1.0625rem / 1.7 | Inter 400 | Paragraphs |
| Small | .82rem | Inter 400 | Footer, handoff lines |
| Data label | .62–.68rem, uppercase, `.12–.16em` | JetBrains Mono 500 | Kickers, overlines, dates, pills |
| Terminal | .8rem (390px) – .875rem | JetBrains Mono 400 | The bench log |

### Rules
- No text under .6rem. Kickers carry real taxonomy (Work, About, Skills…).
- Headings wrapping 4+ lines are a failure; the hero is capped at 3 lines.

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
- **Structure**: `.gs-plate` → chrome bar (three 6px steel rivets, mono title `~/ann-naser-nabil — zsh`), body with mono content, the bench log (`.gs-pill` heat + name in ash + note in steel; no pill when no status is known), the `$ open glyphsmith.dev` link line, optional footer status line.
- **Variants**: boot (typed intro sequence), code (static syntax block), metric (live-ish status lines).
- **Spacing**: `--space-6` body padding (12px at 390px, where log notes wrap under the name); chrome height `--space-8`; chamfered plate corners.
- **States**: default; `is-typing` (caret blinks); focus-within (border → `--accent-primary`); reduced-motion (no caret blink, content revealed statically).
- **Accessibility**: content is real text (never image); caret is decorative (`aria-hidden`); scanline is `pointer-events-none` + 2% opacity so it never harms readability; typed text readable by AT (announce via `aria-live="polite"` only for the boot block, then static).
- **Motion**: boot = typewriter (GSAP timeline: commands type ~30ms/char, output and log lines print whole, ends with blinking block caret). No glow. Reduced motion prints everything at once.
- **Layout**: full-width within `max-w-4xl`; centered below hero headline.

### 5.2 Nav
- **Structure**: sticky top bar → brand (mono `~/engineering0x` + caret glyph) left, links right, CTA pill at end.
- **Variants**: desktop split (links inline), mobile (collapsed → simple sheet).
- **Spacing**: height `--space-16`; link gap `--space-8`; backdrop `--surface-primary` at 92% + `backdrop-blur` (only sanctioned blur — nav scrim, not glass cards).
- **States**: link default `--text-tertiary` → hover/active `--text-primary`; active page gets blue underline offset; focus ring visible.
- **Accessibility**: full keyboard; skip-to-content link first tab stop; mobile sheet focus-trapped.
- **Motion**: underline slide-in on hover (transform only); sheet slides via transform.
- **Layout**: shell row; sticky with scroll owner = document.

### 5.3 Button
- **Structure**: `<button>`/`<Link>` with label.
- **Variants**: primary = `.gs-btn--hot` (blue temper fill, night text — the one loud element), secondary = `.gs-btn--cold` (night plate, hairline), ghost (text only, underline on hover).
- **Spacing**: chamfered `--gs-cut` corners (no pill), 44px tall, 20px horizontal padding; icon gap `--space-2`.
- **States**: default, hover (brightness/opacity shift — never dramatic), active (translateY 1px), focus (2px blue ring, drawn inset on chamfered shapes), disabled (40% opacity, no pointer), loading (label → `…` with mono pulse), empty/error (not applicable to buttons — forms use Tag/input).
- **Accessibility**: min touch target 44px; contrast — night text on blue ≈ 7:1.
- **Motion**: press = 100ms ease-out scale 0.98; no layout animation.
- **Layout**: cluster (inline-flex, gap `--space-3`).

### 5.4 BentoCard
- **Structure**: `.gs-plate` grid cell → optional inline image slot (the lab-grid drawing in family colours), mono overline, H3 title, body text, optional footer meta row; metric cells show the figure in Chakra Petch 700 2.2rem blue.
- **Variants**: image-led (2×2), typography-led (2×1), metric-led (1×1 with mono figure).
- **Spacing**: padding `--space-6`; chamfered plate corners; background `--surface-secondary`; hairline.
- **States**: default; hover (inner media `scale-105` 700ms ease-out inside `overflow-hidden`, no border change); focus (keyboard: 2px blue ring); empty (never render a cell without content — grids are gapless by construction).
- **Accessibility**: cards are links or `article`; media has alt text.
- **Motion**: media scale on hover (transform only); entrance = armed rise (below-the-fold only, never hidden).
- **Layout**: bento grid primitive, `grid-flow-dense`, interlocking spans, zero dead cells.

### 5.5 Tag
- **Structure**: family wide stamp (`.gs-stamp--wide`, chamfered, blue label) for tech/ai/neutral; status tags on posts are heat pills (`.gs-pill`, heat from `heatOf()`); the hero availability badge is a mono label with a status dot.
- **Variants**: tech, ai, neutral (stamps), status (pill or availability badge).
- **Spacing**: stamp 28px tall, 12px horizontal padding.
- **States**: default; hover (bg veil); focus ring; disabled N/A.
- **Accessibility**: meaningful label text; dot is decorative.
- **Motion**: none.
- **Layout**: cluster.

### 5.6 PostCard
- **Structure**: article → overline (category + date), H3 title, body/sm excerpt, tag row, "read" link with mono arrow.
- **Variants**: featured (larger, spans 2 cols in list), standard.
- **Spacing**: `--space-6` padding, `.gs-plate` (chamfered corners, hairline; hover warms to the accent line).
- **States**: default; hover (title → `--accent-primary`, arrow slides 4px); focus ring; loading N/A (static SSG); empty (list never empty — archive falls back to "no posts yet" neutral card).
- **Accessibility**: whole card clickable via stretched link; date machine-readable.
- **Motion**: hover arrow slide (transform only); entrance stagger.
- **Layout**: stack of cards; featured variant spans wider.

### 5.7 SectionHeader
- **Structure**: overline label (mono, uppercase, blue) → H2 (Chakra Petch 600) → optional meta line.
- **Variants**: standard (left), centered (used once, manifesto).
- **Spacing**: `--space-6` below header block.
- **States**: N/A (static).
- **Accessibility**: header landmark; overline precedes heading in DOM order.
- **Motion**: armed rise (16px, once) only when below the fold at mount; never hidden by opacity (family rule 1.4.2 — the old 0.1-opacity scrub left the bento header at 10% in full-page captures).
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
- Mandated patterns (gpt-tasteskill): pinned section title left + gallery scrolls right; card stacking on scroll; media `group-hover:scale-105 transition-transform duration-700 ease-out` inside `overflow-hidden`; image scale 0.8 → 1.0 into view, fade to 0.2 out.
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
- WCAG target **2.2 AA**: contrast floor 4.5:1 body / 3:1 large text. Verified: ash `#EDE7DA` on `#141720` ≈ 14:1; blue `#8DA6DB` on `#141720` ≈ 7:1; steel `#8A90A0` on `#141720` ≈ 5.6:1 — all pass.
- Visible focus on every interactive element (2px blue ring, offset 3px).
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
