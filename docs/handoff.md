# Handoff — CCNA "Stay on Track" Landing Page

Plain-English orientation for the Marketo developer taking this over.
Read this first, then `docs/implementation-notes.md` for exact paste steps.

---

## The one-line summary

Three vanilla HTML fragments that paste into Marketo's `<head>` and
`<body>`, a form built in Marketo's UI and styled by our CSS, and a
local-only preview tool that never ships. Plain HTML + one CSS block is
the intentional design — it's what Marketo can actually render.

---

## Why this approach (read this)

The final LP ships into Marketo by **copy/paste**. Nothing compiles,
bundles, or "builds" for production. Marketo has **no build step, no
bundler, no framework runtime** — it expects plain HTML and a normal CSS
`<style>` block.

A previous attempt built this as a standalone app (React-style structure
+ Tailwind). That does **not** survive Marketo: Tailwind needs a build
process to generate its CSS, and an app framework expects a server/bundler
Marketo doesn't provide — so it gets stripped or breaks on render. The fix
is **vanilla HTML + one hand-written CSS block** using MUSE design tokens.
This is the correct target, not a limitation.

---

## What actually ships (the `src/` folder)

Three fragments, split only to match **where each goes in Marketo** — not
because anything combines them:

| File | Pastes into |
|------|-------------|
| `src/head-font.html`   | LP `<head>` — Google Fonts (Inter) |
| `src/head-styles.html` | LP `<head>`, below the font include — ONE `<style>` block (tokens, color modes, form overrides, section styling) |
| `src/page-body.html`   | LP `<body>` content area — one file, comment-sectioned |

You open each one and paste it into the matching spot. There is no step
that merges them. Use a **free-form / custom HTML** template so Marketo's
editable regions don't rewrite the markup.

---

## The form is built in Marketo, NOT in code

Build the 7 fields + consent checkbox in Marketo's **Form editor**, then
drop it on the page. Our CSS *styles* it; Marketo owns the form markup.

- Body file has a placeholder form ID `mktoForm_1234` → swap `1234` for
  the real Marketo Form ID.
- Marketo injects the form via JS **after** page load, and writes **inline
  styles** onto inputs. That's why some form CSS uses `!important`.
- Field list, consent wording, and the Marketo gotchas (async render,
  `<select>` quirks, `{{...}}` token escaping) are in
  `docs/implementation-notes.md` §2 and §4 — read §4 before debugging.

---

## Styling: MUSE design tokens

Styling is driven by CSS custom properties (`--muse-color-*`, etc.) from
Cisco's MUSE system — colors, type, radii, and light/dark modes are tokens
rather than scattered hard-coded values. Standard vanilla CSS, no
preprocessor. Lookups in `docs/tokens-reference.md`.

---

## Assets

Source images live in `assets/`. For Marketo, upload them to **Design
Studio** (or another host) and replace the placeholder paths in the code
with the real Marketo asset URLs. Those spots are marked `// TODO`.

---

## The `preview/` folder is local-only (does NOT contradict the above)

There's a small Node script in `preview/`. It exists **only to view the
page on your machine** while designing — the `src/` files are fragments and
can't be opened directly in a browser. The script stitches the three
fragments together, swaps Marketo asset placeholders for local image paths,
and drops in a *mock* form for layout.

It is **not part of the Marketo deliverable** and never gets handed off.
So if you see `package.json` + a build script: that's for the local preview
only. Production is still pure copy/paste — there is no build step for
Marketo.

```bash
npm run dev    # watches src/, rebuilds preview/index.html on save
```

---

## Where to start

1. This file.
2. `docs/implementation-notes.md` — exact paste locations, form setup,
   Marketo pitfalls.
3. `docs/tokens-reference.md` — token lookups if you touch styling.
