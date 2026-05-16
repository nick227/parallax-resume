# CSS Modularization Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Make the stylesheet **smaller and simpler**—fewer class names, no `__` BEM, short primitives (`media`, `card`, `panel`, `display`, `kicker`), semantic HTML + scoped child selectors. Split `src/input.css` only after the class system is lean.

**Architecture:** Consolidate classes **first** (see [lean consolidation guide](./2026-05-16-css-class-consolidation-candidates.md)), then split into a **small** set of CSS files grouped by primitive—not one file per old BEM block. `input.css` stays the Tailwind entry; `panel.css` holds most right-rail rules under `.panel …` descendants.

**Tech stack:** Tailwind CSS v4 (`@theme`, `@layer`, `@apply`), Vite + `@tailwindcss/vite`, panel HTML in `js/data/right-panels/*.js`.

---

## Current state

| Region | Approx lines | Key classes |
|--------|--------------|-------------|
| `@theme` tokens | 7–26 | fonts, 6 colors, welcome vars |
| `@layer base` | 28–39 | heading reset |
| Global `@keyframes` | 41–61 | `fadeInLeft`, `fadeInUp` (unused) |
| Layout / header / a11y | 65–149 | `.layout`, `.site-header*`, `.skip-link` |
| Welcome menu | 151–814 | `.welcome`, 14× stagger `nth-child` |
| Home hero | 202–771 | `.layout-home*`, `.home-fade*` |
| Character | 282–611 | `.character-*`, inline keyframes |
| Welcome layout | 816–914 | panels, backdrop, autoplay |
| Content panel system | 973–1341 | `.content-panel*`, cards, tone overrides |
| Rail-specific | 1343–1996 | employment, tech, about, art, forms, ai-toolkit |
| Parallax | 1998–2114 | `.parallax-scene*` |

**Breakpoints to centralize:** `760px` (×2), `560px`, `980px`, `520px`, `640px`.

**Coupling:** Classes are in `index.html`, `js/data/right-panels/*.js`, `js/character-navigator/character-render.js`, `js/parallax/parallax-scenes-renderer.js`.

---

## Target folder structure (lean — ~10 files)

```
src/
  input.css
  css/
    tokens.css       # @theme, breakpoints, motion durations
    base.css         # reset, skip-link, sr-only
    type.css         # display, kicker, lead, muted, meta
    primitives.css   # media, card, surface, hero, timeline, pill, grid
    panel.css        # .panel and all scoped descendants (largest file)
    home.css
    welcome.css
    character.css
    site-header.css
    theme-light.css  # [data-tone="light"] overrides, one place
    motion.css       # @keyframes, reduced-motion, welcome stagger
```

No per-rail CSS files (`employment.css`, `tech.css`, …)—rail differences are markup modifiers (`.hero.tech`, `.card.wide`) not new class families.

**Entry pattern:**

```css
@import "tailwindcss";
@source "../index.html";
@source "../js/**/*.js";

@import "./css/tokens/theme.css";
/* ... */

@layer components {
  @import "./css/layout/shell.css";
  /* ordered partials */
}

@import "./css/themes/welcome-tone-light.css";
@import "./css/animations/reduced-motion.css";
```

---

## Phased execution

**Order matters:** consolidate classes before splitting files.

### Phase 0 — Baseline

1. `npm run build` + `npm run build:css`; record output size.
2. Visual baseline: home, welcome, character, employment/tech/art panels, parallax.
3. **Commit:** `chore: css refactor baseline`.

### Phase 1 — Primitives + scoped `.panel` (CSS only, parallel selectors)

1. Add `type.css` + `primitives.css` + `.panel …` rules **alongside** legacy selectors (temporary duplication).
2. Delete dead rules: `fadeInUp`, `employment-hero*`, `forms-figure*`.
3. **Commit:** `refactor(css): add lean panel primitives`.

### Phase 2 — Migrate panel HTML (lean markup)

Migrate `js/data/right-panels/*.js` one panel at a time to vocabulary in consolidation guide. Remove legacy classes as each panel is verified.

**Commit per panel or batch:** `refactor(panels): lean markup for leadership`, etc.

### Phase 3 — Remove legacy CSS + welcome/home/header

1. Delete all `content-panel__*`, `tech-*`, `about-*`, `employment-timeline__*`, `ai-toolkit*` selectors.
2. Apply same collapse to `index.html`, welcome, home, character where agreed.
3. Consolidate light tone to `[data-tone="light"]` + `theme-light.css`.
4. **Commit:** `refactor(css): remove legacy bem selectors`.

### Phase 4 — Split `input.css` into ~10 lean files

Move-only using **new** class names. No per-rail files.

**Commit:** `refactor(css): split stylesheet into lean partials`.

---

## Verification (every phase)

```powershell
npm run build
npm run build:css
(Get-Item css/tailwind.css).Length
```

Smoke: header shrink, welcome stagger/hover/tone, home scroll fades, character actions/sprite/mobile, employment timeline, tech bento 520px, art grid 640px, parallax enter, `prefers-reduced-motion`.

---

## Risks

| Risk | Mitigation |
|------|------------|
| Tailwind not scanning partials | Keep `@source` only on `input.css` |
| Cascade order | Document import order; tone overrides last |
| `@apply` in partials | Import inside `@layer components` |
| Panel HTML drift | Grep `class="` before renames |

---

## Suggested commits

1. `chore: css refactor baseline`
2. `refactor(css): add lean primitives and panel scope`
3. `refactor(panels): migrate * panels to lean markup` (one or more commits)
4. `refactor(css): remove legacy bem selectors`
5. `refactor(css): collapse welcome/home/header classes`
6. `refactor(css): split into lean partials`

---

## Execution options

**1. Subagent-driven (this session)** — phase-by-phase with verification between commits.

**2. Parallel session** — new session with `executing-plans` skill.

Do **not** rename classes and split files in the same commit.
