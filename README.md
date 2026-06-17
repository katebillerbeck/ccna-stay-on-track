# CCNA "Stay on Track" — Marketo Landing Page

A high-fidelity Adobe Marketo Engage landing page + form for the
**Learn with Cisco / CCNA** campaign, built on **Cisco MUSE** design tokens.

**Version:** v0.4
**Designed at:** 1440 canvas, desktop-first (single stack <960px)
**Status:** 🔄 In progress — hero built; form + lower band pending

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

---

## File Map

| File | Maps to in Marketo |
|------|--------------------|
| `src/head-font.html`   | LP `<head>` — Google Fonts (Inter 400/500/600) |
| `src/head-styles.html` | LP `<head>` — single `<style>` block (tokens, 5 modes, form overrides, hero) |
| `src/page-body.html`   | LP `<body>` — ONE file, comment-sectioned (hero now; lower band next) |
| *(Marketo Form editor)*| The 7 fields + consent — built in UI, NOT hand-coded |
| `docs/implementation-notes.md` | Paste locations, form setup, Marketo pitfalls |
| `docs/tokens-reference.md`     | Typography / radii / color token lookups (5 modes) |
| `.gitignore` | OS files + secrets exclusions |

---

## Design Tokens (MUSE)

- **Font:** Inter — Regular (400), Medium (500), Semibold (600)
- **Theming:** CSS custom properties scoped to mode classes
  (`.muse-light`, `.muse-dark`, `.muse-gray`, `.muse-contrast-light`, `.muse-contrast-dark`)
- **Hero heading:** `--muse-font-size-110` (60px), Semibold
- **Body / benefit copy:** `--muse-font-size-30`, Regular
- **Benefit titles:** `--muse-font-size-30`, Semibold
- **Form card:** `radius/50` (16px), shadow `0 4px 20px rgba(0,0,0,0.05)`

---

## Status Tracker

| Section | Status |
|---------|--------|
| Tokens (typography, radii, 5 color modes) | ✅ Done |
| Marketo form overrides (`.mktoForm` + `!important`) | ✅ Done |
| Hero (logo, heading, body, 3 benefits, form column) | ✅ Done (v0.4) |
| Gradient overlay | ⚠️ Approx — tune on live render |
| Lower "Reaching CCNA…" band + icon cards | ⬜ Next |
| Form built in Marketo UI (7 fields + consent) | ⬜ Pending |
| Asset URLs → Marketo Design Studio | ⬜ Pending (TODOs in code) |
| Real Form ID swapped in | ⬜ Pending |

---

## Version Control

Local Git for development; SharePoint folder for backup/sharing as a
stopgap until GitHub access is granted. Each source file carries a
changelog header.