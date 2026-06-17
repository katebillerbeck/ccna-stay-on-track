# Implementation Notes — CCNA Landing Page (Marketo)
Version: v0.1 · Updated: 2026-06-17 · Author: Kate Billerbeck

## Where each file goes
| File | Destination in Marketo |
|------|------------------------|
| `src/head-font.html` | LP template `<head>` — first |
| `src/head-styles.html` | LP template `<head>` — after the font link |
| `src/page-body.html` | LP body |

## Cascade order (inside head-styles.html)
scale tokens → color modes → form overrides → page layout.
Do not reorder; form overrides rely on the mode vars being defined first.

## Building the form (Design Studio → Forms)
Fields, in order:
1. First Name (text)
2. Last Name (text)
3. Email (email)
4. Country (select)
5. Company (text)
6. Job Role (select)
7. Will you be testing before February 2027? (select)
8. Consent (checkbox) — "I would like to receive email communications…"
9. Submit label: "Enter to win"

### Dropdowns
- Add a non-selectable prompt as the first option ("Select a country", etc.).
- Use placeholder dummy options for now; swap in real picklist values later —
  no code change required.
- Country: consider mapping to Marketo's built-in Country field for the full list.

### Required fields
- Left to Marketo defaults (asterisk + default validation messages).
- Set required/optional per field in the form editor as requirements firm up.
- The `error` token styling still applies cleanly when a field validates.

## Embedding
- Use the Forms 2.0 embed code: `<form id="mktoForm_XXXX">` + `MktoForms2.loadForm(...)`.
- Replace the placeholder `mktoForm_1234` in page-body.html.

## Terms & conditions link
- Lives in page-body.html, OUTSIDE the Marketo form (`.lp-form__terms`).
- Point href at the real T&C URL.

## Known flags
- Dropdown chevron stroke hard-coded #07182D (light card). Swap to white-stroke
  SVG if the form is ever placed in dark mode.
- `!important` used to beat Marketo's inline styles. If any element resists on
  live render, add a Forms 2.0 `whenRendered` cleanup callback.
- Confirm Inter loads under your CSP; self-host via @font-face if blocked.

## Changelog
- 2026-06-17 — Initial notes.