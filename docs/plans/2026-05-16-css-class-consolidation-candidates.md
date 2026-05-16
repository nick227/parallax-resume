# Lean CSS Class System — Consolidation Guide

**Goal:** Fewer class names, less CSS, easier to read. Not “perfect architecture”—a **small vocabulary** of short primitives, semantic HTML, and scoped child selectors.

**Non-goals:** Heavy BEM (`block__element`), long prefixed names (`ui-media__caption`), or one-class-per-style-spreadsheet.

---

## Principles

1. **One or two words per class** — `media`, `card`, `surface`, `hero`, `timeline`, `pill`, `display`, `kicker`, `muted`.
2. **Modifiers only when behavior/theme differs** — `tech`, `active`, `wide`, `danger` (sparse).
3. **Semantic HTML carries structure** — `figure`, `figcaption`, `header`, `h2`, `ol`, `li`; style with `.panel figure`, `.timeline li`, not `figure__cap`.
4. **Scope with a parent** — Right-rail content lives under `.panel`; welcome under `.welcome`; home under `.home`. Primitives are defined once inside that scope.
5. **Collapse, don’t rename** — If two rules differ only by margin, use one rule + context. Delete dead CSS first.
6. **Typography is a small set of utility words** — `display`, `kicker`, `lead`, `muted`, `meta` (not `content-panel__hook`).

---

## Vocabulary (full list)

Everything new should come from this table. If it isn’t here, justify it.

| Class | Role |
|-------|------|
| **Layout** | |
| `layout` | Full-viewport section shell (existing) |
| `home` | Resume hero block (replaces `layout-home` + children) |
| `welcome` | Topic menu + 3-column area |
| `panel` | Right-rail portfolio content root (replaces `content-panel`) |
| `index` | Left-rail chapter label (replaces `decor-panel`) |
| **Primitives** | |
| `media` | Bordered figure / video / embed frame |
| `card` | Clickable or static tile (repos, demos, bento chips) |
| `surface` | Glass panel (beats, timeline body, generic box) |
| `hero` | Top rail banner (tech stack, optional employment) |
| `timeline` | Employment `ol` |
| `pills` | Row wrapper for tags |
| `pill` | Single tag chip |
| `grid` | Responsive card/media grid (modifiers: `wide`, `bento`) |
| **Type** | |
| `display` | Large display heading |
| `kicker` | Small uppercase label |
| `lead` | Intro paragraph under title |
| `muted` | Secondary body copy |
| `meta` | Dates, captions, card footnotes |
| **State / modifier** | |
| `active` | Welcome menu selection |
| `idle` | Hidden welcome side panel |
| `tech` | Hero variant (`.hero.tech`) |
| `wide` | Full-width grid/card span |
| `danger` | Accent strip (tech Angular row) |
| `fade` | Home scroll opacity (replaces `home-fade--*`) |
| **Keep (feature areas, hyphen ok, no `__`)** | |
| `site-header`, `character-stage`, `character-avatar`, … | Character + header are isolated; flatten `__` to extra classes or descendants where cheap |

---

## Scoping model

```css
/* Right rail — one root, descendants do the work */
.panel { /* shell: padding, color, font stack */ }
.panel h2.display { }
.panel p.lead { }
.panel p.muted { }
.panel ul.blocks { }          /* beat list */
.panel li.surface { }         /* each beat */
.panel li.surface h3 { }      /* was beat-title */
.panel li.surface p { }       /* was beat-body */
.panel li.surface ul { }      /* nested list */

.panel .media { }
.panel .media img { }
.panel .media figcaption { }  /* was visual-caption, art-embed__cap */

.panel .hero { }
.panel .hero.tech { }         /* modifier */

.panel .timeline { }
.panel .timeline li { }
.panel .timeline .dot { }     /* or ::before on li */

.panel .pills { }
.panel .pill { }

.panel .grid { }
.panel .card { }
```

Light tone: `[data-tone="light"] .panel .surface { }` — one attribute, not 29 scattered `:root[data-welcome-tone="light"]` prefixes (consolidated in one theme file).

---

## Markup collapse examples

### Panel intro + beats (most rails)

**Before** (12+ classes on one rail):

```html
<section class="content-panel content-panel--leadership">
  <header class="content-panel__intro">
    <h2 class="content-panel__hook">Team leadership</h2>
    <p class="content-panel__tagline">...</p>
    <p class="content-panel__intro-note">...</p>
  </header>
  <ul class="content-panel__beats">
    <li class="content-panel__beat">
      <span class="content-panel__beat-title">Ran scrum</span>
      <span class="content-panel__beat-body">...</span>
    </li>
  </ul>
</section>
```

**After** (3 classes + semantics):

