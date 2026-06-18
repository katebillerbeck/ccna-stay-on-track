# Project Context — CCNA "Stay on Track" Marketo Landing Page

> **Purpose of this file:** A portable, always-current snapshot of the whole
> project. If you need to continue in a new chat, onboard a teammate, or hand
> off, START HERE. Update it as decisions/状态 change.

**Last updated:** 2026-06-18
**Current version:** head-styles v0.8 · page-body v0.11 — page structurally complete
**Owner:** Kate Billerbeck (Digital Marketing Specialist)

---

## 1. What this project is

A high-fidelity **Adobe Marketo Engage** landing page + form for the
**Learn with Cisco / CCNA** campaign ("Stay on track for CCNA success"),
built from a Figma design using **Cisco MUSE** design tokens.

- **Design target:** 1440 canvas, desktop-first (single stack < 960px).
- **Division of labor:** Kate does ALL design/layout/code work upfront, then
  hands a clean, documented package to a **Marketo builder** who does the
  actual platform build. → Clean docs are a hard requirement, not a nicety.

---

## 2. Critical architecture principle (read before coding)

Marketo has **NO build step, NO bundler, NO framework.** The final LP is:
- **One HTML document** (head + body), pasted into Marketo, PLUS
- A **form built separately** in Marketo's Form editor (NOT hand-coded).

Our `src/` files are a **developer-side convenience**, mapped into Marketo by
copy/paste — they are NOT compiled or combined by a tool for production.

> ⚠️ Do NOT architect this like a modern web app (React/Vite/Tailwind/app-dir).
> That approach does not survive Marketo's render pipeline. A prior Figma Make
> attempt failed for exactly this reason (over-engineered output). Vanilla
> HTML + one hand-written CSS block using MUSE CSS custom properties is the
> correct, intentional approach.

**Exception:** the `preview/` folder DOES use Node — but ONLY to assemble the
`src/` fragments into a viewable page locally. That is NOT a Marketo build step
and is NOT handed off.

---

## 3. File map

| File | Role | Handed off? |
|------|------|-------------|
| `src/head-font.html`   | LP `<head>` — Google Fonts (Inter 400/500/600) | ✅ |
| `src/head-styles.html` | LP `<head>` — single `<style>`: tokens, 5 color modes, form overrides, layout | ✅ |
| `src/page-body.html`   | LP `<body>` — one comment-sectioned file (hero + timeline) | ✅ |
| `assets/`              | Source images for Marketo Design Studio upload | ✅ |
| `docs/implementation-notes.md` | HOW to build in Marketo (paste locations, form setup, pitfalls) | ✅ |
| `docs/tokens-reference.md`     | Token lookup tables (type, radii, 5 color modes, campaign accent) + JSON usage notes | ✅ |
| `docs/tokens.json`             | All tokens, **W3C DTCG** format (Style Dictionary / Tokens Studio DTCG mode) | ✅ |
| `docs/tokens.studio.json`     | All tokens, **Tokens Studio legacy** format — imports to Figma variables (generated, do not hand-edit) | ✅ |
| `tools/build-tokens-studio.js` | Regenerates `tokens.studio.json` from `tokens.json` (`npm run tokens:studio`) | ❌ local only |
| `docs/project-context.md`      | THIS FILE — portable project snapshot | ✅ |
| `README.md`            | Overview + local preview workflow | ✅ |
| `preview/build-preview.js` | Node script: assembles src/ → preview/index.html | ❌ local only |
| `preview/index.html`   | Auto-generated preview (DO NOT EDIT/HAND OFF) | ❌ local only |
| `package.json`         | npm scripts (`dev`/`build`) for preview | ❌ local only |
| `.gitignore`           | Excludes OS files, secrets, `preview/` | n/a |

---

## 4. Design tokens & key specs (MUSE)

- **Font:** Inter — Regular (400), Medium (500), Semibold (600).
- **Theming:** CSS custom properties scoped to mode classes:
  `.muse-light`, `.muse-dark`, `.muse-gray`, `.muse-contrast-light`, `.muse-contrast-dark`.
