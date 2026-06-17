# Implementation Notes — CCNA Landing Page

**Version:** v0.4

---

## 1. Where to paste what (Marketo LP editor)

| Code | Destination |
|------|-------------|
| `src/head-font.html`   | LP template/page `<head>` |
| `src/head-styles.html` | LP template/page `<head>`, below the font include |
| `src/page-body.html`   | LP `<body>` content area |

> Use a **free-form / custom HTML** LP template so Marketo's editable
> regions don't rewrite/escape your markup. Confirm your instance's
> template type before pasting (see Pitfall #5).

---

## 2. Building the form (in Marketo, NOT in code)

Build in the **Form editor**, then drop onto the LP via a form element.
Our CSS styles it; we don't author its markup.

Fields (7 + consent), per `Frame 1`:
1. First Name
2. Last Name
3. Email
4. Country (select)
5. Company
6. Job Role (select)
7. Testing Question (select)
8. Consent checkbox

- Keep Marketo's **default required-field validation** (user preference — flexibility).
- The **"Read terms and conditions" link lives in the LP HTML**, not the
  form — for consistent layout control.

### After building: swap the Form ID
`page-body.html` uses placeholder `mktoForm_1234`. Replace `1234` with
your real Marketo Form ID.

---

## 3. Assets → Marketo Design Studio

Upload and replace these placeholder paths with real Marketo asset URLs
(all marked `// TODO` in code):

- `Dark Gradient 1.png` (hero glow overlay)
- `check.png` (benefit checkmark)
- `learn-with-cisco-logo.svg` (hero logo)

---

## 4. Marketo Pitfalls (KNOWN TERRAIN — read before debugging)

Ordered by how often they cause pain.

1. **Marketo injects inline styles on form elements.**
   Forms 2.0 writes inline `style="..."` onto inputs/labels/wrapper at
   render. Inline beats stylesheet → this is why `.mktoForm` overrides
   use `!important`. Expect to occasionally need it.

2. **Forms render *after* page load (async).**
   Form HTML is JS-injected, not in the initial document. Our CSS is in
   `<head>` so it's ready. If inline styles are stubborn, use the escape
   hatch: `MktoForms2.whenRendered(function(form){ /* strip/restyle */ });`

3. **The form lives in a separate editor — don't hand-code it.**
   Build fields in the Form editor; style from our CSS only.

4. **`<select>` dropdowns barely respect CSS.**
   Chevron handled via SVG data-URI background. The open dropdown list
   itself is browser-rendered — limited control there.

5. **Editable regions / approve workflow can rewrite HTML.**
   For a code-heavy custom LP, use a free-form/custom HTML template so
   Marketo keeps its hands off the markup.

6. **Asset hosting.**
   Images must be uploaded (Design Studio or other host) and referenced
   by their Marketo URL. See section 3.

7. **Token escaping (`{{...}}`).**
   Marketo interprets `{{lead.Field}}` / `{{my.token}}`. Avoid literal
   double curly braces in copy.

> Why a colleague's Figma Make attempt failed: it over-engineered the
> output (app directory, Tailwind, framework runtime). None of that
> survives Marketo. Our vanilla HTML + single CSS block is the fix, not
> a limitation.

---

## 5. Live-render tuning checklist

- [ ] Gradient `background-size` / `background-position` (started 120% / bottom center)
- [ ] Confirm `form-card__title` size token (tentatively `font-size-50`)
- [ ] Confirm form card radius (`radius/50` = 16px assumed)
- [ ] Verify check PNG crispness at 24px (consider 2x asset for retina)