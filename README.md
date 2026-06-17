# CCNA "Stay on Track" — Marketo Landing Page

A high-fidelity Adobe Marketo Engage landing page + form for the
**Learn with Cisco / CCNA** campaign, built on **Cisco MUSE** design tokens.

**Version:** v0.5
**Designed at:** 1440 canvas, desktop-first (single stack <960px)
**Status:** 🔄 In progress — hero built + local preview tooling; form + lower band pending

---

## Architecture (read this first)

Marketo has **no build step, no bundler, no framework**. The final LP is
**one HTML document** (head + body) plus a **separately-built form**.

Our `src/` files are a **developer-side convenience** — they map into
Marketo by copy/paste, NOT by compiling/combining multiple files.

> ⚠️ Do not try to architect this like a modern web app (React/Vite/
> Tailwind/app-directory). That approach does not survive Marketo's
> render pipeline. Vanilla HTML + a single hand-written CSS block using
> MUSE CSS custom properties is the correct, intentional approach.

**Note on tooling:** the `preview/` folder *does* use Node — but ONLY to
assemble the `src/` fragments into a viewable page on your machine. That
Node script is **not** part of the Marketo deliverable. The handoff is
still plain HTML/CSS. (See "Local Preview" below.)

---

## File Map

| File | Maps to in Marketo |
|------|--------------------|
| `src/head-font.html`   | LP `<head>` — Google Fonts (Inter 400/500/600) |
| `src/head-styles.html` | LP `<head>` — single `<style>` block (tokens, 5 modes, form overrides, hero) |
| `src/page-body.html`   | LP `<body>` — ONE file, comment-sectioned (hero now; lower band next) |
| *(Marketo Form editor)*| The 7 fields + consent — built in UI, NOT hand-coded |
| `assets/`              | Source images to upload to Marketo Design Studio |
| `docs/implementation-notes.md` | Paste locations, form setup, Marketo pitfalls |
| `docs/tokens-reference.md`     | Typography / radii / color token lookups (5 modes) |
| `preview/`             | **Local-only** preview tooling — NOT handed off |
| `package.json`         | npm scripts for the local preview (`dev` / `build`) |
| `.gitignore` | OS files + secrets + `preview/` exclusions |

---

## Local Preview (for design/tweak work)

The `src/` files are fragments and can't be opened directly in a browser.
A small Node script assembles them into a complete, viewable page.

### One-time setup
1. Install **Node.js** (LTS) — check with `node -v`. No other installs
   needed (zero dependencies).
2. Install the **Live Server** extension in VS Code.
3. Make sure `assets/` contains `check.png`, `Dark Gradient 1.png`, and
   the logo (or use a text placeholder for the logo).

### Daily workflow
```bash
npm run dev          # watches src/, rebuilds preview/index.html on save