- **Variable naming convention (IMPORTANT):** production uses the FULL prefixed
  names — `--muse-color-surface`, `--muse-color-text`, `--muse-color-text-subtle`,
  `--muse-color-accent`, etc. (NOT short `--surface`/`--text`.) Keep all new CSS
  on this convention.

### Font-size scale (⚠️ verify against Figma — see §7)
| Token | Size | | Token | Size |
|-------|------|-|-------|------|
| `--muse-font-size-10` | 12px | | `--muse-font-size-80` | 32px |
| `-20` | 14px | | `-90` | 36px |
| `-30` | 16px | | `-100` | 40px |
| `-40` | 18px | | `-110` | 48px |
| `-50` | 20px | | `-120` | **60px** |
| `-60` | 24px | | `-130` | 76px |
| `-70` | 28px | | | |

> 🔴 NOTE: 60px = `--muse-font-size-120` (NOT -110, which is 48px). Earlier
> drafts mis-mapped this. Hero title currently uses `-130` (76px).

### Radii
`radius/0`=0 · `/10`=2 · `/20`=4 · `/30`=8 · `/40`=12 · `/50`=16 · `/60`=20 · `circle`=100px.
- Inputs: `radius/30` (8px) · Form card: `radius/50` (16px) · Button: `radius/circle`.

