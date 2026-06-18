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

## Form rendering — the one piece that isn't just copy-paste HTML

The page is hand-coded as one custom HTML block, so **Marketo does not
auto-inject the form.** That automation only fires when a form is added as
a **Form element/widget** through the LP editor. A `<form id="mktoForm_…">`
tag typed into custom HTML is invisible to it — it renders as an empty tag.

We chose **Option B (manual embed)** so the form stays nested inside the
styled `.lp-form__card`. That means **three** pieces must be on the page,
not one (see them in `src/page-body.html` around the form):

```html
<!-- 1. the library -->
<script src="//564-WHV-323.mktoweb.com/js/forms2/js/forms2.min.js"></script>
<!-- 2. the placeholder -->
<form id="mktoForm_1234"></form>
<!-- 3. the call that injects the fields -->
<script>MktoForms2.loadForm("//564-WHV-323.mktoweb.com", "564-WHV-323", 1234);</script>
```

`loadForm(baseUrl, munchkinId, formId)`:
- **munchkinId** `564-WHV-323` — confirmed from the asset URLs.
- **formId** — replace `1234` in BOTH the `<form>` id and the `loadForm()`
  call with the real ID.
- **baseUrl** — confirm the host matches your pod.

Get the exact library URL + `loadForm()` line from **Design Studio → Forms
→ <form> → Form Actions → Embed Code** rather than hand-typing the host.

### If the form still doesn't render
- **Is the form approved/active?** A draft/unapproved form won't render.
- **Open the browser console on the live LP.** No `forms2.min.js` request →
  the library line is missing or wrong. Loads but errors → usually a wrong
  baseUrl/munchkin or an unapproved form.
- **Don't double it up:** if you ever also add a Marketo Form *element*,
  remove this manual embed, or the form loads twice.

### Hiding the form on submit (thank-you in place, no redirect)

We use Marketo's **`onSuccess`** callback to remove the form and reveal a
thank-you message *on the same page* (no redirect). It's wired into the
`loadForm()` callback in `src/page-body.html`:

```js
MktoForms2.loadForm("//564-WHV-323.mktoweb.com", "564-WHV-323", 1234, function (form) {
  form.onSuccess(function (values, followUpUrl) {
    form.getFormElem()[0].remove();                                  // remove the form
    document.getElementById("lp-form__confirm").style.display = "block"; // show thank-you
    return false;                                                    // stay on the page
  });
});
```

The thank-you markup is a sibling `#lp-form__confirm` block inside the form
card, hidden with `display:none` until success.

Two non-obvious requirements:
- **`return false;` is mandatory.** Without it Marketo runs its default
  redirect to the form's follow-up URL, and the swap never visibly happens.
  (If a redirect IS ever wanted instead, drop the `onSuccess` and set the
  follow-up URL in the Marketo form's settings.)
- **Use `form.getFormElem()`** — the official handle to the rendered form —
  rather than a hand-written selector.

### Why not Option A (Form element)?
Letting Marketo manage the form via an element is cleaner plumbing, but it
drops the form into its own Marketo-positioned box that fights the flexbox
`.lp-form__card` layout. We kept the form inside our card markup, so Option
B is the deliberate choice here. Pitfall #2 in `implementation-notes.md`
(forms inject async, after page load) is the same root behavior.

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