```html
<section class="panel">
  <header>
    <h2 class="display">Team leadership</h2>
    <p class="lead">...</p>
    <p class="muted">...</p>
  </header>
  <ul class="blocks">
    <li class="surface">
      <h3>Ran scrum</h3>
      <p>...</p>
    </li>
  </ul>
</section>
```

Remove: `content-panel--*` modifiers with no CSS (leadership, system, ai, …). Keep `panel tech` only if layout differs.

---

### Media (system, art, about video)

**Before:**

```html
<figure class="content-panel__visual">...</figure>
<figure class="art-embed">
  <figcaption class="art-embed__cap">...</figcaption>
  <motion class="art-embed__frame"><iframe></iframe></div>
</figure>
```

**After:**

```html
<figure class="media">
  <img src="..." alt="">
</figure>

<figure class="media">
  <figcaption class="kicker">Video sample A</figcaption>
  <div class="frame"><iframe></iframe></motion>
</figure>
```

CSS: `.panel .media`, `.panel .media figcaption`, `.panel .media .frame` (aspect-ratio 16/9). Delete: `forms-figure*`, duplicate caption classes (~130 lines).

---

### Pills (ai, tech, engineering, creativity)

**Before:** `ai-toolkit` / `ai-toolkit__chip`

**After:**

```html
<div class="pills" aria-label="...">
  <span class="pill">React</span>
</div>
```

---

### Employment timeline

**Before:** 8 class names per row

**After:**

```html
<ol class="timeline">
  <li style="--accent: #0d9488">
    <span class="dot" aria-hidden="true"></span>
    <motion class="surface">
      <div class="row">
        <span class="display">...</span>
        <span class="meta">Sep 2020 – Mar 2025</span>
      </div>
      <p class="lead">...</p>
      <p class="muted">Keywords: ...</p>
    </motion>
  </li>
</ol>
```

CSS: `.panel .timeline li`, `.panel .timeline .dot { border-color: var(--accent) }`. Delete: 8× `nth-child` node color rules + light overrides (~70 lines).

Delete: `.employment-hero*` (no HTML in `employment.js`).

---

### Tech rail

**Before:** `tech-hero`, `tech-hero__*`, `tech-bento`, `tech-chip`, `tech-chip--prisma`, `tech-strip`, …

**After:**

```html
<section class="panel tech">
  <motion class="hero tech">
    <p class="kicker">Application stack</p>
    <p class="display">Prisma · MySQL · React · Railway</p>
    <p class="muted">...</p>
  </motion>
  <div class="pills">...</motion>
  <header>...</header>
  <motion class="grid bento">
    <article class="card" data-accent="indigo">...</article>
    <article class="card wide danger">...</article>
  </motion>
</section>
```

Delete: `tech-chip--prisma|mysql|react|railway` → `data-accent` or `--accent` (~30 lines). Merge `tech-strip` into `.card.wide.danger`.

---

### Repo / demo cards (`personal.js`)

**Before:** `content-card content-card repo-card repo-card--typescript` + 4 sub-elements

**After:**

```html
<div class="grid">
  <a class="card" data-lang="typescript" href="...">
    <span class="kicker">Public repository</span>
    <strong class="display">shop-shop</strong>
    <span class="meta">TypeScript</span>
    <span class="muted">Updated yesterday</span>
  </a>
</div>
```

CSS: `.panel .card`, `.panel .card .kicker`, `.panel .card[data-lang="typescript"] { --accent: ... }`. Drop `repo-card`, `content-card__*`, unused `content-card-grid--repos`.

---

### About rail

**Before:** `about-header`, `about-header__name`, `about-section__title`, …

**After:**

```html
<section class="panel">
  <header>
    <h1 class="display">Nick Rios</h1>
    <p class="muted">Principal Engineer</p>
  </header>
  <p class="lead">...</p>
  <figure class="media">...</figure>
  <section>
    <h2 class="display">What I do</h2>
    <p class="muted">...</p>
  </section>
</section>
```

Scoped: `.panel section + section` for gap; no `about-section` classes.

---

### Welcome area

| Before | After |
|--------|-------|
| `left-panel`, `right-panel`, `center-panel` | `aside.side`, `main.menu`, `aside.side` — or `welcome-side`, `welcome-menu` |
| `welcome-panel--idle` | `idle` on side |
| `decor-panel` | `index` |
| `welcome li` + 14 nth-child delays | `welcome-menu li` + `--i` custom property from JS |
| `welcome li.small` | `welcome-menu li.compact` |

---

### Home hero

| Before | After |
|--------|-------|
| `layout-home`, `layout-home__inner`, `layout-home__badge`, … | `section.home` + semantic children |
| `home-fade home-fade--slow` | `fade` (JS sets `--fade` on `.home` or per element) |
| `layout-home__signal--nick` | `.signal` + modifier if needed |

---

### Header