### Campaign accent (off-palette, approved)
- `--muse-campaign-accent: #02C8FF` — bright blue. APPROVED for this campaign
  only, NOT a core MUSE token. Page-wide `:root` scope. Used for timeline
  circles + connector line. Distinct from `--muse-color-accent` (#0A60FF).
- `--muse-color-surface-card-royal: #1869FF` — brighter "royal" blue, off-palette.
  Used by the form submit button only.

### Layout convention — content max-width (NOT in Figma!)
- Every full-bleed section keeps its background edge-to-edge but caps its **inner
  content** at `--lp-content-max` (**1200px** = 1440 canvas − 2×120 padding) and
  centers it. **Above 1440px the content stays anchored and the side padding
  grows** — sections do NOT spread their elements apart.
- ⚠️ This is a **code-only** convention — Figma is a fixed 1440 canvas and won't
  show it. When re-building/refreshing any section from Figma, KEEP the max-width
  cap + centering. Don't revert to full-width-with-fixed-padding.
- Applied via `--lp-content-max` on `.lp-page__inner`, `.timeline__inner`,
  `.callout__card`, `.section-grid`. Finish strong card (792px) is already
  centered. All section side padding unified to 120px.

---

## 5. What's been built (by section)

### Hero (DONE, structural + styled)
- Classes: `.lp-page.muse-dark` wrapper → `.lp-hero` (left) + `.lp-form` (right).
- Dark surface (#07182D), white text, blue (#0A60FF) checkmarks, 3 benefit items.
- Form card: `.lp-form__card`, white (`.muse-light`), radius/50, drop shadow
  `0 4px 20px rgba(0,0,0,0.05)`.
- "Read terms and conditions ›" link lives in LP HTML (not the form).
- NOTE: hero uses the `.lp-*` class system (v0.3), NOT the `.hero__*` system
  from some intermediate drafts. `.lp-*` is the source of truth.

### Marketo form overrides (DONE — refined 2026-06-18)
- `.mktoForm` rules with `!important` to beat Marketo's injected inline styles.
- Custom checkbox, custom select chevron (SVG data-URI), pill submit button.
- 7 fields + consent (built in Marketo UI, not coded). Placeholder ID `mktoForm_1234`.
- Specs (refined Figma): labels 14px/`-20` subtle, mb 8; inputs border
  `--muse-color-border-interactive`, pad 10/12, radius 8; field gap 8px; submit
  button = `--muse-color-surface-card-royal` (#1869FF), pad 10/20, pill, 16px.
- Form card (`.lp-form__card`): white, **12px radius, 1px border, shadow
  `0 4px 20px rgba(0,0,0,.05)`, padding 32**.
- The preview `.mock-form` CSS (in build-preview.js) mirrors these — keep in sync.

### Timeline "Reaching CCNA is closer than you think" (DONE — refined 2026-06-18)
- `.timeline` section, white (`.muse-light`), centered head + subhead.
- Heading 32px/`-80` medium; subhead 16px/`-30`. 4 stages, titles 20px/`-50`
  **semibold**, blurbs 16px/`-30`. 4-col → 2×2 → 1-up responsive.
- Stage icon = single **80px PNG** with the cyan circle baked in (no CSS circle):
  `assets/icons/timeline/bright/timeline-{study,practice,schedule,pass}.png`.
  (Other variants exist: timeline/dark, timeline/outline.)
- Connector line: 1px **light-gray** (`--muse-color-border`) at the 80px icon
  center. // TODO: icons → Marketo Design Studio URLs.

### Callout "CCNA Prep is packed with resources" (DONE — 2026-06-18)
- `.callout` section, white (`.muse-light`), padding 64/120.
- `.callout__card`: gray (`--muse-color-surface-raised` #F2F5F7), radius/50, padding 48.
- Left `.callout__label` "CCNA Prep" (32px/`-80` medium, 258px col) | 1px vertical
  divider (`--muse-color-border`) | right `.callout__content` (title 20px/`-50`,
  body 16px/`-30`, "Register today ›" `.callout__cta` accent text-button).
- Responsive <900px: card stacks, divider flips to a top border.
- NOTE: design copy reads "and its free!" (typo); built as "and it's free!".
  `.callout__cta` href is a `// TODO` placeholder.

### Resource card component (DONE — 2026-06-18)
- `.card` + `.card--outline` (transparent) / `.card--fill-light` (surface fill).
  Mode-driven: text/border/accent are semantic tokens, so a card inherits its
  section's `.muse-{mode}`. Parts: `.card__icon` (48px), `__title` (20/-50),
  `__body` (16/-30), `__cta` (accent "… ›"). CTA uses `--muse-color-accent`
  (#0A60FF both modes) to match Figma's pinned Cisco-blue link.

### Free resources "Advance and enhance your learning…" (DONE — 2026-06-18)
- `.section-band.muse-dark` (surface #07182D) + `.section-head` + `.section-grid`
  (3-col). 6 outline cards (Exam topics, Videos, Cisco U. tutorials, Podcasts,
  Community discussions, CML Free).
- Icons: gradient **SVGs** (48×48) in `assets/icons/resources/gradient/gradient-*.svg`
  (gradient-exam-topics, -videos, -tutorials, -podcasts, -discussions, -CML).
  Card icon box is 48px. // TODO: upload to Marketo Design Studio + swap URLs.
  All card hrefs are TODO. (Other icon variants exist under icons/resources/
  {black,dark,filled} for the planned alt version.)
- Card titles are **semibold** (text-style-50-semibold) — shared `.card__title`,
  so both Free resources and Exam day cards.

### Be your best on exam day (DONE — 2026-06-18)
- `.section-band.muse-light` + `.section-grid`. 3 fill-light cards (no icons):
  Cisco Exam Safeguard, Cisco U. CCNA Learning Path, CCNA practice exam.

### Top nav "CLN main nav" (DONE — 2026-06-18)
- `.cln-nav.muse-light`: white bar, 1px bottom border, logo only (links group is
  hidden in Figma). Logo `learn-with-cisco-logo.png` (112px, dark navy), 48px
  left padding. // TODO: swap logo to Marketo Design Studio URL.

### Finish strong final CTA "Text overlay box" (DONE — 2026-06-18)
- `.finish.muse-light`: full-bleed `finish-strong.png` bg (cover) + centered
  792px white card (`.finish__card`, shadow, radius/40). Title 40px/`-100` medium,
  body 16px/`-30`, filled pill button (`.btn-filled` — reusable) "Keep going".
- Figma has an optional "Pretitle" eyebrow slot above the title (placeholder);
  left commented-out in markup. // TODO: bg image URL + button href.

### Page status
- **Structurally complete top-to-bottom** (nav → hero+form → timeline → callout →
  free resources → exam day → finish strong). Remaining = handoff TODOs:
  Marketo asset URLs, real hrefs, build the form in Marketo UI + swap Form ID.

---

## 6. Local preview workflow

1. `node -v` (need Node; zero dependencies otherwise).
2. VS Code + **Live Server** extension.
3. `assets/` must contain: `Dark Gradient 1.png`, `check.png`, logo,
   `study/practice/schedule/pass.png`.
4. Run `npm run dev` (watch mode) → edit `src/` → preview/index.html rebuilds →
   Live Server auto-reloads. Open `preview/index.html` with Live Server once.
- Builder swaps Marketo `// TODO` asset URLs → local `../assets/` paths and
  injects a MOCK form (`.mock-*`, not `.mktoForm`) for layout only.

---

## 7. OPEN ITEMS / IN-PROGRESS (keep current!)

### ✅ Resolved 2026-06-18 (via Figma Dev Mode MCP — ground-truth tokens)
Connected the **local Figma Dev Mode MCP server** (`figma-local`) and pulled
exact `get_variable_defs` / `get_design_context` for the hero (`163:920`) and
timeline (`164:881`). Corrected the built CSS to match the design file:
- **Hero title:** was 76px/`-130` semibold → now **60px/`-120`, medium 500**.
- **Hero intro + benefit title/body:** was 18px/`-40` → now **16px/`-30`** (titles stay semibold).
- **Timeline heading:** was 48px/`-110` semibold ("match hero" guess, disproven)
  → now **36px/`-90`, medium 500**.
- **Stage title:** weight was semibold → now **regular 400** (size 20/`-50` unchanged).
- **🔴 Token-name bug:** the timeline block used short names (`--surface`,
  `--text`, `--text-subtle`) that don't exist → colors silently fell back to
  browser defaults. Converted all to full `--muse-color-*` names per §4. Per
  Figma, timeline subhead + stage body use full `--muse-color-text` (NOT subtle).
- **Hero gradient restored:** `.lp-page` `background-image: url('Dark Gradient 1.png')`
  (no-repeat, bottom center, 120%) + Marketo `// TODO` swap. The earlier
  "padding struck-through" symptom is gone — `.lp-page { padding: 64px; }` is valid
  (font-family now lives in its own base rule, so no missing-semicolon merge).
  → ⬜ Still verify gradient `background-size`/`position` on the live Marketo render.

### ✅ Just resolved
- **Hero font was rendering serif** → fixed by adding a base font rule:
  `body, .lp-page, .timeline { font-family: var(--muse-font-family-default); }`
  (Hero elements never declared font-family; only the form forced it.)
  Confirmed via Computed → font-family = Inter. KEEP this rule in handoff
  (correct production behavior, not just a preview patch).

### ⬜ Pending tasks
- [x] Fix `.lp-page` padding + restore gradient background image. *(2026-06-18)*
- [x] Confirm `stage__title` / `lp-form__title` font-size tokens vs Figma. *(stage→regular 400; form title→20px/`-50`)*
- [x] Confirm hero title intended size — Figma = **60px / `-120` / medium**, not 76px. *(2026-06-18)*
- [ ] Verify gradient `background-size` / `position` on the live Marketo render.
- [ ] Build form in Marketo UI (7 fields + consent); swap real Form ID.
- [ ] Replace placeholder asset paths → Marketo Design Studio URLs.
- [ ] Tune gradient `background-size`/`position` on live render.
- [ ] Build any lower/footer sections (TBD).

---

## 8. Marketo pitfalls (quick reference — full detail in implementation-notes.md)

1. Marketo injects inline styles on form elements → use `!important` on `.mktoForm`.
2. Forms render async after page load → CSS must be in `<head>` (it is);
   escape hatch `MktoForms2.whenRendered()` if styles fight back.
3. Build the form in the Form editor — don't hand-code it.
4. `<select>` barely respects CSS → chevron done via SVG data-URI.
5. Use a free-form/custom HTML template so Marketo doesn't rewrite markup.
6. Assets must be uploaded to Design Studio + referenced by Marketo URL.
7. Avoid literal `{{ }}` in copy (Marketo token syntax).

---

## 9. Version control

Local Git for dev; SharePoint for backup/sharing as a stopgap until GitHub
access is granted. Each `src/` file carries a changelog header.

---

## 10. How to resume in a new chat

Paste this file (or its key sections) and say: *"Here's my project context —
I'm building a Marketo LP from MUSE tokens. [State your current task]."*
The §2 architecture principle and §7 open items are the most important parts
to carry over.