| Before | After |
|--------|-------|
| `site-header__text` | `.site-header .display` or single class `header-title` |

---

### Character (lower priority)

Keep `character-*` block names but remove `__` where easy: `character-output__message` → `.character-output p` or `.character-output .display`.

---

## Master mapping (delete → replace)

| Remove | Replace with |
|--------|----------------|
| `content-panel`, `content-panel--*` | `panel` (+ optional `tech` modifier) |
| `content-panel__intro` | `<header>` (no class) |
| `content-panel__hook` | `h2.display` |
| `content-panel__tagline` | `p.lead` |
| `content-panel__intro-note` | `p.muted` |
| `content-panel__beats` | `ul.blocks` |
| `content-panel__beat` | `li.surface` |
| `content-panel__beat-title` | `h3` (no class) |
| `content-panel__beat-body` | `p` (no class) |
| `content-panel__beat-list` | `ul` inside `li` (no class) |
| `content-panel__visual`, `art-embed`, `forms-figure` | `figure.media` |
| `content-panel__visual-caption`, `art-embed__cap`, `forms-figure__caption` | `figcaption` (+ optional `kicker`) |
| `art-embed__frame`, `about-video` | `.media .frame` or `figure.media iframe` |
| `content-card`, `content-card__*` | `a.card` / `article.card` + type classes on children |
| `content-card-grid` | `motion.grid` |
| `repo-card`, `repo-card--*` | `data-lang` on `.card` |
| `ai-toolkit`, `ai-toolkit__chip` | `pills`, `pill` |
| `employment-timeline*` | `timeline` + descendants |
| `employment-hero*` | **delete** (dead CSS) |
| `tech-hero*`, `tech-chip*`, `tech-bento`, `tech-strip*` | `hero tech`, `card`, `grid bento`, `card wide danger` |
| `about-*` | semantic tags under `.panel` |
| `decor-panel` | `index` |
| `company-logo` | keep or `logo` (single word) |
| `fadeInUp` keyframes | **delete** |

---

## CSS file split (aligned with lean goal)

Keep the modularization plan, but **fewer files, grouped by primitive**—not one file per old BEM block:

```
src/css/
  tokens.css          # @theme + breakpoints + motion vars
  base.css            # reset, a11y
  type.css            # .display, .kicker, .lead, .muted, .meta
  primitives.css      # .media, .card, .surface, .hero, .timeline, .pill, .grid
  panel.css           # .panel { } and all scoped descendants
  home.css
  welcome.css
  character.css
  site-header.css
  theme-light.css     # all light-tone overrides in one place
  motion.css          # keyframes + reduced-motion
```

`panel.css` should be the largest read—one place to understand rail UI.

---

## Execution order

1. **Delete dead CSS** — `fadeInUp`, `employment-hero*`, `forms-figure*`, unused `content-panel--*` awareness.
2. **Add primitives + `.panel` scope** in CSS (parallel to old classes).
3. **Migrate panel JS templates** one file at a time (leadership → system → …).
4. **Remove old selectors** from CSS when no references remain.
5. **Split `input.css`** into the lean file list above (move-only, already using new names).
6. **Home, welcome, header, character** — same pattern: scope + fewer classes.
7. **Parallax** — align with current `index.html` (`parallax-up`); drop unused `parallax-scene*` if engine changed.

---

## Class count target (right-rail panels)

| | Before (typical panel) | After |
|--|------------------------|-------|
| Section root | 2 (`content-panel`, `--modifier`) | 1 (`panel`) |
| Intro block | 5 classes | 0–2 (`display`, `lead`, `muted`) |
| One beat | 4 classes | 1 (`surface`) |
| **Example leadership panel** | ~25 class attributes | ~8 |

---

## Decision checklist

- [ ] Approve vocabulary list (add/remove words)
- [ ] `panel` as right-rail root (vs keep `content-panel`)
- [ ] Beats: `h3` + `p` vs `strong` + `span` for titles
- [ ] Timeline accent: inline `--accent` vs `data-accent`
- [ ] Card accent: `data-lang` vs inline `--accent` (demos already use inline)
- [ ] Character block: flatten now or later
- [ ] Parallax: confirm `parallax-scene` vs `parallax-up` source of truth

---

## Estimated CSS reduction

| Action | Lines (approx) |
|--------|----------------|
| Dead code removal | 230–280 |
| Merge media/caption/figure rules | 100–140 |
| Panel beats → scoped `li.surface` | 80–120 |
| Timeline nth-child → `--accent` | 70 |
| tech-chip modifiers → `data-accent` | 30 |
| Welcome stagger nth-child | 42 |
| Tone overrides consolidated | 40–60 (less duplication) |
| Typography merge (`display`, `kicker`, …) | 150–200 |
| **Total** | **~750–950 lines** |

Markup gets leaner in parallel—not a side effect.
