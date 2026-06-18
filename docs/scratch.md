I need to create an Adobe Marketo Engage landing page, including a form, using a Figma file I have created. i would like it to use the Cisco brand styles/tokens. can you help me plan this out? to start, 1. do you already have access to the Cisco brand design system? and 2. what is the best way for us to work together? are you able to connect into my figma file via MCP server?


CIRCUIT | Claude Opus 4.8
Happy to help you plan this out, Kate. Let me give you straight answers to your two questions first, then sketch a workflow.


1. Do I have access to the Cisco brand design system?

No — I don't have live access to Cisco's brand design system, token library, or any internal Figma/design repositories. I can't pull current hex values, type scales, spacing tokens, or component specs from an authoritative internal source.


What that means practically:


You'll need to supply the tokens/styles — either from your Figma file (where you've presumably already applied them) or from your team's brand documentation. If your org maintains a token source (e.g., a Style Dictionary export, a JSON token file, or a published Figma library), that's the cleanest input.
I can then help you translate those into CSS/HTML that Marketo will accept.

2. Can I connect to your Figma file via MCP?

Not in this environment. I don't have the ability to connect to external MCP servers, call the Figma API, or read your file directly. A few notes:


Figma does offer a Dev Mode MCP server (currently in beta) that exposes design data to MCP-compatible tools. That's a real thing — but it requires a client that supports MCP connections, and this chat isn't one of them.
If you're using an MCP-capable IDE or agent (e.g., a coding assistant with MCP support), that path can work for that tool — but I can't be the bridge.

So for our purposes, the practical handoff is: you extract/export from Figma, paste or describe it here, and I help you build.


Best way for us to work together

Here's a workflow that plays to what I can do:


Phase 1 — Gather inputs (you)


Export design tokens (colors, type, spacing, radii) — JSON, a list, or screenshots of your Figma styles panel.
Export or screenshot the landing page layout and the form section.
List the form fields, field types, required/optional, and where they map in Marketo.

Phase 2 — Plan the build (together)


Decide the Marketo approach: free-form vs. guided landing page, and whether the form is a native Marketo Form embedded vs. a custom-styled form.
Confirm what Marketo lets you control (it injects its own form markup, which constrains styling — more on that below).

Phase 3 — Produce assets (me)


Hand-coded responsive HTML/CSS for the landing page using your tokens.
Custom CSS to override Marketo's default form styles to match your Figma design.
Marketo template variables/mktoString, mktoText annotations if you want it editable in the Marketo editor.

Phase 4 — Implement & QA (you, with my support)


Paste into Marketo, wire up the form, test rendering/responsiveness.

One thing worth flagging early

Marketo Forms render their own HTML and inline styles, which is the usual pain point for brand-matching. You generally style them by:


Loading the form, then applying custom CSS overrides (often needing fairly specific selectors), and
Sometimes using the Forms 2.0 API to restyle/relayout after load.

Knowing your form's complexity up front helps me tailor the CSS strategy.



To get moving, could you tell me:


What format are your tokens in? (Figma styles only, or do you have a JSON/exported token set?)
Native Marketo form or custom form?
Roughly how many form fields, and any tricky ones (dropdowns, consent checkboxes, hidden fields)?

Once I see the tokens and field list, I can start drafting the actual HTML/CSS.



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
i do have json files for typography and object styles, and one for color primitives. as far as the other colors and shades, i've attached PDFs of both RGB and CMYK. are you able to read those? marketo form would be native. screenshot of the form is attached. 7 fields including 3 dropdowns. lmk what you can do with the tokens before we get started!

Uploaded files:
Typography (1).json
Object Styles.json
Color Primitives (1).json

CIRCUIT | Text & image file upload | Claude Opus 4.8
Great, this is a solid set of inputs. Let me confirm exactly what I can read from each file, flag a couple of gaps, then we can lock the plan.


What I can read from your tokens

✅ Typography (JSON) — fully usable
Clean extraction. I have your full scale:


Font family: Inter
Weights: Regular 400, Medium 500, Semibold 600
Font sizes (px): 10→12, 20→14, 30→16, 40→18, 50→20, 60→24, 70→28, 80→32, 90→36, 100→40, 110→48, 120→60, 130→76
Line heights (px): 10→16, 20→20, 30→24, 40→26, 50→28, 60→32, 70→36, 80→40, 90→44, 100→48, 110→56, 120→68, 130→84
CSS var names are baked in (e.g. --muse-font-size-80), so I can generate matching custom properties.

✅ Object Styles (JSON) — fully usable
Corner radii: 0, 10→2px, 20→4px, 30→8px, 40→12px, 50→16px, 60→20px, circle→100px. Var names included.


⚠️ Color Primitives (JSON) — only partially useful
This file only contains three white-alpha values (white-alpha-85, -80, -25). It does not contain your core brand palette. So the real color story lives in the PDFs.


⚠️ Color PDFs (RGB + CMYK) — readable but partly garbled
I can read the structure and most hex values, but the PDF text extraction mangled some codes. Examples of damaged values I see:


HA1A9B2 → almost certainly #A1A9B2
HF2FSF7 / HF2F5SF7 → likely #F2F5F7
HOESA99 → likely #0E5A99 (uncertain)
HOA6OFF / HOA60FF → likely #0A60FF
HFFAFA4 → likely #FFAFA4
e #3D851C, #85OF 14, #3D2C0OD etc. — stray characters/spaces

So H is being substituted for #, O/0 and S/5 are getting confused, and some stray characters crept in. I don't want to hard-code colors I'm only inferring — for a brand asset that's risky.


The good news: the values relevant to your specific form are the cleanly-read ones.


Colors your form actually needs (from the screenshot)

Looking at Frame 1, the form uses a fairly narrow palette:


Element	Color	Source confidence
Heading text	Black / very dark navy	#000000 or Midnight Blue #07182D ✅
Field labels	Gray	#536070 or #667180 (need you to confirm which)
Input border	Light/mid gray	one of the Gray tints
Input text	Dark	#07182D / black ✅
Submit button fill	Cisco Blue	reads as #124FC9 (Med Blue 60) — please confirm
Button text	White	#FFFFFF ✅
Card border	Very light gray	#E1E6EB (Gray 10) likely

The button blue is the one I most want you to verify, since it's the focal brand element.


What I need from you to remove the guesswork

Confirm/correct ~4 hex values for the form specifically:

Button blue (I read #124FC9 — right?)
Label gray
Input border gray
Card border gray
Easiest path: if you have a Color Primitives or semantic-color JSON that includes the brand ramps (like your Typography file does), export and drop it here — that's authoritative and skips the PDF guessing entirely. Did your Figma have a separate color variables collection beyond the white-alpha one?

Field-to-Marketo mapping. From the screenshot I count 7 fields:

First name (text)
Last name (text)
Email (text)
Country (dropdown)
Company (text)
Job role (dropdown)
"Will you be testing before February 2027?" (dropdown)
Plus: consent checkbox, "Enter to win" submit, "Read terms and conditions" link
For the 3 dropdowns I'll need the option lists (especially Country — full list or a subset?).


What I can produce once those are confirmed

Since the form is native Marketo, the build will be:


A :root CSS custom-properties block translating your JSON tokens into web vars (--muse-font-size-*, --muse-radius-*, --muse-font-weight-*, plus the confirmed color vars).
A Marketo form override stylesheet targeting .mktoForm selectors to match your Figma exactly — label styling, input borders/radius, the dark rounded inputs, the full-width blue button, checkbox layout, and the terms link.
Notes on where to paste each piece in Marketo (form custom CSS vs. landing page <head>) and the Inter @font-face/Google Fonts include.

So: confirm the 4 colors (or send the color ramp JSON if you have it), and give me the dropdown option lists. Then I'll start with the :root token block and the Marketo form CSS.



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
ok - i think i've got a better solution for the colors. there are several brand themes - attached. they all have tokens associated with them. can you take a look and let me know if these are readable? because this project is external to the primary cisco.com domain, we're not sticking to any one specific mode on a page level - more at the component level.

Uploaded files:
contrast-dark.tokens.json
contrast-light.tokens.json
dark.tokens.json

CIRCUIT | Text & image file upload | Claude Opus 4.8
These are perfectly readable — clean W3C Design Tokens format with hex, sRGB components, semantic names, and --muse-color-* web syntax all intact. This is exactly the authoritative source we needed, and it completely removes the PDF guesswork. No more inferring hex values.


What I've got: 5 semantic modes

Each file is a full semantic color set. Here are the values relevant to your form, side by side:


Token (--muse-color-*)	light	gray	dark	contrast-light	contrast-dark
surface	#FFFFFF	#F2F5F7	#07182D	#FFFFFF	#000000
surface-raised	#F2F5F7	#E1E6EB	#16283D	#F2F5F7	#07182D
text	#07182D	#07182D	#FFFFFF	#07182D	#FFFFFF
text-subtle	#536070	#536070	#FFFFFF (85%)	#536070	#E1E6EB
text-on-accent	#FFFFFF	#FFFFFF	#FFFFFF	#FFFFFF	#07182D
accent (button fill)	#0A60FF	#0A60FF	#0A60FF	#07182D	#FFFFFF
accent-hover	#124FC9	#124FC9	#124FC9	#16283D	#E1E6EB
border	#B9C1C9	#A1A9B2	#536070	#314257	#314257
border-interactive	#848D99	#848D99	#848D99	#536070	#536070
error	#D91821	#D91821	#F54952	#F54952	#F54952
success	#3D851C	#3D851C	#3D851C	#5CAD37	#5CAD37

A couple of useful observations:


Your screenshot is the light mode. White card surface, #07182D heading/input text, #536070 labels, light gray borders, and the #0A60FF accent button. That matches light (and gray) exactly. So the earlier PDF guess of #124FC9 was actually the hover state — the resting button fill is #0A60FF. Good thing we caught that.
The two contrast modes flip the accent to mono (navy/white buttons) — those are your high-contrast accessibility themes, not brand-blue themes.

Your component-level theming approach — this is the right call

Since you're external to cisco.com and want to switch modes per-component rather than per-page, the token structure supports that beautifully. The clean way to do it:


Define all 5 modes as CSS classes, each setting the same --muse-color-* custom properties to that mode's values:
Copy Code
.muse-light { --muse-color-surface:#FFFFFF; --muse-color-accent:#0A60FF; … }
.muse-gray  { --muse-color-surface:#F2F5F7; … }
.muse-dark  { --muse-color-surface:#07182D; … }
.muse-contrast-light { … }
.muse-contrast-dark  { … }
Components reference only the semantic vars (var(--muse-color-accent), etc.), never raw hex.
Apply a mode class to any wrapper — a section, the form container, a card — and everything inside inherits that mode. Cascade handles nesting automatically.

This means your Marketo form can sit in, say, a .muse-light wrapper while a hero section above it uses .muse-dark, with zero duplicated CSS. It's the cleanest possible setup for what you described.


One thing to confirm: the alpha token

In dark mode, text-subtle is white at 85% alpha. That ties back to the white-alpha-85 from your original Color Primitives file — so that file wasn't useless after all; it's the primitive behind this semantic token. I'll handle that with rgba() rather than a solid hex so it renders correctly over dark surfaces.


Where we now stand

✅ Typography — locked
✅ Object Styles (radii) — locked
✅ Colors — now fully locked across all 5 modes
✅ Form layout + field list — locked from screenshot
✅ Native Marketo form — confirmed
✅ Component-level theming strategy — confirmed


The one remaining gap before I build

I still need the dropdown option lists for the 3 selects:


Country — full ISO list, or a curated subset?
Job role — what options?
"Will you be testing before February 2027?" — I'd assume Yes / No, but confirm.

Also helpful but not blocking:


Which mode should the form default to? Based on the screenshot I'll assume light, with the wrapper class approach so you can swap it trivially.
Marketo Form ID / instance (the numeric ID) — only needed when we wire up the final embed; I can write the CSS with placeholder selectors in the meantime.

Send me those dropdown options and I'll start generating: the 5-mode :root/class token block, the @font-face Inter include, and the .mktoForm override stylesheet mapped to your Figma. Want me to start drafting the token CSS now in parallel, while you gather the dropdown lists?



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
yes, that would be great!


CIRCUIT | Claude Opus 4.8
Perfect — I'll draft the foundation now. This gives you the complete token layer plus the Inter setup, so when your dropdown lists arrive we just drop in the form-specific overrides.


A quick note on how I'm structuring this: everything is built so a mode class on any wrapper themes everything inside it. The Marketo form CSS (coming next round) will reference only the semantic --muse-color-* vars, so it auto-adapts to whichever mode wrapper it lives in.


1. Inter font include

Marketo landing pages let you paste this into the template <head> (or the page's custom HTML head). Use whichever you prefer:


html
Copy Code
<!-- Google Fonts (simplest) -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">

I've limited weights to 400 / 500 / 600 since those are the only three in your Typography tokens (Regular, Medium, Semibold).


2. Primitive + scale tokens (:root)

These are mode-independent — sizes, line-heights, weights, radii. Straight from your Typography and Object Styles JSON, preserving your exact --muse-* names.


css
Copy Code
:root {
  /* Font family */
  --muse-font-family-default: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;

  /* Font weights */
  --muse-font-weight-regular: 400;
  --muse-font-weight-medium: 500;
  --muse-font-weight-semibold: 600;

  /* Font sizes (px) */
  --muse-font-size-10: 12px;
  --muse-font-size-20: 14px;
  --muse-font-size-30: 16px;
  --muse-font-size-40: 18px;
  --muse-font-size-50: 20px;
  --muse-font-size-60: 24px;
  --muse-font-size-70: 28px;
  --muse-font-size-80: 32px;
  --muse-font-size-90: 36px;
  --muse-font-size-100: 40px;
  --muse-font-size-110: 48px;
  --muse-font-size-120: 60px;
  --muse-font-size-130: 76px;

  /* Line heights (px) */
  --muse-line-height-10: 16px;
  --muse-line-height-20: 20px;
  --muse-line-height-30: 24px;
  --muse-line-height-40: 26px;
  --muse-line-height-50: 28px;
  --muse-line-height-60: 32px;
  --muse-line-height-70: 36px;
  --muse-line-height-80: 40px;
  --muse-line-height-90: 44px;
  --muse-line-height-100: 48px;
  --muse-line-height-110: 56px;
  --muse-line-height-120: 68px;
  --muse-line-height-130: 84px;

  /* Corner radii */
  --muse-radius-0: 0px;
  --muse-radius-10: 2px;
  --muse-radius-20: 4px;
  --muse-radius-30: 8px;
  --muse-radius-40: 12px;
  --muse-radius-50: 16px;
  --muse-radius-60: 20px;
  --muse-radius-circle: 100px;
}

3. The 5 color modes (component-level theming)

Each class sets the full semantic palette. Drop any of these onto a wrapper and everything inside inherits it.


css
Copy Code
/* ---------- LIGHT (default — matches your form screenshot) ---------- */
.muse-light {
  --muse-color-surface: #FFFFFF;
  --muse-color-surface-raised: #F2F5F7;
  --muse-color-surface-inverse: #07182D;
  --muse-color-text: #07182D;
  --muse-color-text-subtle: #536070;
  --muse-color-text-inverse: #FFFFFF;
  --muse-color-text-on-accent: #FFFFFF;
  --muse-color-text-accent: #0A60FF;
  --muse-color-text-hover: #124FC9;
  --muse-color-accent: #0A60FF;
  --muse-color-accent-hover: #124FC9;
  --muse-color-accent-tint: #478EFF;
  --muse-color-accent-weakest: #E0EEFF;
  --muse-color-border: #B9C1C9;
  --muse-color-border-interactive: #848D99;
  --muse-color-border-hover: #314257;
  --muse-color-border-accent: #0A60FF;
  --muse-color-success: #3D851C;
  --muse-color-success-secondary: #E3F7DA;
  --muse-color-error: #D91821;
  --muse-color-error-secondary: #FFE8EA;
  --muse-color-warning: #FF9000;
  --muse-color-warning-secondary: #FFF8F0;
  --muse-color-info: #0A60FF;
  --muse-color-info-secondary: #E0EEFF;
  --muse-color-glow: #E0EEFF;
}

/* ---------- GRAY ---------- */
.muse-gray {
  --muse-color-surface: #F2F5F7;
  --muse-color-surface-raised: #E1E6EB;
  --muse-color-surface-inverse: #07182D;
  --muse-color-text: #07182D;
  --muse-color-text-subtle: #536070;
  --muse-color-text-inverse: #FFFFFF;
  --muse-color-text-on-accent: #FFFFFF;
  --muse-color-text-accent: #0A60FF;
  --muse-color-text-hover: #124FC9;
  --muse-color-accent: #0A60FF;
  --muse-color-accent-hover: #124FC9;
  --muse-color-accent-tint: #478EFF;
  --muse-color-accent-weakest: #E0EEFF;
  --muse-color-border: #A1A9B2;
  --muse-color-border-interactive: #848D99;
  --muse-color-border-hover: #314257;
  --muse-color-border-accent: #0A60FF;
  --muse-color-success: #3D851C;
  --muse-color-success-secondary: #E3F7DA;
  --muse-color-error: #D91821;
  --muse-color-error-secondary: #FFE8EA;
  --muse-color-warning: #FF9000;
  --muse-color-warning-secondary: #FFF8F0;
  --muse-color-info: #0A60FF;
  --muse-color-info-secondary: #E0EEFF;
  --muse-color-glow: #E0EEFF;
}

/* ---------- DARK ---------- */
.muse-dark {
  --muse-color-surface: #07182D;
  --muse-color-surface-raised: #16283D;
  --muse-color-surface-inverse: #FFFFFF;
  --muse-color-text: #FFFFFF;
  --muse-color-text-subtle: rgba(255, 255, 255, 0.85); /* white-alpha-85 */
  --muse-color-text-inverse: #07182D;
  --muse-color-text-on-accent: #FFFFFF;
  --muse-color-text-accent: #478EFF;
  --muse-color-text-hover: #FFFFFF;
  --muse-color-accent: #0A60FF;
  --muse-color-accent-hover: #124FC9;
  --muse-color-accent-tint: #478EFF;
  --muse-color-accent-weakest: #E0EEFF;
  --muse-color-border: #536070;
  --muse-color-border-interactive: #848D99;
  --muse-color-border-hover: #FFFFFF;
  --muse-color-border-accent: #478EFF;
  --muse-color-success: #3D851C;
  --muse-color-success-secondary: #133305;
  --muse-color-error: #F54952;
  --muse-color-error-secondary: #4A080B;
  --muse-color-warning: #FFA838;
  --muse-color-warning-secondary: #472C02;
  --muse-color-info: #0A60FF;
  --muse-color-info-secondary: #12275C;
  --muse-color-glow: rgba(10, 96, 255, 0.40); /* #0A60FF @ 40% */
}

/* ---------- CONTRAST-LIGHT (mono accent) ---------- */
.muse-contrast-light {
  --muse-color-surface: #FFFFFF;
  --muse-color-surface-raised: #F2F5F7;
  --muse-color-surface-inverse: #07182D;
  --muse-color-text: #07182D;
  --muse-color-text-subtle: #536070;
  --muse-color-text-inverse: #FFFFFF;
  --muse-color-text-on-accent: #FFFFFF;
  --muse-color-text-accent: #07182D;
  --muse-color-text-hover: #16283D;
  --muse-color-accent: #07182D;
  --muse-color-accent-hover: #16283D;
  --muse-color-accent-tint: #16283D;
  --muse-color-accent-weakest: #F2F5F7;
  --muse-color-border: #314257;
  --muse-color-border-interactive: #536070;
  --muse-color-border-hover: #07182D;
  --muse-color-border-accent: #07182D;
  --muse-color-success: #5CAD37;
  --muse-color-success-secondary: #E3F7DA;
  --muse-color-error: #F54952;
  --muse-color-error-secondary: #FFE8EA;
  --muse-color-warning: #FF9000;
  --muse-color-warning-secondary: #FFF8F0;
  --muse-color-info: #0A60FF;
  --muse-color-info-secondary: #E0EEFF;
  --muse-color-glow: #E0EEFF;
}

/* ---------- CONTRAST-DARK (mono accent) ---------- */
.muse-contrast-dark {
  --muse-color-surface: #000000;
  --muse-color-surface-raised: #07182D;
  --muse-color-surface-inverse: #FFFFFF;
  --muse-color-text: #FFFFFF;
  --muse-color-text-subtle: #E1E6EB;
  --muse-color-text-inverse: #07182D;
  --muse-color-text-on-accent: #07182D;
  --muse-color-text-accent: #FFFFFF;
  --muse-color-text-hover: #FFFFFF;
  --muse-color-accent: #FFFFFF;
  --muse-color-accent-hover: #E1E6EB;
  --muse-color-accent-tint: #E1E6EB;
  --muse-color-accent-weakest: #07182D;
  --muse-color-border: #314257;
  --muse-color-border-interactive: #536070;
  --muse-color-border-hover: #FFFFFF;
  --muse-color-border-accent: #FFFFFF;
  --muse-color-success: #5CAD37;
  --muse-color-success-secondary: #133305;
  --muse-color-error: #F54952;
  --muse-color-error-secondary: #4A080B;
  --muse-color-warning: #FFA838;
  --muse-color-warning-secondary: #472C02;
  --muse-color-info: #0A60FF;
  --muse-color-info-secondary: #12275C;
  --muse-color-glow: rgba(10, 96, 255, 0.40);
}

4. Optional convenience: base body defaults

So the page has a sensible default before any mode class is applied:


css
Copy Code
body {
  font-family: var(--muse-font-family-default);
  color: var(--muse-color-text);
  background: var(--muse-color-surface);
}

Wrap it in a default mode at the top level if you like, e.g. <body class="muse-light">, then override per-section.



How you'll use this

html
Copy Code
<section class="muse-dark">      <!-- hero in dark -->
  …
</section>

<section class="muse-light">     <!-- form section in light -->
  <form class="mktoForm">…</form> <!-- inherits light tokens -->
</section>

Notes / things I made explicit

text-subtle in dark uses rgba(255,255,255,0.85) to honor the alpha token rather than flattening to solid white.
glow in dark/contrast-dark is #0A60FF @ 40% — useful later for focus rings on inputs.
I included the full semantic palette (success/error/warning/info), not just form colors, so this block is reusable across the whole external site — and error/success will be handy for Marketo's inline form validation states.


Next up (waiting on you)

Once you send the 3 dropdown option lists (Country, Job role, and confirm Yes/No for the Feb 2027 question), I'll build the .mktoForm override stylesheet that maps this exact screenshot — label styling, the rounded input borders, the full-width blue "Enter to win" button, the consent checkbox row, and the "Read terms and conditions" link — all referencing the semantic vars above so it themes automatically.


Want me to also draft the landing page HTML skeleton (hero + form container with the mode wrappers) in parallel, or hold that until the form CSS is done?



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
fabulous! looks great. for the dropdown options - they haven't been fully defined yet. any way we can use placeholder there and then plop the actual values in on the marketo side once we have the page built?


CIRCUIT | Claude Opus 4.8
Absolutely — that's actually the cleaner way to do it anyway. Here's why it works nicely in your case:


The key thing about native Marketo dropdowns

With a native Marketo form, the <select> options aren't really controlled by our HTML/CSS at all — they're defined in the Marketo form editor, per field, against the underlying field type (a string field, a picklist, or a Marketo "Select" field with values). So:


The options are genuinely a Marketo-side concern. You add/edit them in the form builder later without touching any code we write.
Our CSS doesn't care how many options exist — it styles the <select> element and its dropdown chrome regardless of contents.
So "placeholder now, real values later" isn't a workaround — it's the normal workflow. We build and style the shell; you populate the picklists in Marketo when they're finalized.

What I'll do with placeholders

For each of the 3 dropdowns I'll set up a placeholder/prompt option matching your screenshot's "Select Text" pattern, plus a couple of dummy options so you can see the styling render:


Field	Placeholder prompt	Dummy options (replace in Marketo)
Country	"Select a country"	Option 1, Option 2, Option 3
Job role	"Select a role"	Option 1, Option 2, Option 3
Testing before Feb 2027?	"Select an answer"	Yes, No (you said this is likely — easy to change)

A few practical notes so the handoff is clean:


Prompt text — Marketo lets you set a non-selectable first-option prompt per field (the "Select Text" look). I'll style it as text-subtle so it reads as placeholder, then real text once a value is chosen reads as text. You set the actual prompt string in the field's settings.

Required vs. optional — worth deciding now even if options aren't: which of the 3 dropdowns are required? Marketo enforces this at the field level, and it affects the validation styling (where my error token comes in). Doesn't block the build — just flag it whenever.

Country, specifically — if you end up wanting the full ISO country list, Marketo has a built-in Country field with all countries pre-populated. If you map your dropdown to that standard field instead of a custom one, you get the whole list for free and never have to type it. Something to consider when you populate.


So: no blocker here. I'll build the form shell + CSS with placeholders, and you'll swap in real picklist values entirely on the Marketo side.



Since dropdowns are now unblocked, here's what I can produce next. Want me to do these in order, or all at once?


.mktoForm override stylesheet — the full styling mapped to your screenshot (labels, rounded inputs, the 3 selects with custom chevron, consent checkbox row, full-width blue "Enter to win" button, terms link), all referencing the semantic vars so it themes per-mode.
Landing page HTML skeleton — hero + form container with the .muse-* mode wrappers in place.
Implementation notes — exactly where each piece goes in Marketo (template head vs. form custom CSS), and how the native field/picklist mapping lines up with the styled shell.

One small confirmation before I write the form CSS: should the form section default to light (matching your screenshot), with the wrapper set up so you can swap modes later? That's my assumption unless you say otherwise.



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
let's go forward with all 3. here's a screenshot of the header - we've built several different design options, so we'll work on the exact visual implementation and assets together, but the core elements are all there in each design - it's really just styling. the form, styling and all - remains the same across all options. so, safe to work on that and just lay out the rest of the header roughly for now

Uploaded files:

Frame 1410135009.png

CIRCUIT | Text & image file upload | Claude Opus 4.8
This is a great reference — it clarifies the full picture. Let me read what I'm seeing, then deliver all three.


What the new screenshot tells me

Two-zone layout: dark hero on the left, white form card floating on the right, full-bleed against a dark surface background with that signature Cisco Blue glow in the bottom-right corner.
Hero zone = dark mode: #07182D background, white heading + body, text-subtle body copy, and Cisco Blue (#0A60FF) checkmarks as the accent.
Form card = light mode: white card surface sitting on the dark background — exactly your earlier form screenshot, unchanged.

This is the component-level theming we set up made literal: a .muse-dark page wrapper containing a .muse-light form card. The token architecture handles it with zero duplicated color values.


Since you said the form is locked across all design options and only the hero styling varies, I'll build the form + CSS to final fidelity and keep the hero structurally complete but visually light so you can restyle it freely.



1. .mktoForm override stylesheet

This styles the native Marketo form to match your card exactly. It references only semantic vars, so it themes automatically wherever it's placed (it's light here, but drop it in .muse-dark and it adapts).


css
Copy Code
/* ============================================================
   MARKETO FORM OVERRIDES  — references --muse-* semantic vars
   Paste into the LP <head> AFTER the token block.
   Marketo injects inline styles, so several rules need
   !important to win specificity.
   ============================================================ */

/* --- Reset Marketo's inline widths/styles --- */
.mktoForm,
.mktoForm * {
  font-family: var(--muse-font-family-default) !important;
  box-sizing: border-box;
}
.mktoForm {
  width: 100% !important;
  color: var(--muse-color-text);
}
.mktoForm .mktoFormRow,
.mktoForm .mktoFormCol,
.mktoForm .mktoFieldWrap,
.mktoForm .mktoField,
.mktoForm .mktoLogicalField {
  width: 100% !important;
  float: none !important;
  margin: 0 !important;
}
.mktoForm .mktoOffset,
.mktoForm .mktoGutter { display: none !important; }

/* --- Spacing between rows --- */
.mktoForm .mktoFormRow { margin-bottom: 16px !important; }

/* --- Labels --- */
.mktoForm .mktoLabel {
  display: block !important;
  width: auto !important;
  margin-bottom: 6px !important;
  padding: 0 !important;
  font-size: var(--muse-font-size-30);     /* 16px */
  line-height: var(--muse-line-height-30); /* 24px */
  font-weight: var(--muse-font-weight-regular);
  color: var(--muse-color-text-subtle);
}
.mktoForm .mktoAsterix { color: var(--muse-color-error); display: inline; }

/* --- Text inputs + selects (shared shell) --- */
.mktoForm input[type="text"],
.mktoForm input[type="email"],
.mktoForm input[type="tel"],
.mktoForm input[type="url"],
.mktoForm input[type="number"],
.mktoForm select.mktoField,
.mktoForm textarea.mktoField {
  width: 100% !important;
  height: auto !important;
  padding: 12px 16px !important;
  font-size: var(--muse-font-size-30);     /* 16px */
  line-height: var(--muse-line-height-30); /* 24px */
  color: var(--muse-color-text);
  background-color: var(--muse-color-surface);
  border: 1px solid var(--muse-color-border) !important;
  border-radius: var(--muse-radius-30) !important; /* 8px */
  box-shadow: none !important;
  transition: border-color .15s ease, box-shadow .15s ease;
  appearance: none;
  -webkit-appearance: none;
}

/* Placeholder / prompt text */
.mktoForm input::placeholder,
.mktoForm textarea::placeholder {
  color: var(--muse-color-text-subtle);
  opacity: 1;
}
/* Native select showing the prompt (no value selected) */
.mktoForm select.mktoField:invalid,
.mktoForm select.mktoField option[value=""] {
  color: var(--muse-color-text-subtle);
}

/* Hover */
.mktoForm input:hover,
.mktoForm select.mktoField:hover {
  border-color: var(--muse-color-border-interactive) !important;
}

/* Focus — uses the glow token for the ring */
.mktoForm input:focus,
.mktoForm select.mktoField:focus,
.mktoForm textarea:focus {
  outline: none !important;
  border-color: var(--muse-color-accent) !important;
  box-shadow: 0 0 0 3px var(--muse-color-glow) !important;
}

/* --- Custom dropdown chevron (since native arrow is hidden) --- */
.mktoForm select.mktoField {
  padding-right: 44px !important;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%2307182D' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'/></svg>");
  background-repeat: no-repeat;
  background-position: right 16px center;
  background-size: 20px 20px;
  cursor: pointer;
}
/* NOTE: the chevron stroke color above is hard-coded #07182D for the
   light card. If you ever place the form in dark mode, swap to a
   white-stroke SVG — flag me and I'll provide a token-driven variant. */

/* --- Consent checkbox row --- */
.mktoForm .mktoCheckboxList {
  width: 100% !important;
  padding: 0 !important;
  display: flex;
  align-items: flex-start;
  gap: 12px;
}
.mktoForm .mktoCheckboxList input[type="checkbox"] {
  appearance: none;
  -webkit-appearance: none;
  flex: 0 0 auto;
  width: 20px;
  height: 20px;
  margin: 2px 0 0 0;
  border: 1px solid var(--muse-color-border-interactive);
  border-radius: var(--muse-radius-20); /* 4px */
  background: var(--muse-color-surface);
  cursor: pointer;
  position: relative;
}
.mktoForm .mktoCheckboxList input[type="checkbox"]:checked {
  background: var(--muse-color-accent);
  border-color: var(--muse-color-accent);
}
.mktoForm .mktoCheckboxList input[type="checkbox"]:checked::after {
  content: "";
  position: absolute;
  left: 6px; top: 2px;
  width: 6px; height: 11px;
  border: solid var(--muse-color-text-on-accent);
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}
.mktoForm .mktoCheckboxList + .mktoLabel,
.mktoForm .mktoCheckboxList label {
  font-size: var(--muse-font-size-30);     /* 16px */
  line-height: var(--muse-line-height-30); /* 24px */
  color: var(--muse-color-text);
  font-weight: var(--muse-font-weight-regular);
}

/* --- Submit button: full-width "Enter to win" --- */
.mktoForm .mktoButtonWrap,
.mktoForm .mktoButtonRow {
  width: 100% !important;
  margin: 8px 0 0 0 !important;
}
.mktoForm .mktoButtonWrap .mktoButton {
  width: 100% !important;
  padding: 14px 24px !important;
  font-family: var(--muse-font-family-default) !important;
  font-size: var(--muse-font-size-40);     /* 18px */
  line-height: var(--muse-line-height-30); /* 24px */
  font-weight: var(--muse-font-weight-semibold);
  color: var(--muse-color-text-on-accent) !important;
  background: var(--muse-color-accent) !important;
  background-image: none !important;
  border: none !important;
  border-radius: var(--muse-radius-circle) !important; /* pill */
  cursor: pointer;
  transition: background-color .15s ease;
}
.mktoForm .mktoButtonWrap .mktoButton:hover,
.mktoForm .mktoButtonWrap .mktoButton:focus {
  background: var(--muse-color-accent-hover) !important;
}

/* --- Inline validation (Marketo error messages) --- */
.mktoForm .mktoError .mktoErrorMsg {
  margin-top: 6px;
  font-size: var(--muse-font-size-20);     /* 14px */
  line-height: var(--muse-line-height-20); /* 20px */
  color: var(--muse-color-error);
  background: none;
  border: none;
  box-shadow: none;
  text-shadow: none;
}
.mktoForm .mktoField.mktoInvalid {
  border-color: var(--muse-color-error) !important;
}

A note on the "Read terms and conditions" link: in your screenshot this sits below the submit button. Marketo's form body ends at the button, so the cleanest approach is to place this link in the landing-page HTML just after the form embed, not inside the form itself. I've done that in the skeleton below and styled it there.



2. Landing page HTML skeleton

Hero is structurally complete but deliberately plain — your team swaps in the final visual treatment. The form card is final.


html
Copy Code
<!-- ===== PAGE WRAPPER: dark mode ===== -->
<div class="lp-page muse-dark">

  <!-- ===== HERO (rough — style freely) ===== -->
  <section class="lp-hero">
    <h1 class="lp-hero__title">Stay on track for CCNA success</h1>
    <p class="lp-hero__intro">
      You're already on the way to your CCNA. Finish what you started with
      expert guidance, curated resources, and a chance to win the CCNA
      Learning Path for free.
    </p>

    <ul class="lp-hero__list">
      <li class="lp-hero__item">
        <span class="lp-hero__check" aria-hidden="true">✓</span>
        <div>
          <p class="lp-hero__item-title">The current CCNA will get you where you want to be now.</p>
          <p class="lp-hero__item-body">Don't wait for Feb 3, 2027. The current CCNA is recognized as the gold standard of industry certifications — and within reach.</p>
        </div>
      </li>
      <li class="lp-hero__item">
        <span class="lp-hero__check" aria-hidden="true">✓</span>
        <div>
          <p class="lp-hero__item-title">Find everything you need from the experts who know what it takes to pass</p>
          <p class="lp-hero__item-body">We've got tutorials, guides, and more to help you gain the skills, knowledge, and confidence to succeed.</p>
        </div>
      </li>
      <li class="lp-hero__item">
        <span class="lp-hero__check" aria-hidden="true">✓</span>
        <div>
          <p class="lp-hero__item-title">Take advantage of special offers on the official Cisco training materials you need to ace the exam</p>
          <p class="lp-hero__item-body">Watch for promotions and special offers to help you finish strong and earn your CCNA.</p>
        </div>
      </li>
    </ul>
  </section>

  <!-- ===== FORM CARD: light mode (final) ===== -->
  <section class="lp-form muse-light">
    <div class="lp-form__card">
      <h2 class="lp-form__title">Enter to win the CCNA Learning Path for free!</h2>

      <!-- Marketo embed — replace 1234 with your form ID -->
      <form id="mktoForm_1234"></form>

      <!-- Terms link lives outside the Marketo form -->
      <a class="lp-form__terms" href="#">
        Read terms and conditions <span aria-hidden="true">›</span>
      </a>
    </div>
  </section>
</div>

And the supporting layout CSS (tokens + form CSS go above this):


css
Copy Code
/* ---------- PAGE LAYOUT ---------- */
.lp-page {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
  min-height: 100vh;
  padding: 64px;
  background: var(--muse-color-surface); /* dark navy */
  /* TODO (your team): add the bottom-right Cisco Blue glow gradient here */
}

/* ---------- HERO (rough) ---------- */
.lp-hero { flex: 1 1 480px; max-width: 600px; }
.lp-hero__title {
  font-size: var(--muse-font-size-130);     /* 76px */
  line-height: var(--muse-line-height-130); /* 84px */
  font-weight: var(--muse-font-weight-semibold);
  color: var(--muse-color-text);
  margin: 0 0 24px;
}
.lp-hero__intro {
  font-size: var(--muse-font-size-40);      /* 18px */
  line-height: var(--muse-line-height-50);  /* 28px */
  color: var(--muse-color-text-subtle);
  margin: 0 0 40px;
}
.lp-hero__list { list-style: none; margin: 0; padding: 0; display: grid; gap: 32px; }
.lp-hero__item { display: flex; gap: 16px; align-items: flex-start; }
.lp-hero__check {
  flex: 0 0 auto;
  color: var(--muse-color-accent);          /* Cisco Blue check */
  font-weight: var(--muse-font-weight-semibold);
  font-size: var(--muse-font-size-50);
  line-height: var(--muse-line-height-50);
}
.lp-hero__item-title {
  font-size: var(--muse-font-size-40);
  line-height: var(--muse-line-height-50);
  font-weight: var(--muse-font-weight-semibold);
  color: var(--muse-color-text);
  margin: 0 0 6px;
}
.lp-hero__item-body {
  font-size: var(--muse-font-size-40);
  line-height: var(--muse-line-height-50);
  color: var(--muse-color-text-subtle);
  margin: 0;
}

/* ---------- FORM CARD ---------- */
.lp-form { flex: 0 1 452px; }
.lp-form__card {
  background: var(--muse-color-surface);    /* white (light mode) */
  border-radius: var(--muse-radius-50);     /* 16px */
  padding: 40px;
}
.lp-form__title {
  font-size: var(--muse-font-size-60);      /* 24px */
  line-height: var(--muse-line-height-60);  /* 32px */
  font-weight: var(--muse-font-weight-semibold);
  color: var(--muse-color-text);
  margin: 0 0 24px;
}
.lp-form__terms {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 24px;
  font-size: var(--muse-font-size-30);
  line-height: var(--muse-line-height-30);
  font-weight: var(--muse-font-weight-semibold);
  color: var(--muse-color-text);
  text-decoration: none;
}
.lp-form__terms:hover { color: var(--muse-color-text-hover); }

/* ---------- RESPONSIVE ---------- */
@media (max-width: 900px) {
  .lp-page { padding: 32px; gap: 32px; }
  .lp-hero__title { font-size: var(--muse-font-size-110); line-height: var(--muse-line-height-110); }
  .lp-form { flex: 1 1 100%; }
}


3. Implementation notes — where everything goes in Marketo

A. Building the form (Marketo → Design Studio → Forms)


Create the form with these fields in order: First Name, Last Name, Email, Country (select), Company, Job Role (select), [custom] Testing before Feb 2027 (select), [consent] checkbox, submit label = "Enter to win".
For the 3 selects, add a non-selectable prompt as the first option ("Select a country", etc.) and your placeholder dummy options. Swap in real picklist values anytime later — no code change.
For Country, consider mapping to Marketo's built-in Country field to get the full list for free.
Set required/optional per field (drives the error styling). Let me know which dropdowns are required.

B. Placing the CSS


Put the token block + mode classes + form overrides in the landing page template <head> (or the page's custom head HTML). Order: tokens → mode classes → form overrides → layout CSS.
The Inter <link> goes in the same <head>, before the CSS.

C. Embedding the form


Use the Embed Code form of the Marketo form (the <form id="mktoForm_XXXX"> + MktoForms2.loadForm(...) snippet) inside the .lp-form__card, replacing my placeholder <form id="mktoForm_1234">.
Because Marketo writes inline styles after load, the !important rules above are intentional — they win the cascade. If any single element still resists, the bulletproof fallback is the Forms 2.0 whenRendered callback to strip Marketo's stylesheet; flag me and I'll add it.

D. The terms link


Lives in the LP HTML (outside the form), already styled. Point its href at your T&Cs.


Two small confirmations / flags

Dropdown chevron color is hard-coded #07182D for the light card (SVGs can't read CSS vars inline). Fine as-is for this design. If you ever theme the form dark, ping me for the white-chevron variant.
Which of the 3 dropdowns (and the checkbox) are required? Only thing left that affects validation styling — and it's not blocking.

Want me to bundle all of this into a single paste-ready <style> block in the correct order next, so you've got one clean asset to drop into the Marketo template head?



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
yes, that would be great! i think we can just use the default Marketo styling for the required fields - i'm not sure which will be hard requirements yet


CIRCUIT | Claude Opus 4.8
Perfect — and that's a sensible call. Letting Marketo handle the required-field asterisks and validation messages with its defaults means you can flip fields required/optional freely later without touching anything we wrote. My error token styling will still kick in when a field does validate (it just inherits cleanly), but you don't need to configure anything special.


Here's the single paste-ready <style> block, assembled in the correct cascade order: tokens → mode classes → form overrides → layout. I've kept the Inter <link> separate since it's a <link>, not CSS — it goes in the same <head>, just above the <style>.


Step 1 — Font (paste in <head>, before the <style>)

html
Copy Code
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">

Step 2 — The complete stylesheet (paste in <head>, after the font link)

html
Copy Code
<style>
/* ════════════════════════════════════════════════════════════
   CISCO MUSE TOKENS + CCNA LANDING PAGE + MARKETO FORM
   Cascade order: 1) scale tokens  2) color modes
                  3) form overrides 4) page layout
   ════════════════════════════════════════════════════════════ */

/* ───────── 1. SCALE TOKENS (mode-independent) ───────── */
:root {
  /* Font family */
  --muse-font-family-default: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;

  /* Font weights */
  --muse-font-weight-regular: 400;
  --muse-font-weight-medium: 500;
  --muse-font-weight-semibold: 600;

  /* Font sizes */
  --muse-font-size-10: 12px;
  --muse-font-size-20: 14px;
  --muse-font-size-30: 16px;
  --muse-font-size-40: 18px;
  --muse-font-size-50: 20px;
  --muse-font-size-60: 24px;
  --muse-font-size-70: 28px;
  --muse-font-size-80: 32px;
  --muse-font-size-90: 36px;
  --muse-font-size-100: 40px;
  --muse-font-size-110: 48px;
  --muse-font-size-120: 60px;
  --muse-font-size-130: 76px;

  /* Line heights */
  --muse-line-height-10: 16px;
  --muse-line-height-20: 20px;
  --muse-line-height-30: 24px;
  --muse-line-height-40: 26px;
  --muse-line-height-50: 28px;
  --muse-line-height-60: 32px;
  --muse-line-height-70: 36px;
  --muse-line-height-80: 40px;
  --muse-line-height-90: 44px;
  --muse-line-height-100: 48px;
  --muse-line-height-110: 56px;
  --muse-line-height-120: 68px;
  --muse-line-height-130: 84px;

  /* Corner radii */
  --muse-radius-0: 0px;
  --muse-radius-10: 2px;
  --muse-radius-20: 4px;
  --muse-radius-30: 8px;
  --muse-radius-40: 12px;
  --muse-radius-50: 16px;
  --muse-radius-60: 20px;
  --muse-radius-circle: 100px;
}

/* ───────── 2. COLOR MODES ───────── */
.muse-light {
  --muse-color-surface: #FFFFFF;
  --muse-color-surface-raised: #F2F5F7;
  --muse-color-surface-inverse: #07182D;
  --muse-color-text: #07182D;
  --muse-color-text-subtle: #536070;
  --muse-color-text-inverse: #FFFFFF;
  --muse-color-text-on-accent: #FFFFFF;
  --muse-color-text-accent: #0A60FF;
  --muse-color-text-hover: #124FC9;
  --muse-color-accent: #0A60FF;
  --muse-color-accent-hover: #124FC9;
  --muse-color-accent-tint: #478EFF;
  --muse-color-accent-weakest: #E0EEFF;
  --muse-color-border: #B9C1C9;
  --muse-color-border-interactive: #848D99;
  --muse-color-border-hover: #314257;
  --muse-color-border-accent: #0A60FF;
  --muse-color-success: #3D851C;
  --muse-color-success-secondary: #E3F7DA;
  --muse-color-error: #D91821;
  --muse-color-error-secondary: #FFE8EA;
  --muse-color-warning: #FF9000;
  --muse-color-warning-secondary: #FFF8F0;
  --muse-color-info: #0A60FF;
  --muse-color-info-secondary: #E0EEFF;
  --muse-color-glow: #E0EEFF;
}
.muse-gray {
  --muse-color-surface: #F2F5F7;
  --muse-color-surface-raised: #E1E6EB;
  --muse-color-surface-inverse: #07182D;
  --muse-color-text: #07182D;
  --muse-color-text-subtle: #536070;
  --muse-color-text-inverse: #FFFFFF;
  --muse-color-text-on-accent: #FFFFFF;
  --muse-color-text-accent: #0A60FF;
  --muse-color-text-hover: #124FC9;
  --muse-color-accent: #0A60FF;
  --muse-color-accent-hover: #124FC9;
  --muse-color-accent-tint: #478EFF;
  --muse-color-accent-weakest: #E0EEFF;
  --muse-color-border: #A1A9B2;
  --muse-color-border-interactive: #848D99;
  --muse-color-border-hover: #314257;
  --muse-color-border-accent: #0A60FF;
  --muse-color-success: #3D851C;
  --muse-color-success-secondary: #E3F7DA;
  --muse-color-error: #D91821;
  --muse-color-error-secondary: #FFE8EA;
  --muse-color-warning: #FF9000;
  --muse-color-warning-secondary: #FFF8F0;
  --muse-color-info: #0A60FF;
  --muse-color-info-secondary: #E0EEFF;
  --muse-color-glow: #E0EEFF;
}
.muse-dark {
  --muse-color-surface: #07182D;
  --muse-color-surface-raised: #16283D;
  --muse-color-surface-inverse: #FFFFFF;
  --muse-color-text: #FFFFFF;
  --muse-color-text-subtle: rgba(255, 255, 255, 0.85);
  --muse-color-text-inverse: #07182D;
  --muse-color-text-on-accent: #FFFFFF;
  --muse-color-text-accent: #478EFF;
  --muse-color-text-hover: #FFFFFF;
  --muse-color-accent: #0A60FF;
  --muse-color-accent-hover: #124FC9;
  --muse-color-accent-tint: #478EFF;
  --muse-color-accent-weakest: #E0EEFF;
  --muse-color-border: #536070;
  --muse-color-border-interactive: #848D99;
  --muse-color-border-hover: #FFFFFF;
  --muse-color-border-accent: #478EFF;
  --muse-color-success: #3D851C;
  --muse-color-success-secondary: #133305;
  --muse-color-error: #F54952;
  --muse-color-error-secondary: #4A080B;
  --muse-color-warning: #FFA838;
  --muse-color-warning-secondary: #472C02;
  --muse-color-info: #0A60FF;
  --muse-color-info-secondary: #12275C;
  --muse-color-glow: rgba(10, 96, 255, 0.40);
}
.muse-contrast-light {
  --muse-color-surface: #FFFFFF;
  --muse-color-surface-raised: #F2F5F7;
  --muse-color-surface-inverse: #07182D;
  --muse-color-text: #07182D;
  --muse-color-text-subtle: #536070;
  --muse-color-text-inverse: #FFFFFF;
  --muse-color-text-on-accent: #FFFFFF;
  --muse-color-text-accent: #07182D;
  --muse-color-text-hover: #16283D;
  --muse-color-accent: #07182D;
  --muse-color-accent-hover: #16283D;
  --muse-color-accent-tint: #16283D;
  --muse-color-accent-weakest: #F2F5F7;
  --muse-color-border: #314257;
  --muse-color-border-interactive: #536070;
  --muse-color-border-hover: #07182D;
  --muse-color-border-accent: #07182D;
  --muse-color-success: #5CAD37;
  --muse-color-success-secondary: #E3F7DA;
  --muse-color-error: #F54952;
  --muse-color-error-secondary: #FFE8EA;
  --muse-color-warning: #FF9000;
  --muse-color-warning-secondary: #FFF8F0;
  --muse-color-info: #0A60FF;
  --muse-color-info-secondary: #E0EEFF;
  --muse-color-glow: #E0EEFF;
}
.muse-contrast-dark {
  --muse-color-surface: #000000;
  --muse-color-surface-raised: #07182D;
  --muse-color-surface-inverse: #FFFFFF;
  --muse-color-text: #FFFFFF;
  --muse-color-text-subtle: #E1E6EB;
  --muse-color-text-inverse: #07182D;
  --muse-color-text-on-accent: #07182D;
  --muse-color-text-accent: #FFFFFF;
  --muse-color-text-hover: #FFFFFF;
  --muse-color-accent: #FFFFFF;
  --muse-color-accent-hover: #E1E6EB;
  --muse-color-accent-tint: #E1E6EB;
  --muse-color-accent-weakest: #07182D;
  --muse-color-border: #314257;
  --muse-color-border-interactive: #536070;
  --muse-color-border-hover: #FFFFFF;
  --muse-color-border-accent: #FFFFFF;
  --muse-color-success: #5CAD37;
  --muse-color-success-secondary: #133305;
  --muse-color-error: #F54952;
  --muse-color-error-secondary: #4A080B;
  --muse-color-warning: #FFA838;
  --muse-color-warning-secondary: #472C02;
  --muse-color-info: #0A60FF;
  --muse-color-info-secondary: #12275C;
  --muse-color-glow: rgba(10, 96, 255, 0.40);
}

/* ───────── 3. MARKETO FORM OVERRIDES ───────── */
.mktoForm,
.mktoForm * {
  font-family: var(--muse-font-family-default) !important;
  box-sizing: border-box;
}
.mktoForm {
  width: 100% !important;
  color: var(--muse-color-text);
}
.mktoForm .mktoFormRow,
.mktoForm .mktoFormCol,
.mktoForm .mktoFieldWrap,
.mktoForm .mktoField,
.mktoForm .mktoLogicalField {
  width: 100% !important;
  float: none !important;
  margin: 0 !important;
}
.mktoForm .mktoOffset,
.mktoForm .mktoGutter { display: none !important; }
.mktoForm .mktoFormRow { margin-bottom: 16px !important; }

/* Labels */
.mktoForm .mktoLabel {
  display: block !important;
  width: auto !important;
  margin-bottom: 6px !important;
  padding: 0 !important;
  font-size: var(--muse-font-size-30);
  line-height: var(--muse-line-height-30);
  font-weight: var(--muse-font-weight-regular);
  color: var(--muse-color-text-subtle);
}
.mktoForm .mktoAsterix { color: var(--muse-color-error); display: inline; }

/* Inputs + selects */
.mktoForm input[type="text"],
.mktoForm input[type="email"],
.mktoForm input[type="tel"],
.mktoForm input[type="url"],
.mktoForm input[type="number"],
.mktoForm select.mktoField,
.mktoForm textarea.mktoField {
  width: 100% !important;
  height: auto !important;
  padding: 12px 16px !important;
  font-size: var(--muse-font-size-30);
  line-height: var(--muse-line-height-30);
  color: var(--muse-color-text);
  background-color: var(--muse-color-surface);
  border: 1px solid var(--muse-color-border) !important;
  border-radius: var(--muse-radius-30) !important;
  box-shadow: none !important;
  transition: border-color .15s ease, box-shadow .15s ease;
  appearance: none;
  -webkit-appearance: none;
}
.mktoForm input::placeholder,
.mktoForm textarea::placeholder {
  color: var(--muse-color-text-subtle);
  opacity: 1;
}
.mktoForm select.mktoField:invalid,
.mktoForm select.mktoField option[value=""] {
  color: var(--muse-color-text-subtle);
}
.mktoForm input:hover,
.mktoForm select.mktoField:hover {
  border-color: var(--muse-color-border-interactive) !important;
}
.mktoForm input:focus,
.mktoForm select.mktoField:focus,
.mktoForm textarea:focus {
  outline: none !important;
  border-color: var(--muse-color-accent) !important;
  box-shadow: 0 0 0 3px var(--muse-color-glow) !important;
}

/* Custom dropdown chevron (light-card stroke #07182D) */
.mktoForm select.mktoField {
  padding-right: 44px !important;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%2307182D' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'/></svg>");
  background-repeat: no-repeat;
  background-position: right 16px center;
  background-size: 20px 20px;
  cursor: pointer;
}

/* Consent checkbox */
.mktoForm .mktoCheckboxList {
  width: 100% !important;
  padding: 0 !important;
  display: flex;
  align-items: flex-start;
  gap: 12px;
}
.mktoForm .mktoCheckboxList input[type="checkbox"] {
  appearance: none;
  -webkit-appearance: none;
  flex: 0 0 auto;
  width: 20px;
  height: 20px;
  margin: 2px 0 0 0;
  border: 1px solid var(--muse-color-border-interactive);
  border-radius: var(--muse-radius-20);
  background: var(--muse-color-surface);
  cursor: pointer;
  position: relative;
}
.mktoForm .mktoCheckboxList input[type="checkbox"]:checked {
  background: var(--muse-color-accent);
  border-color: var(--muse-color-accent);
}
.mktoForm .mktoCheckboxList input[type="checkbox"]:checked::after {
  content: "";
  position: absolute;
  left: 6px; top: 2px;
  width: 6px; height: 11px;
  border: solid var(--muse-color-text-on-accent);
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}
.mktoForm .mktoCheckboxList + .mktoLabel,
.mktoForm .mktoCheckboxList label {
  font-size: var(--muse-font-size-30);
  line-height: var(--muse-line-height-30);
  color: var(--muse-color-text);
  font-weight: var(--muse-font-weight-regular);
}

/* Submit button */
.mktoForm .mktoButtonWrap,
.mktoForm .mktoButtonRow {
  width: 100% !important;
  margin: 8px 0 0 0 !important;
}
.mktoForm .mktoButtonWrap .mktoButton {
  width: 100% !important;
  padding: 14px 24px !important;
  font-family: var(--muse-font-family-default) !important;
  font-size: var(--muse-font-size-40);
  line-height: var(--muse-line-height-30);
  font-weight: var(--muse-font-weight-semibold);
  color: var(--muse-color-text-on-accent) !important;
  background: var(--muse-color-accent) !important;
  background-image: none !important;
  border: none !important;
  border-radius: var(--muse-radius-circle) !important;
  cursor: pointer;
  transition: background-color .15s ease;
}
.mktoForm .mktoButtonWrap .mktoButton:hover,
.mktoForm .mktoButtonWrap .mktoButton:focus {
  background: var(--muse-color-accent-hover) !important;
}

/* Inline validation (Marketo defaults left largely intact) */
.mktoForm .mktoError .mktoErrorMsg {
  margin-top: 6px;
  font-size: var(--muse-font-size-20);
  line-height: var(--muse-line-height-20);
  color: var(--muse-color-error);
  background: none;
  border: none;
  box-shadow: none;
  text-shadow: none;
}
.mktoForm .mktoField.mktoInvalid {
  border-color: var(--muse-color-error) !important;
}

/* ───────── 4. PAGE LAYOUT ───────── */
.lp-page {
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
  min-height: 100vh;
  padding: 64px;
  background: var(--muse-color-surface);
  /* TODO (your team): add bottom-right Cisco Blue glow gradient */
}
.lp-hero { flex: 1 1 480px; max-width: 600px; }
.lp-hero__title {
  font-size: var(--muse-font-size-130);
  line-height: var(--muse-line-height-130);
  font-weight: var(--muse-font-weight-semibold);
  color: var(--muse-color-text);
  margin: 0 0 24px;
}
.lp-hero__intro {
  font-size: var(--muse-font-size-40);
  line-height: var(--muse-line-height-50);
  color: var(--muse-color-text-subtle);
  margin: 0 0 40px;
}
.lp-hero__list { list-style: none; margin: 0; padding: 0; display: grid; gap: 32px; }
.lp-hero__item { display: flex; gap: 16px; align-items: flex-start; }
.lp-hero__check {
  flex: 0 0 auto;
  color: var(--muse-color-accent);
  font-weight: var(--muse-font-weight-semibold);
  font-size: var(--muse-font-size-50);
  line-height: var(--muse-line-height-50);
}
.lp-hero__item-title {
  font-size: var(--muse-font-size-40);
  line-height: var(--muse-line-height-50);
  font-weight: var(--muse-font-weight-semibold);
  color: var(--muse-color-text);
  margin: 0 0 6px;
}
.lp-hero__item-body {
  font-size: var(--muse-font-size-40);
  line-height: var(--muse-line-height-50);
  color: var(--muse-color-text-subtle);
  margin: 0;
}
.lp-form { flex: 0 1 452px; }
.lp-form__card {
  background: var(--muse-color-surface);
  border-radius: var(--muse-radius-50);
  padding: 40px;
}
.lp-form__title {
  font-size: var(--muse-font-size-60);
  line-height: var(--muse-line-height-60);
  font-weight: var(--muse-font-weight-semibold);
  color: var(--muse-color-text);
  margin: 0 0 24px;
}
.lp-form__terms {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 24px;
  font-size: var(--muse-font-size-30);
  line-height: var(--muse-line-height-30);
  font-weight: var(--muse-font-weight-semibold);
  color: var(--muse-color-text);
  text-decoration: none;
}
.lp-form__terms:hover { color: var(--muse-color-text-hover); }

@media (max-width: 900px) {
  .lp-page { padding: 32px; gap: 32px; }
  .lp-hero__title { font-size: var(--muse-font-size-110); line-height: var(--muse-line-height-110); }
  .lp-form { flex: 1 1 100%; }
}
</style>

Step 3 — Page HTML (in the LP body)

html
Copy Code
<div class="lp-page muse-dark">
  <section class="lp-hero">
    <h1 class="lp-hero__title">Stay on track for CCNA success</h1>
    <p class="lp-hero__intro">You're already on the way to your CCNA. Finish what you started with expert guidance, curated resources, and a chance to win the CCNA Learning Path for free.</p>
    <ul class="lp-hero__list">
      <li class="lp-hero__item">
        <span class="lp-hero__check" aria-hidden="true">✓</span>
        <div>
          <p class="lp-hero__item-title">The current CCNA will get you where you want to be now.</p>
          <p class="lp-hero__item-body">Don't wait for Feb 3, 2027. The current CCNA is recognized as the gold standard of industry certifications — and within reach.</p>
        </div>
      </li>
      <li class="lp-hero__item">
        <span class="lp-hero__check" aria-hidden="true">✓</span>
        <div>
          <p class="lp-hero__item-title">Find everything you need from the experts who know what it takes to pass</p>
          <p class="lp-hero__item-body">We've got tutorials, guides, and more to help you gain the skills, knowledge, and confidence to succeed.</p>
        </div>
      </li>
      <li class="lp-hero__item">
        <span class="lp-hero__check" aria-hidden="true">✓</span>
        <div>
          <p class="lp-hero__item-title">Take advantage of special offers on the official Cisco training materials you need to ace the exam</p>
          <p class="lp-hero__item-body">Watch for promotions and special offers to help you finish strong and earn your CCNA.</p>
        </div>
      </li>
    </ul>
  </section>

  <section class="lp-form muse-light">
    <div class="lp-form__card">
      <h2 class="lp-form__title">Enter to win the CCNA Learning Path for free!</h2>
      <form id="mktoForm_1234"></form>
      <a class="lp-form__terms" href="#">Read terms and conditions <span aria-hidden="true">›</span></a>
    </div>
  </section>
</div>


Quick recap of where things stand

✅ One paste-ready <style> block, correct cascade order
✅ All 5 modes included; page is dark, form card is light
✅ Form fully styled to your screenshot; required-field handling left to Marketo defaults (your call — keeps fields flexible)
✅ Hero structurally complete, visually plain for your team to style
🔲 You: replace mktoForm_1234 with your real form ID + embed snippet, build the fields/placeholders in Marketo, add the hero glow treatment, point the terms link

Two things to verify on first render

Inter loading — confirm the Google Fonts link isn't blocked by your CSP; if your team self-hosts fonts, swap the <link> for an @font-face and I'll adjust.
!important holding — Marketo styles load after the DOM; if any element still resists (rare, usually the button gradient), ping me and I'll add the Forms 2.0 whenRendered cleanup callback.

Want me to put together a short QA checklist for after you wire it up in Marketo — the specific things to eyeball against your Figma (spacing, radii, focus states, mobile stacking)? That tends to catch the small drift between a styled shell and the live Marketo render.



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
should we hold on the QA checklist until after we have the rest of the page built? i assume we will want to ensure everythihng else works as well -- responsiveness, hovers, etc.


CIRCUIT | Claude Opus 4.8
That's exactly the right instinct — hold the QA checklist until the full page is built. A QA pass is only as good as the thing it's testing, and right now we'd be checking a half-built page. Better to do one comprehensive sweep at the end that covers everything in context.


Here's my thinking on why waiting wins:


QA is most valuable when the page is whole


Responsiveness can't really be validated piecemeal — the hero and form interact at breakpoints (the form drops below the hero at ≤900px, spacing collapses, the title scales down). You need both finished zones present to confirm the stacking and reflow actually behave.
Hovers, focus states, transitions — some of these only reveal issues once real content and the live Marketo render are in place (e.g., the focus glow against the actual card, button hover after Marketo's inline styles load).
Cross-mode behavior — if any section ends up using a different .muse-* mode in the final hero design, we'll want to eyeball those in the same pass rather than re-testing twice.

What still needs to happen before QA makes sense


Hero final styling — your team picks the design option and applies the real visual treatment (the glow gradient, spacing, any imagery).
Marketo build — form fields created, placeholders/picklists in, real form ID embedded, terms link pointed.
Any remaining page elements — header/nav, footer, legal, tracking, etc., if those are in scope (haven't come up yet — are they?).

So a smarter sequence:


Finish the hero visual implementation (together, as you described)
Build + embed the form in Marketo
Add any outstanding page chrome
Then one full QA checklist — responsiveness, hovers/focus, mode rendering, mobile stacking, Marketo inline-style conflicts, font loading, accessibility (contrast, focus visibility, label associations)

When we get there, I'll tailor the checklist to this page specifically — mapped against your Figma, with the exact breakpoints, tokens, and Marketo gotchas we've already flagged — rather than a generic list.


So: good call, let's park it. A couple of questions to line up the next step:


Which piece do you want to tackle next — the hero visual design, or the Marketo form build? I'd lean toward the hero, since the form is essentially done on our end and just needs to be built in the Marketo UI (which is your environment, not something I generate).
Are there other page elements in scope (global header/nav, footer, cookie/consent banner, etc.) that we haven't accounted for yet? Worth knowing now so the QA pass at the end covers the whole thing.
For the hero, do you want to start narrowing the design options, or work through the glow gradient / background treatment first?

Whenever you're ready, just point me at the next piece.



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
before we go any further, we have more more thing to resolve. how should we be compiling files? since this is a single page it won't be much, but we've got the code and some documentation. ordinarily i would open up a repo and commit whenever we make changes, but my request for a github access is still pending. i want to make sure we're doing some sort of version control but don't know of other options we could use


CIRCUIT | Claude Opus 4.8
Good call to sort this out before the page grows — even a single-page project accumulates enough (CSS, HTML, embed snippet, implementation notes, QA checklist later) that ad-hoc file naming gets messy fast. Let me lay out the realistic options while GitHub access is pending, then suggest a pragmatic path.


First, a scoping note

I should be straight about my own limits here: I can't host files, create repos, or persist anything between our sessions. I generate code/text in-chat; you own where it lives. So whatever we choose, the system of record is on your side. My job is to make handoffs clean (clear filenames, version headers in the files themselves).


Options while GitHub access is pending

1. A different Git host you may already have access to
Before reaching for non-Git tools, check whether your org provisions any of these — you might already be entitled without a new request:


GitLab or Bitbucket — many orgs run one alongside or instead of GitHub.
Azure DevOps Repos — common in Microsoft-stack environments.

These give you real version control today if access exists. Worth a quick check with whoever's processing the GitHub request — they may be able to point you to an already-available alternative.


2. Local Git, no remote (works right now, zero approvals)
You don't actually need GitHub to use Git. You can:


git init a local folder, commit as you go.
When your GitHub (or GitLab/etc.) access lands, add the remote and git push the whole history up — nothing is lost, all your commits transfer.

This is genuinely the cleanest stopgap: you get true version control immediately, and it migrates seamlessly later. The only gap is off-machine backup, which you can cover by also dropping the folder in your approved cloud storage (below).


3. Cloud storage with built-in versioning (lowest friction)
If standing up Git feels heavier than you want for one page, most enterprise file stores keep version history automatically:


SharePoint / OneDrive, Google Drive, Box, Dropbox — all retain prior versions and let you restore.
Pair with a disciplined naming convention and you've got "good enough" version control for a project this size.

This isn't as rigorous as Git (no branches, no diffs, no commit messages), but for a single landing page it's often sufficient — and it requires no new approvals if you already use one of these.


4. A combination (my actual recommendation)
For this project specifically:


Local Git repo now for real history + diffs + commit messages.
Mirror the folder to your approved cloud storage for backup and easy sharing with teammates.
Push to GitHub (or whichever remote) the moment access is granted — your full local history goes with it.

You get rigor and backup and a clean migration path, with nothing blocked on the pending request.


Suggested folder + file structure

Whatever host you land on, here's a sane layout for what we've built:


Copy Code
ccna-landing-page/
├── README.md                      ← what this is, status, how to deploy in Marketo
├── src/
│   ├── head-styles.html           ← the <style> block (tokens + form + layout)
│   ├── head-font.html             ← the Inter <link> tags
│   └── page-body.html             ← the .lp-page HTML
├── docs/
│   ├── implementation-notes.md    ← where each piece goes in Marketo
│   ├── tokens-reference.md        ← the token tables (sources, modes)
│   └── qa-checklist.md            ← (later)
└── assets/
    └── (hero imagery, glow, favicons, etc.)

A few good habits regardless of tool

Version header in each file — a comment at the top: /* CCNA LP — head-styles — v0.3 — 2026-06-17 */. Cheap, and disambiguates copies fast.
One source of truth for the CSS — since the big <style> block is the heart of this, treat head-styles.html as canonical and never edit it in two places.
A short changelog in the README — date, what changed, why. Even three lines per change beats reconstructing history later.
Don't store secrets — the Marketo form ID is fine, but keep any Munchkin/API keys out of committed files.


Quick questions so I can match how we hand off going forward:


Do you have access to GitLab, Bitbucket, or Azure DevOps in the meantime, or an approved cloud store (SharePoint/Box/etc.)?
Want me to start every code artifact with a version header + a tiny changelog block so the files self-document as we iterate?
Should I draft a starter README.md for the project now, capturing status and the Marketo deploy steps so far? That'd give your repo/folder a sensible anchor from day one.


Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
i have sharepoint, and yes to 2 and 3


CIRCUIT | Claude Opus 4.8
SharePoint works well for this — it versions automatically, you can share with the team without anyone needing repo access, and it requires no pending approval. When GitHub (or another Git host) comes through, you can move the folder over and pick up Git history from that point forward.


Here's the setup.


How to use SharePoint as your version control

A few habits make SharePoint's built-in versioning actually useful rather than just "files in a folder":


Turn on/confirm version history — In the document library: Settings → Library settings → Versioning settings → Create major versions. Most enterprise libraries have this on by default, but confirm it. This is what lets you restore prior versions.
Edit in place, don't duplicate — Open and save the same file rather than creating head-styles-v2.html, head-styles-FINAL.html, etc. SharePoint tracks each save as a version, so duplicating files defeats the purpose and creates exactly the mess you're trying to avoid.
Use the comment field on check-in — If your library uses check-out/check-in, add a one-line note on check-in ("bumped form button to pill radius"). That becomes your commit message.
The version header + changelog (below) is your portable backup — it travels with the file even if it's emailed, copied, or migrated to Git later, so your history isn't only trapped in SharePoint's metadata.

Item 2: Version headers + changelog blocks

Going forward, every code artifact I produce will open with a header, and the canonical files will carry a short changelog. Here's the convention:


For the CSS/HTML <style> block:


html
Copy Code
<!-- ============================================================
     CCNA Landing Page — head-styles
     Version:  v0.3
     Updated:  2026-06-17
     Author:   Kate Billerbeck
     Source:   Cisco MUSE tokens (Typography, Object Styles, 5 color modes)
     ------------------------------------------------------------
     CHANGELOG
     v0.3  2026-06-17  Bundled tokens + form overrides + layout into
                       single cascade-ordered block. Form final;
                       hero structural only.
     v0.2  2026-06-17  Added 5-mode color classes + Marketo form CSS.
     v0.1  2026-06-17  Initial token block (typography, radii) + Inter.
     ============================================================ -->

I'll bump the version and add a changelog line every time we change that file, so you can paste the latest in wholesale and the history rides along inside it.



One note: the date/time I have is 2026-06-17 based on this session. If you're iterating across multiple days, just adjust the dates — or tell me the date each session and I'll stamp it correctly.



Item 3: Starter README.md

Here's your project anchor. Drop this in the root of the SharePoint folder as README.md (or README.txt / a SharePoint page if you prefer — Markdown renders cleanly in most modern SharePoint setups, but plain text is a safe fallback).


markdown
Copy Code
# CCNA Learning Path — Landing Page (Marketo)

A single Adobe Marketo Engage landing page with a native Marketo form,
styled to Cisco brand tokens (MUSE). External to cisco.com; theming is
applied at the component level via mode classes.

---

## Status
| Area | State |
|------|-------|
| Design tokens (typography, radii, color) | ✅ Final — 5 color modes |
| Marketo form CSS (styling) | ✅ Final |
| Form fields / picklists in Marketo | 🔲 To build (placeholders defined) |
| Hero section | 🟡 Structural only — visual design TBD |
| Glow / background treatment | 🔲 To add (your team) |
| Terms & conditions link target | 🔲 To point at real URL |
| QA pass | 🔲 Deferred until full page is built |

---

## File map

ccna-landing-page/
├── README.md ← this file
├── src/
│ ├── head-font.html ← Inter <link> tags (goes in <head>)
│ ├── head-styles.html ← <style> block: tokens + form + layout (goes in <head>)
│ └── page-body.html ← .lp-page HTML (goes in LP body)
├── docs/
│ ├── implementation-notes.md ← where each piece goes in Marketo
│ ├── tokens-reference.md ← token tables + sources
│ └── qa-checklist.md ← (added at QA stage)
└── assets/ ← hero imagery, glow, favicons, etc.


Copy Code

---

## Deploy steps (Marketo)
1. **Fonts:** paste `head-font.html` into the LP template `<head>`.
2. **Styles:** paste `head-styles.html` into the `<head>`, AFTER the font link.
   Cascade order inside the block: scale tokens → color modes → form overrides → layout.
3. **Body:** paste `page-body.html` into the LP body.
4. **Form:** build the form in Design Studio → Forms with fields in order:
   First Name, Last Name, Email, Country (select), Company, Job Role (select),
   Testing-before-Feb-2027 (select), Consent checkbox, submit = "Enter to win".
   - Dropdowns use placeholder prompts + dummy options; swap in real picklist
     values anytime (no code change).
   - Consider mapping Country to Marketo's built-in Country field for the full list.
   - Required/optional left to Marketo defaults — set per field as needed.
5. **Embed:** replace `mktoForm_1234` in `page-body.html` with the real form ID
   and add the Forms 2.0 embed snippet.
6. **Terms link:** point `.lp-form__terms` href at the real T&C URL.

---

## Theming notes
- Page wrapper = `.muse-dark`; form card = `.muse-light`.
- Components reference only semantic vars (`--muse-color-*`), never raw hex,
  so any section can be re-themed by changing its wrapper class.
- 5 modes available: light, gray, dark, contrast-light, contrast-dark.

---

## Known flags / open items
- Dropdown chevron stroke is hard-coded `#07182D` (light card). If the form
  is ever placed in dark mode, swap to a white-stroke SVG.
- `!important` is used on form rules to win against Marketo's inline styles.
  If any element resists on live render, add a Forms 2.0 `whenRendered` cleanup.
- Confirm Inter loads (CSP) — self-host via @font-face if the Google Fonts
  link is blocked.

---

## Changelog
- **2026-06-17** — Initial project setup. Tokens, form CSS, page skeleton, README.

I've pre-filled the status table and known-flags from everything we've worked through, so it's an accurate snapshot rather than a blank template. Update the status icons as you go and add changelog lines with dates.



A couple of things to make this airtight:


Filenames — I've referenced head-font.html, head-styles.html, page-body.html in the README. Want me to re-output the three code artifacts with matching version headers so your src/ folder is consistent from the first save? (Right now the big <style> block from my last message doesn't yet carry the header.)
Docs — should I draft the implementation-notes.md and tokens-reference.md now too, so docs/ is populated and your SharePoint folder is complete before we move on to the hero? The token reference in particular is worth capturing while the sourcing is fresh.

Once your folder's set up, we can get back to the hero. Just say the word on the two items above.



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
yes, and yes! should i be setting up a local git repository as well? i think storing things in sharepoint is fine, but i want to work in vs code as much as possible and it seems like it would be easier to have my repo set up locally


CIRCUIT | Claude Opus 4.8
Yes — setting up a local Git repo is a genuinely good idea, and it actually pairs better with your "work in VS Code as much as possible" goal than SharePoint alone does. Let me explain the fit, then give you the artifacts.


Local Git + SharePoint: how they complement each other

These aren't competing choices — they cover different needs:


Local Git	SharePoint
Strength	Real version control: diffs, commit messages, branches, full history	Backup, team sharing, no-approval-needed, auto-versioning
VS Code fit	Native — Source Control panel, inline diffs, commit from the editor	Just a synced folder
Migration	git push to GitHub later carries all history	N/A

The recommended arrangement:


Local Git repo is your working copy — you edit in VS Code, commit as you go, get proper diffs and messages.
SharePoint is your backup + sharing layer — so the team can see/grab files and you're covered off-machine.

One important caution about combining them

Don't put the Git repo inside a folder that SharePoint/OneDrive actively syncs, if you can avoid it. The sync client and Git's .git folder can step on each other — sync conflicts, locked files, occasionally a corrupted .git. Two clean ways to avoid that:


Keep the working repo outside the synced path (e.g., C:\dev\ccna-landing-page), and periodically copy the source files (not the .git folder) into SharePoint — or just rely on the future GitHub remote for the off-machine copy once it lands.
If you do keep it in the synced folder, add .git/ to the sync client's exclusion list so it never tries to sync the internal Git database.

Option 1 is the cleaner habit for a developer workflow.


Setting it up (works today, no approvals)

bash
Copy
# in your project folder, in the VS Code terminal
git init
git add .
git commit -m "Initial commit: tokens, form CSS, page skeleton, docs"

That's it — you have full version control immediately. When GitHub (or GitLab/Azure DevOps) access comes through:


bash
Copy Code
git remote add origin <your-repo-url>
git branch -M main
git push -u origin main

…and your entire local history transfers. Nothing lost.


A .gitignore to start with

Drop this in the repo root so you don't commit noise:


gitignore
Copy
# OS / editor cruft
.DS_Store
Thumbs.db
.vscode/

# Don't commit secrets — Munchkin/API keys, etc.
*.env
secrets.*

# If the repo lives in a synced folder, keep sync metadata out
~$*


Note the .vscode/ exclusion is optional — some teams do commit shared workspace settings. If you want consistent formatting across teammates later, we can commit a small .vscode/settings.json instead. Your call.




Now, the three things I owe you. Here they are with version headers, ready for src/ and docs/.


src/head-font.html

html
Copy
<!-- ============================================================
     CCNA Landing Page — head-font
     Version:  v0.1
     Updated:  2026-06-17
     Author:   Kate Billerbeck
     Purpose:  Inter web font (weights 400/500/600 per MUSE typography).
               Paste into the LP template <head>, BEFORE head-styles.
     ------------------------------------------------------------
     CHANGELOG
     v0.1  2026-06-17  Initial Inter <link> include.
     ============================================================ -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">

src/head-styles.html

html
Copy
<!-- ============================================================
     CCNA Landing Page — head-styles
     Version:  v0.3
     Updated:  2026-06-17
     Author:   Kate Billerbeck
     Source:   Cisco MUSE tokens (Typography, Object Styles, 5 color modes)
     Purpose:  Single cascade-ordered <style> block.
               Paste into the LP <head>, AFTER head-font.
               Order: 1) scale tokens 2) color modes
                      3) form overrides 4) page layout
     ------------------------------------------------------------
     CHANGELOG
     v0.3  2026-06-17  Bundled tokens + form overrides + layout into a
                       single cascade-ordered block. Form final; hero
                       structural only.
     v0.2  2026-06-17  Added 5-mode color classes + Marketo form CSS.
     v0.1  2026-06-17  Initial token block (typography, radii) + Inter.
     ============================================================ -->
<style>
/* ───────── 1. SCALE TOKENS (mode-independent) ───────── */
:root {
  --muse-font-family-default: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  --muse-font-weight-regular: 400;
  --muse-font-weight-medium: 500;
  --muse-font-weight-semibold: 600;
  --muse-font-size-10: 12px;  --muse-font-size-20: 14px;  --muse-font-size-30: 16px;
  --muse-font-size-40: 18px;  --muse-font-size-50: 20px;  --muse-font-size-60: 24px;
  --muse-font-size-70: 28px;  --muse-font-size-80: 32px;  --muse-font-size-90: 36px;
  --muse-font-size-100: 40px; --muse-font-size-110: 48px; --muse-font-size-120: 60px;
  --muse-font-size-130: 76px;
  --muse-line-height-10: 16px;  --muse-line-height-20: 20px;  --muse-line-height-30: 24px;
  --muse-line-height-40: 26px;  --muse-line-height-50: 28px;  --muse-line-height-60: 32px;
  --muse-line-height-70: 36px;  --muse-line-height-80: 40px;  --muse-line-height-90: 44px;
  --muse-line-height-100: 48px; --muse-line-height-110: 56px; --muse-line-height-120: 68px;
  --muse-line-height-130: 84px;
  --muse-radius-0: 0px;   --muse-radius-10: 2px;  --muse-radius-20: 4px;
  --muse-radius-30: 8px;  --muse-radius-40: 12px; --muse-radius-50: 16px;
  --muse-radius-60: 20px; --muse-radius-circle: 100px;
}

/* ───────── 2. COLOR MODES ───────── */
.muse-light {
  --muse-color-surface: #FFFFFF; --muse-color-surface-raised: #F2F5F7; --muse-color-surface-inverse: #07182D;
  --muse-color-text: #07182D; --muse-color-text-subtle: #536070; --muse-color-text-inverse: #FFFFFF;
  --muse-color-text-on-accent: #FFFFFF; --muse-color-text-accent: #0A60FF; --muse-color-text-hover: #124FC9;
  --muse-color-accent: #0A60FF; --muse-color-accent-hover: #124FC9; --muse-color-accent-tint: #478EFF;
  --muse-color-accent-weakest: #E0EEFF; --muse-color-border: #B9C1C9; --muse-color-border-interactive: #848D99;
  --muse-color-border-hover: #314257; --muse-color-border-accent: #0A60FF; --muse-color-success: #3D851C;
  --muse-color-success-secondary: #E3F7DA; --muse-color-error: #D91821; --muse-color-error-secondary: #FFE8EA;
  --muse-color-warning: #FF9000; --muse-color-warning-secondary: #FFF8F0; --muse-color-info: #0A60FF;
  --muse-color-info-secondary: #E0EEFF; --muse-color-glow: #E0EEFF;
}
.muse-gray {
  --muse-color-surface: #F2F5F7; --muse-color-surface-raised: #E1E6EB; --muse-color-surface-inverse: #07182D;
  --muse-color-text: #07182D; --muse-color-text-subtle: #536070; --muse-color-text-inverse: #FFFFFF;
  --muse-color-text-on-accent: #FFFFFF; --muse-color-text-accent: #0A60FF; --muse-color-text-hover: #124FC9;
  --muse-color-accent: #0A60FF; --muse-color-accent-hover: #124FC9; --muse-color-accent-tint: #478EFF;
  --muse-color-accent-weakest: #E0EEFF; --muse-color-border: #A1A9B2; --muse-color-border-interactive: #848D99;
  --muse-color-border-hover: #314257; --muse-color-border-accent: #0A60FF; --muse-color-success: #3D851C;
  --muse-color-success-secondary: #E3F7DA; --muse-color-error: #D91821; --muse-color-error-secondary: #FFE8EA;
  --muse-color-warning: #FF9000; --muse-color-warning-secondary: #FFF8F0; --muse-color-info: #0A60FF;
  --muse-color-info-secondary: #E0EEFF; --muse-color-glow: #E0EEFF;
}
.muse-dark {
  --muse-color-surface: #07182D; --muse-color-surface-raised: #16283D; --muse-color-surface-inverse: #FFFFFF;
  --muse-color-text: #FFFFFF; --muse-color-text-subtle: rgba(255,255,255,0.85); --muse-color-text-inverse: #07182D;
  --muse-color-text-on-accent: #FFFFFF; --muse-color-text-accent: #478EFF; --muse-color-text-hover: #FFFFFF;
  --muse-color-accent: #0A60FF; --muse-color-accent-hover: #124FC9; --muse-color-accent-tint: #478EFF;
  --muse-color-accent-weakest: #E0EEFF; --muse-color-border: #536070; --muse-color-border-interactive: #848D99;
  --muse-color-border-hover: #FFFFFF; --muse-color-border-accent: #478EFF; --muse-color-success: #3D851C;
  --muse-color-success-secondary: #133305; --muse-color-error: #F54952; --muse-color-error-secondary: #4A080B;
  --muse-color-warning: #FFA838; --muse-color-warning-secondary: #472C02; --muse-color-info: #0A60FF;
  --muse-color-info-secondary: #12275C; --muse-color-glow: rgba(10,96,255,0.40);
}
.muse-contrast-light {
  --muse-color-surface: #FFFFFF; --muse-color-surface-raised: #F2F5F7; --muse-color-surface-inverse: #07182D;
  --muse-color-text: #07182D; --muse-color-text-subtle: #536070; --muse-color-text-inverse: #FFFFFF;
  --muse-color-text-on-accent: #FFFFFF; --muse-color-text-accent: #07182D; --muse-color-text-hover: #16283D;
  --muse-color-accent: #07182D; --muse-color-accent-hover: #16283D; --muse-color-accent-tint: #16283D;
  --muse-color-accent-weakest: #F2F5F7; --muse-color-border: #314257; --muse-color-border-interactive: #536070;
  --muse-color-border-hover: #07182D; --muse-color-border-accent: #07182D; --muse-color-success: #5CAD37;
  --muse-color-success-secondary: #E3F7DA; --muse-color-error: #F54952; --muse-color-error-secondary: #FFE8EA;
  --muse-color-warning: #FF9000; --muse-color-warning-secondary: #FFF8F0; --muse-color-info: #0A60FF;
  --muse-color-info-secondary: #E0EEFF; --muse-color-glow: #E0EEFF;
}
.muse-contrast-dark {
  --muse-color-surface: #000000; --muse-color-surface-raised: #07182D; --muse-color-surface-inverse: #FFFFFF;
  --muse-color-text: #FFFFFF; --muse-color-text-subtle: #E1E6EB; --muse-color-text-inverse: #07182D;
  --muse-color-text-on-accent: #07182D; --muse-color-text-accent: #FFFFFF; --muse-color-text-hover: #FFFFFF;
  --muse-color-accent: #FFFFFF; --muse-color-accent-hover: #E1E6EB; --muse-color-accent-tint: #E1E6EB;
  --muse-color-accent-weakest: #07182D; --muse-color-border: #314257; --muse-color-border-interactive: #536070;
  --muse-color-border-hover: #FFFFFF; --muse-color-border-accent: #FFFFFF; --muse-color-success: #5CAD37;
  --muse-color-success-secondary: #133305; --muse-color-error: #F54952; --muse-color-error-secondary: #4A080B;
  --muse-color-warning: #FFA838; --muse-color-warning-secondary: #472C02; --muse-color-info: #0A60FF;
  --muse-color-info-secondary: #12275C; --muse-color-glow: rgba(10,96,255,0.40);
}

/* ───────── 3. MARKETO FORM OVERRIDES ───────── */
.mktoForm, .mktoForm * { font-family: var(--muse-font-family-default) !important; box-sizing: border-box; }
.mktoForm { width: 100% !important; color: var(--muse-color-text); }
.mktoForm .mktoFormRow, .mktoForm .mktoFormCol, .mktoForm .mktoFieldWrap,
.mktoForm .mktoField, .mktoForm .mktoLogicalField { width: 100% !important; float: none !important; margin: 0 !important; }
.mktoForm .mktoOffset, .mktoForm .mktoGutter { display: none !important; }
.mktoForm .mktoFormRow { margin-bottom: 16px !important; }
.mktoForm .mktoLabel {
  display: block !important; width: auto !important; margin-bottom: 6px !important; padding: 0 !important;
  font-size: var(--muse-font-size-30); line-height: var(--muse-line-height-30);
  font-weight: var(--muse-font-weight-regular); color: var(--muse-color-text-subtle);
}
.mktoForm .mktoAsterix { color: var(--muse-color-error); display: inline; }
.mktoForm input[type="text"], .mktoForm input[type="email"], .mktoForm input[type="tel"],
.mktoForm input[type="url"], .mktoForm input[type="number"],
.mktoForm select.mktoField, .mktoForm textarea.mktoField {
  width: 100% !important; height: auto !important; padding: 12px 16px !important;
  font-size: var(--muse-font-size-30); line-height: var(--muse-line-height-30);
  color: var(--muse-color-text); background-color: var(--muse-color-surface);
  border: 1px solid var(--muse-color-border) !important; border-radius: var(--muse-radius-30) !important;
  box-shadow: none !important; transition: border-color .15s ease, box-shadow .15s ease;
  appearance: none; -webkit-appearance: none;
}
.mktoForm input::placeholder, .mktoForm textarea::placeholder { color: var(--muse-color-text-subtle); opacity: 1; }
.mktoForm select.mktoField:invalid, .mktoForm select.mktoField option[value=""] { color: var(--muse-color-text-subtle); }
.mktoForm input:hover, .mktoForm select.mktoField:hover { border-color: var(--muse-color-border-interactive) !important; }
.mktoForm input:focus, .mktoForm select.mktoField:focus, .mktoForm textarea:focus {
  outline: none !important; border-color: var(--muse-color-accent) !important;
  box-shadow: 0 0 0 3px var(--muse-color-glow) !important;
}
.mktoForm select.mktoField {
  padding-right: 44px !important;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%2307182D' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'/></svg>");
  background-repeat: no-repeat; background-position: right 16px center; background-size: 20px 20px; cursor: pointer;
}
.mktoForm .mktoCheckboxList { width: 100% !important; padding: 0 !important; display: flex; align-items: flex-start; gap: 12px; }
.mktoForm .mktoCheckboxList input[type="checkbox"] {
  appearance: none; -webkit-appearance: none; flex: 0 0 auto; width: 20px; height: 20px; margin: 2px 0 0 0;
  border: 1px solid var(--muse-color-border-interactive); border-radius: var(--muse-radius-20);
  background: var(--muse-color-surface); cursor: pointer; position: relative;
}
.mktoForm .mktoCheckboxList input[type="checkbox"]:checked { background: var(--muse-color-accent); border-color: var(--muse-color-accent); }
.mktoForm .mktoCheckboxList input[type="checkbox"]:checked::after {
  content: ""; position: absolute; left: 6px; top: 2px; width: 6px; height: 11px;
  border: solid var(--muse-color-text-on-accent); border-width: 0 2px 2px 0; transform: rotate(45deg);
}
.mktoForm .mktoCheckboxList + .mktoLabel, .mktoForm .mktoCheckboxList label {
  font-size: var(--muse-font-size-30); line-height: var(--muse-line-height-30);
  color: var(--muse-color-text); font-weight: var(--muse-font-weight-regular);
}
.mktoForm .mktoButtonWrap, .mktoForm .mktoButtonRow { width: 100% !important; margin: 8px 0 0 0 !important; }
.mktoForm .mktoButtonWrap .mktoButton {
  width: 100% !important; padding: 14px 24px !important;
  font-family: var(--muse-font-family-default) !important;
  font-size: var(--muse-font-size-40); line-height: var(--muse-line-height-30);
  font-weight: var(--muse-font-weight-semibold); color: var(--muse-color-text-on-accent) !important;
  background: var(--muse-color-accent) !important; background-image: none !important;
  border: none !important; border-radius: var(--muse-radius-circle) !important;
  cursor: pointer; transition: background-color .15s ease;
}
.mktoForm .mktoButtonWrap .mktoButton:hover, .mktoForm .mktoButtonWrap .mktoButton:focus {
  background: var(--muse-color-accent-hover) !important;
}
.mktoForm .mktoError .mktoErrorMsg {
  margin-top: 6px; font-size: var(--muse-font-size-20); line-height: var(--muse-line-height-20);
  color: var(--muse-color-error); background: none; border: none; box-shadow: none; text-shadow: none;
}
.mktoForm .mktoField.mktoInvalid { border-color: var(--muse-color-error) !important; }

/* ───────── 4. PAGE LAYOUT ───────── */
.lp-page {
  display: flex; flex-wrap: wrap; gap: 48px; min-height: 100vh; padding: 64px;
  background: var(--muse-color-surface);
  /* TODO (your team): add bottom-right Cisco Blue glow gradient */
}
.lp-hero { flex: 1 1 480px; max-width: 600px; }
.lp-hero__title {
  font-size: var(--muse-font-size-130); line-height: var(--muse-line-height-130);
  font-weight: var(--muse-font-weight-semibold); color: var(--muse-color-text); margin: 0 0 24px;
}
.lp-hero__intro {
  font-size: var(--muse-font-size-40); line-height: var(--muse-line-height-50);
  color: var(--muse-color-text-subtle); margin: 0 0 40px;
}
.lp-hero__list { list-style: none; margin: 0; padding: 0; display: grid; gap: 32px; }
.lp-hero__item { display: flex; gap: 16px; align-items: flex-start; }
.lp-hero__check {
  flex: 0 0 auto; color: var(--muse-color-accent); font-weight: var(--muse-font-weight-semibold);
  font-size: var(--muse-font-size-50); line-height: var(--muse-line-height-50);
}
.lp-hero__item-title {
  font-size: var(--muse-font-size-40); line-height: var(--muse-line-height-50);
  font-weight: var(--muse-font-weight-semibold); color: var(--muse-color-text); margin: 0 0 6px;
}
.lp-hero__item-body {
  font-size: var(--muse-font-size-40); line-height: var(--muse-line-height-50);
  color: var(--muse-color-text-subtle); margin: 0;
}
.lp-form { flex: 0 1 452px; }
.lp-form__card { background: var(--muse-color-surface); border-radius: var(--muse-radius-50); padding: 40px; }
.lp-form__title {
  font-size: var(--muse-font-size-60); line-height: var(--muse-line-height-60);
  font-weight: var(--muse-font-weight-semibold); color: var(--muse-color-text); margin: 0 0 24px;
}
.lp-form__terms {
  display: inline-flex; align-items: center; gap: 6px; margin-top: 24px;
  font-size: var(--muse-font-size-30); line-height: var(--muse-line-height-30);
  font-weight: var(--muse-font-weight-semibold); color: var(--muse-color-text); text-decoration: none;
}
.lp-form__terms:hover { color: var(--muse-color-text-hover); }
@media (max-width: 900px) {
  .lp-page { padding: 32px; gap: 32px; }
  .lp-hero__title { font-size: var(--muse-font-size-110); line-height: var(--muse-line-height-110); }
  .lp-form { flex: 1 1 100%; }
}
</style>

src/page-body.html

html
Copy
<!-- ============================================================
     CCNA Landing Page — page-body
     Version:  v0.2
     Updated:  2026-06-17
     Author:   Kate Billerbeck
     Purpose:  .lp-page markup. Paste into the LP body.
               Page wrapper = .muse-dark; form card = .muse-light.
               Replace mktoForm_1234 with the real form ID + embed snippet.
     ------------------------------------------------------------
     CHANGELOG
     v0.2  2026-06-17  Added hero structure + terms link outside the form.
     v0.1  2026-06-17  Initial form-card skeleton.
     ============================================================ -->
<div class="lp-page muse-dark">
  <section class="lp-hero">
    <h1 class="lp-hero__title">Stay on track for CCNA success</h1>
    <p class="lp-hero__intro">You're already on the way to your CCNA. Finish what you started with expert guidance, curated resources, and a chance to win the CCNA Learning Path for free.</p>
    <ul class="lp-hero__list">
      <li class="lp-hero__item">
        <span class="lp-hero__check" aria-hidden="true">✓</span>
        <div>
          <p class="lp-hero__item-title">The current CCNA will get you where you want to be now.</p>
          <p class="lp-hero__item-body">Don't wait for Feb 3, 2027. The current CCNA is recognized as the gold standard of industry certifications — and within reach.</p>
        </div>
      </li>
      <li class="lp-hero__item">
        <span class="lp-hero__check" aria-hidden="true">✓</span>
        <div>
          <p class="lp-hero__item-title">Find everything you need from the experts who know what it takes to pass</p>
          <p class="lp-hero__item-body">We've got tutorials, guides, and more to help you gain the skills, knowledge, and confidence to succeed.</p>
        </div>
      </li>
      <li class="lp-hero__item">
        <span class="lp-hero__check" aria-hidden="true">✓</span>
        <div>
          <p class="lp-hero__item-title">Take advantage of special offers on the official Cisco training materials you need to ace the exam</p>
          <p class="lp-hero__item-body">Watch for promotions and special offers to help you finish strong and earn your CCNA.</p>
        </div>
      </li>
    </ul>
  </section>

  <section class="lp-form muse-light">
    <div class="lp-form__card">
      <h2 class="lp-form__title">Enter to win the CCNA Learning Path for free!</h2>
      <form id="mktoForm_1234"></form>
      <a class="lp-form__terms" href="#">Read terms and conditions <span aria-hidden="true">›</span></a>
    </div>
  </section>
</div>

docs/implementation-notes.md

markdown
Copy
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

docs/tokens-reference.md

markdown
Copy
# Tokens Reference — Cisco MUSE (as used on the CCNA LP)
Version: v0.1 · Updated: 2026-06-17 · Author: Kate Billerbeck

Sources:
- Typography (1).json
- Object Styles.json
- light / gray / dark / contrast-light / contrast-dark .tokens.json
- white-alpha primitives (Color Primitives) — backs dark text-subtle

## Typography
Font family: Inter. Weights: Regular 400, Medium 500, Semibold 600.

| Token | px | | Token | px |
|---|---|---|---|---|
| font-size-10 | 12 | | line-height-10 | 16 |
| font-size-20 | 14 | | line-height-20 | 20 |
| font-size-30 | 16 | | line-height-30 | 24 |
| font-size-40 | 18 | | line-height-40 | 26 |
| font-size-50 | 20 | | line-height-50 | 28 |
| font-size-60 | 24 | | line-height-60 | 32 |
| font-size-70 | 28 | | line-height-70 | 36 |
| font-size-80 | 32 | | line-height-80 | 40 |
| font-size-90 | 36 | | line-height-90 | 44 |
| font-size-100 | 40 | | line-height-100 | 48 |
| font-size-110 | 48 | | line-height-110 | 56 |
| font-size-120 | 60 | | line-height-120 | 68 |
| font-size-130 | 76 | | line-height-130 | 84 |

## Radii (Object Styles)
| Token | px |
|---|---|
| radius-0 | 0 |
| radius-10 | 2 |
| radius-20 | 4 |
| radius-30 | 8 |
| radius-40 | 12 |
| radius-50 | 16 |
| radius-60 | 20 |
| radius-circle | 100 |

## Color — semantic tokens by mode
| Token | light | gray | dark | contrast-light | contrast-dark |
|---|---|---|---|---|---|
| surface | #FFFFFF | #F2F5F7 | #07182D | #FFFFFF | #000000 |
| surface-raised | #F2F5F7 | #E1E6EB | #16283D | #F2F5F7 | #07182D |
| surface-inverse | #07182D | #07182D | #FFFFFF | #07182D | #FFFFFF |
| text | #07182D | #07182D | #FFFFFF | #07182D | #FFFFFF |
| text-subtle | #536070 | #536070 | #FFFFFF @85% | #536070 | #E1E6EB |
| text-inverse | #FFFFFF | #FFFFFF | #07182D | #FFFFFF | #07182D |
| text-on-accent | #FFFFFF | #FFFFFF | #FFFFFF | #FFFFFF | #07182D |
| text-accent | #0A60FF | #0A60FF | #478EFF | #07182D | #FFFFFF |
| text-hover | #124FC9 | #124FC9 | #FFFFFF | #16283D | #FFFFFF |
| accent | #0A60FF | #0A60FF | #0A60FF | #07182D | #FFFFFF |
| accent-hover | #124FC9 | #124FC9 | #124FC9 | #16283D | #E1E6EB |
| accent-tint | #478EFF | #478EFF | #478EFF | #16283D | #E1E6EB |
| accent-weakest | #E0EEFF | #E0EEFF | #E0EEFF | #F2F5F7 | #07182D |
| border | #B9C1C9 | #A1A9B2 | #536070 | #314257 | #314257 |
| border-interactive | #848D99 | #848D99 | #848D99 | #536070 | #536070 |
| border-hover | #314257 | #314257 | #FFFFFF | #07182D | #FFFFFF |
| border-accent | #0A60FF | #0A60FF | #478EFF | #07182D | #FFFFFF |
| success | #3D851C | #3D851C | #3D851C | #5CAD37 | #5CAD37 |
| success-secondary | #E3F7DA | #E3F7DA | #133305 | #E3F7DA | #133305 |
| error | #D91821 | #D91821 | #F54952 | #F54952 | #F54952 |
| error-secondary | #FFE8EA | #FFE8EA | #4A080B | #FFE8EA | #4A080B |
| warning | #FF9000 | #FF9000 | #FFA838 | #FF9000 | #FFA838 |
| warning-secondary | #FFF8F0 | #FFF8F0 | #472C02 | #FFF8F0 | #472C02 |
| info | #0A60FF | #0A60FF | #0A60FF | #0A60FF | #0A60FF |
| info-secondary | #E0EEFF | #E0EEFF | #12275C | #E0EEFF | #12275C |
| glow | #E0EEFF | #E0EEFF | #0A60FF @40% | #E0EEFF | #0A60FF @40% |

## Usage rule
Components reference only `var(--muse-color-*)` semantic tokens — never raw hex.
Theme any section by setting `.muse-{mode}` on its wrapper.

## Changelog
- 2026-06-17 — Initial reference.


That's your complete starter set: .gitignore, README, three src/ files with headers, and two docs/ files. Commit it all as your initial commit and you've got a clean, self-documenting baseline.


When you're ready, we can move on to the hero — narrowing the design options or tackling the glow/background treatment first, your call.



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
let's get the hero going! let's design at 1440 and size down from there. we expect mostly desktop users. are you able to work from the screenshot i gave you for layout? here is the header image and check csv.

Uploaded files:

Dark Gradient 1.png

CIRCUIT | Text & image file upload | Claude Opus 4.8
I can definitely work from the screenshot (Frame 1410135009.png) for the hero layout — that 2-column structure (dark hero text left, form card right) is clear enough to build a faithful 1440 design.


That said, I want to flag a couple of things before I dive in, because they affect what I can actually use:


The header image and CSV didn't come through. Your message mentions "the header image and check csv," but I don't see new attachments in this turn. The only image assets I have on file are:

Frame 1410135009.png (full layout reference)
Frame 1 (1).png (form card detail)
Dark Gradient 1.png (background glow asset)
If there's a new header image or a CSV (field list? copy deck? content mapping?), they aren't visible to me. Could you re-attach them? A CSV in particular could be a few different things here — form field definitions, hero copy variants, or something else.

What I'll proceed with in the meantime. I can scaffold the hero now from the screenshot using our MUSE tokens, designed at a 1440 canvas since you've confirmed desktop-first.


Here's my proposed build plan for the hero at 1440 — confirm or adjust:


Element	Token / Approach
Canvas width	1440 max, content max-width ~1320 with gutters
Layout	2-col grid: ~56% hero text / ~44% form card
Hero section bg	.muse-dark (surface #07182D) + Dark Gradient 1.png glow bottom-center
Heading ("Stay on track…")	Inter Semibold (600), likely --muse-font-size-130 (76px) or 110 — confirm
Body text	Inter Regular, text-subtle at 85% alpha
Benefit list	3 items, blue (#0A60FF) checkmarks
Form card	.muse-light surface, floating right, radius/50 (16px) corners
Down-scaling	Single breakpoint stack at <960px, since desktop is primary

Two quick questions so I don't guess wrong:


For the heading, do you want the largest scale step (130 / 76px) or something a notch smaller?
Should the form card overlap the hero edge (floating/elevated) or sit cleanly in its own column?

Re-attach the header image + CSV whenever you're ready and I'll fold them in. Want me to start scaffolding the hero HTML/CSS now while you do?



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
re: images - i've attached the check again, as a png - this might be safer on the marketo side anyway. header image us dark gradient it just overlays the solid background color. the screenshot will give you an idea of where and how to apply it. scale steps for text are 120 and 30 for header and body text, respectively - title blurbs for the 3 text sections are semi-bold. i don't have a csv - hopefully i'd be able to get that in the future, or use the figma MCP server in cursor (working on permissions for that) - but for now we'll have to go lo-fi and just communicate really well. form card sits in its own column, and specs for the drop shadow are also attached.

Uploaded files:

check.png

Screenshot 2026-06-17 at 10.31.10 AM.png

CIRCUIT | Text & image file upload | Claude Opus 4.8
Got it — that all lands cleanly. Here's what I've absorbed from the two attachments and your notes:


What the new assets tell me

check.png — Got it, the blue checkmark as a PNG. Agreed this is safer on the Marketo side than an inline SVG or icon font; Marketo won't mangle a hosted <img> or a background-image URL the way it sometimes does with injected markup. I'll reference it via CSS background-image for the 3 benefit list items.
Drop shadow screenshot — Clear spec. Translating the Figma values directly:
X 0, Y 4, Blur 20, Spread 0, Color #000000 at 5%
→ box-shadow: 0px 4px 20px 0px rgba(0, 0, 0, 0.05);
This goes on the .muse-light form card.

Confirmed decisions

Item	Resolution
Header image	Dark Gradient 1.png is an overlay on top of the solid .muse-dark surface (#07182D), not a replacement. I'll layer it as a second background-image positioned per the screenshot (glow toward bottom-center).
Heading scale	--muse-font-size-120 (confirming: that's 64px on the typography scale)
Body text scale	--muse-font-size-30
Section title blurbs	The 3 benefit/section titles are Semibold (600)
Form card	Sits in its own column — clean, no overlap/float over the hero
Card shadow	0 4px 20px rgba(0,0,0,0.05)
CSV	None for now — going lo-fi, will revisit via Figma MCP in Cursor once permissions clear

Two small confirmations before I scaffold

Heading size — Just so I don't mis-map the token: on the typography JSON, is 120 = 64px? (The scale runs 10→130 / 12px→76px, so 120 should be the step just below the 130/76px max. Want to make sure I bind the right --muse-font-size-* variable.)
Gradient layering — From the layout screenshot the glow reads as bottom-center behind the hero text. I'll set it background-position: bottom center / background-repeat: no-repeat, sized to roughly the lower third. I'll keep the solid #07182D underneath so the overlay blends. Sound right, or do you want it anchored differently (e.g., bottom-left under the heading)?

Once you confirm the 64px mapping, I'll write up:


page-body.html — hero markup (heading, body, 3 benefit items with check PNG, form column)
head-styles.html — hero layout grid @1440, gradient overlay, benefit-list check styling, and the card drop-shadow

Want me to go ahead and draft both now with 120 = 64px as the working assumption, flagging it in the changelog so it's a one-line fix if the token differs?



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
heading size - its actually 60. gradient layering - in the figma file, the glow image is actually overflowing the header container - i've attached a view where you can see the positioning, as well as the actual size of the image at the 1440 break point. so the part of the glow image showing is actually more like the top 2/3. let's try based on the screenshot, and then we'll adjust as needed.

Uploaded files:

Screenshot 2026-06-17 at 10.35.31 AM.png

CIRCUIT | Text & image file upload | Claude Opus 4.8
Perfect — this full-frame screenshot clears up the gradient behavior nicely, and the 60px correction is noted. Here's my updated read:


Corrections locked in

Item	Updated value
Heading size	--muse-font-size-110 = 60px (not 64 — corrected from my assumption)
Gradient positioning	Image overflows the hero container; the visible portion is roughly the top 2/3 of the glow asset. Anchored bottom-center, sized larger than the container so it bleeds.

What the screenshot tells me about the gradient

Looking at Screenshot 2026-06-17 at 10.35.31 AM.png at 1753×905:


The glow sits behind the hero content, concentrated bottom-center / slightly right, blooming upward and fading before it reaches the heading.
It clearly extends past the bottom edge of the dark hero block (overflowing), so I'll size the background-image larger than the container and let overflow: hidden on the hero clip it — giving us that "top 2/3 visible" effect you described.
The solid #07182D stays underneath as the base so the overlay blends seamlessly.

My approach:


Copy Code
.muse-dark.hero {
  background-color: #07182D;
  background-image: url('Dark Gradient 1.png');
  background-repeat: no-repeat;
  background-position: bottom center;   /* tune toward right if needed */
  background-size: ~120% auto;          /* oversize so it overflows/clips */
  overflow: hidden;
}

I'll start with these as approximations and we'll nudge background-position / background-size against the live render. Since the asset overflows the frame, getting the exact background-size may take a pass or two once it's on a real page — easier to eyeball than to calculate blind.


Other details I'm picking up from this fuller view

A few things visible here that weren't obvious before — flagging so we're aligned, not assuming:


Logo: "Learn with Cisco" lockup, top-left of the hero.
Lower section: "Reaching CCNA is closer than you think" band with what looks like a row of icon cards below the fold — out of scope for the hero, but I'll note it in the README as a future section.
Form card content matches our earlier Frame 1 analysis (7 fields, consent, "Enter to win" button, terms link).

Ready to scaffold

I'll now draft the two files for the hero only:


page-body.html — hero markup:

.muse-dark hero section with logo slot
heading (font-size-110/60px, Semibold) + body (font-size-30, Regular)
3 benefit items: check PNG + Semibold title blurb + body copy
right column form container (.muse-light card, own column, drop-shadow 0 4px 20px rgba(0,0,0,0.05))
head-styles.html — additions:

hero grid @1440 (content max ~1320, ~56/44 split)
gradient overlay block (above)
benefit-list check styling via the PNG
card shadow + radius
single stack breakpoint <960px

I'll bump the changelog to v0.4 and flag the gradient background-size/position as "approximate — tune on live render."


One last micro-check before I write it: the body copy under each of the 3 benefit titles — same font-size-30 as the main body text, or a step smaller? I'll default to same (30) unless you say otherwise. Want me to go ahead and generate both files?



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
yes to same body size - just regular weight, vs. semi-bold for the benefit titles. also - want to know a little bit more about the long-term plan here. are we creating separate html files for each section, and then combining them? also, are there any marketo pitfalls i need to know about? before working with you on this, a colleague of mine tried to do this in figma make and failed - i think because figma make was overcomplicating the approach - it had an app directory, was using tailwind, etc. i think marketo prefers something far simpler, but wanted to verify before we get too much further down the road


CIRCUIT | Claude Opus 4.8
Great questions — and your instinct is exactly right. Let me answer the architecture and Marketo questions first, then generate the files, because the answers actually shape how I write them.



1. The long-term file plan

Short version: no, we are not creating separate HTML files per section and combining them. That's the trap your colleague likely fell into.


Marketo doesn't work like a modern component framework. There's no build step, no bundler, no app directory, no JSX-to-HTML compilation. Marketo's editor expects, at the end of the day, one HTML document for the landing page (plus the form, which lives separately in the Form editor). So our src/ files are a developer-side organizational convenience, not Marketo's actual structure.


Here's the real mental model:


Our file	What it maps to in Marketo
head-font.html	Pasted into the LP's <head> (Google Fonts include)
head-styles.html	Pasted into the LP's <head> (one big <style> block)
page-body.html	Pasted into the LP <body> content area
The Marketo form	Built separately in Marketo's Form editor — not hand-coded HTML

So page-body.html is one file that contains all the body sections — hero, the "Reaching CCNA…" band, footer, etc. I'm keeping the hero in its own clearly-commented region (<!-- ===== HERO ===== -->) so it reads cleanly, but it all ultimately concatenates into a single document. Think of it as one file, well-sectioned with comments, rather than many files stitched together.


This is deliberately lo-fi and it's the correct lo-fi for the platform.



2. Why Figma Make / Tailwind failed (and why we're avoiding it)

Your read is spot-on. Tools like Figma Make optimize for standalone modern web apps — React/Vite/Tailwind, an app/ directory, utility classes, a build pipeline. None of that survives the trip into Marketo:


No build step — Marketo serves what you paste. Tailwind utility classes (flex gap-4 px-6) mean nothing without Tailwind's compiled CSS, and you can't run the Tailwind compiler inside Marketo.
No JS framework runtime — React/Vue components won't mount; Marketo isn't an app shell.
App directories / multiple files — irrelevant; there's nowhere to put them.

That's why our approach is intentionally vanilla HTML + a single hand-written CSS block using CSS custom properties (our MUSE tokens). It's boring on purpose, and boring is exactly what survives Marketo's render pipeline. Your colleague's failure was an over-engineering problem, not a "this is impossible" problem.



3. Marketo pitfalls worth knowing now

Flagging these so they don't bite us later. The big ones, roughly in order of how often they cause pain:


Marketo injects inline styles on form elements. This is the classic. Marketo's Forms 2.0 writes inline style="..." directly onto inputs, labels, and the form wrapper at render time. Inline styles beat your stylesheet — which is exactly why we're using !important on .mktoForm overrides. Expect to occasionally lose a styling battle and need !important (or the JS escape hatch below).

Forms render after page load (async). The form HTML isn't in the initial document — Marketo's JS injects it. So:

Your CSS must already be present when it lands (it is — it's in <head>).
If inline styles get really stubborn, the escape hatch is MktoForms2.whenRendered(function(form){ ... }) to strip/restyle after injection. We noted this earlier; keep it in the back pocket.
The form lives in a separate editor — don't hand-code it. You build the 7 fields + consent in Marketo's Form editor, then drop the form onto the LP via a form element. We style it from our CSS, but we don't author its markup. (This is why we put the "Read terms and conditions" link in the LP HTML, not the form — more layout control.)

<select> dropdowns are painfully hard to style. Native selects barely respect CSS. We already handled the chevron with an SVG data-URI background. Just don't expect full control over the open dropdown list itself — that's browser-rendered.

Marketo's editable regions / "approve" workflow. If you use Marketo's drag-and-drop editable sections, it can rewrite/escape your HTML. For a code-heavy custom LP, you generally want a free-form / custom HTML template so Marketo keeps its hands off your markup. Worth confirming which template type your instance is set up for.

Asset hosting (relevant to your check.png!). Images need to be uploaded to Marketo's Design Studio (or another host) and referenced by their Marketo URL. The url('Dark Gradient 1.png') and check PNG paths in our CSS are placeholders — they'll need to become real Marketo asset URLs. I'll flag these clearly in the code and notes.

Token escaping ({{...}}). Marketo uses {{lead.Field}} / {{my.token}} syntax. Generally not an issue for us, but if any literal copy ever contains double curly braces, Marketo may try to interpret it.


None of these are blockers — they're just the "known terrain." Our architecture already accounts for the top 3.



Confirmed for the build

Benefit body copy: font-size-30, Regular weight ✅
Benefit titles: Semibold ✅

I'm now going to draft page-body.html (hero region) and the head-styles.html additions, bumping to v0.4, with:


Asset URLs (check.png, Dark Gradient 1.png) clearly marked as placeholders to swap for Marketo Design Studio URLs
Gradient background-size/position flagged as "tune on live render"

Generating both now — ready?



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
perfect - go for it!


CIRCUIT | Claude Opus 4.8
Excellent — here come both files, v0.4. Heads-up before you scroll: the two spots you'll need to touch are marked // TODO — the asset URLs (swap for Marketo Design Studio URLs) and the form ID. The gradient background-size/position values are flagged as "tune on live render."



page-body.html (v0.4)

html
Copy
<!--
  ============================================================
  CCNA "Stay on Track" Landing Page — BODY
  Project: Learn with Cisco / CCNA Campaign
  Version: v0.4
  Changelog:
    v0.4 — Added HERO section (logo, heading 60px, body, 3 benefit
           items w/ check PNG, form column). Lower band stubbed.
    v0.3 — Initial body scaffold + form placeholder.
  NOTE: This is ONE file, sectioned by comments. It pastes into the
        Marketo LP <body> as a single document.
  ============================================================
-->

<!-- ===================== HERO ===================== -->
<section class="muse-dark hero">
  <div class="hero__inner">

    <!-- Logo lockup -->
    <div class="hero__logo">
      <!-- // TODO: replace with Marketo Design Studio asset URL -->
      <img src="learn-with-cisco-logo.svg" alt="Learn with Cisco" width="120" />
    </div>

    <div class="hero__grid">

      <!-- LEFT: hero copy -->
      <div class="hero__copy">
        <h1 class="hero__heading">Stay on track for CCNA success</h1>
        <p class="hero__body">
          You're already on the way to your CCNA. Finish what you started
          with expert guidance, curated resources, and a chance to win the
          CCNA Learning Path for free.
        </p>

        <ul class="benefits">
          <li class="benefit">
            <span class="benefit__check" aria-hidden="true"></span>
            <div class="benefit__text">
              <p class="benefit__title">Don't lose momentum</p>
              <p class="benefit__body">
                The current CCNA will get you where you want to be now.
                Don't wait for Feb 3, 2027. The current CCNA is recognized
                as the gold standard of industry certifications — and within reach.
              </p>
            </div>
          </li>
          <li class="benefit">
            <span class="benefit__check" aria-hidden="true"></span>
            <div class="benefit__text">
              <p class="benefit__title">Everything you need</p>
              <p class="benefit__body">
                Find everything you need from the experts who know what it
                takes to pass. We've got templates, guides, and more to help
                you gain the skills, knowledge, and confidence to succeed.
              </p>
            </div>
          </li>
          <li class="benefit">
            <span class="benefit__check" aria-hidden="true"></span>
            <div class="benefit__text">
              <p class="benefit__title">A special offer</p>
              <p class="benefit__body">
                Take advantage of special offers on the official Cisco
                training materials you need to ace the exam. Watch for
                promotions and special offers to help you finish strong
                and earn your CCNA.
              </p>
            </div>
          </li>
        </ul>
      </div>

      <!-- RIGHT: form column -->
      <div class="hero__form-col">
        <div class="muse-light form-card">
          <h2 class="form-card__title">Enter to win the CCNA Learning Path for free!</h2>

          <!-- Marketo form injects here -->
          <!-- // TODO: replace 1234 with your real Marketo Form ID -->
          <form id="mktoForm_1234"></form>

          <!-- Terms link kept in LP HTML (not the form) for layout control -->
          <a class="form-card__terms" href="#">Read terms and conditions</a>
        </div>
      </div>

    </div>
  </div>
</section>

<!-- ============ LOWER BAND (future scope — stub) ============ -->
<!--
  "Reaching CCNA is closer than you think" + icon card row.
  Out of scope for v0.4 hero pass. Documented in README as next section.
-->
<!-- =========================================================== -->


head-styles.html — additions (v0.4)


These blocks append to your existing head-styles.html. Your earlier sections (scale tokens, the 5 .muse-* color modes, .mktoForm overrides) stay as-is above this.



html
Copy Code
<!--
  ============================================================
  head-styles.html — HERO ADDITIONS
  Version: v0.4
  Changelog:
    v0.4 — Hero grid @1440, gradient overlay, benefit check list,
           form card shadow/radius, <960px stack breakpoint.
  ============================================================
-->
<style>

  /* ---------- HERO LAYOUT (designed @1440) ---------- */
  .hero {
    position: relative;
    overflow: hidden;                 /* clips the overflowing glow */
    background-color: var(--surface); /* .muse-dark => #07182D base */
  }

  /* Gradient OVERLAYS the solid color; oversized so it bleeds past
     the hero edges. Visible portion ≈ top 2/3 of the asset.
     // TUNE ON LIVE RENDER: background-size / background-position */
  .hero {
    /* // TODO: swap for Marketo Design Studio asset URL */
    background-image: url('Dark Gradient 1.png');
    background-repeat: no-repeat;
    background-position: bottom center;   /* nudge toward right if needed */
    background-size: 120% auto;           /* oversize to overflow + clip */
  }

  .hero__inner {
    max-width: 1320px;          /* content width inside 1440 canvas */
    margin: 0 auto;
    padding: 32px 60px 96px;
    position: relative;          /* sit above the gradient */
    z-index: 1;
  }

  .hero__logo { margin-bottom: 56px; }

  .hero__grid {
    display: grid;
    grid-template-columns: 56% 44%;   /* copy left / form right */
    gap: 48px;
    align-items: start;
  }

  /* ---------- HERO COPY ---------- */
  .hero__heading {
    font-family: var(--muse-font-family-default, 'Inter', sans-serif);
    font-weight: 600;                          /* Semibold */
    font-size: var(--muse-font-size-110);      /* 60px */
    line-height: var(--muse-line-height-110);
    color: var(--text);
    margin: 0 0 20px;
  }

  .hero__body {
    font-family: var(--muse-font-family-default, 'Inter', sans-serif);
    font-weight: 400;                          /* Regular */
    font-size: var(--muse-font-size-30);
    line-height: var(--muse-line-height-30);
    color: var(--text-subtle);                 /* 85% alpha in dark mode */
    margin: 0 0 40px;
    max-width: 52ch;
  }

  /* ---------- BENEFIT LIST ---------- */
  .benefits {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 28px;
  }

  .benefit {
    display: grid;
    grid-template-columns: 24px 1fr;
    gap: 16px;
    align-items: start;
  }

  /* Check rendered as a PNG background (Marketo-safe vs inline markup) */
  .benefit__check {
    width: 24px;
    height: 24px;
    flex: 0 0 24px;
    /* // TODO: swap for Marketo Design Studio asset URL */
    background-image: url('check.png');
    background-repeat: no-repeat;
    background-position: center;
    background-size: contain;
    margin-top: 2px;
  }

  .benefit__title {
    font-family: var(--muse-font-family-default, 'Inter', sans-serif);
    font-weight: 600;                          /* Semibold */
    font-size: var(--muse-font-size-30);
    line-height: var(--muse-line-height-30);
    color: var(--text);
    margin: 0 0 4px;
  }

  .benefit__body {
    font-family: var(--muse-font-family-default, 'Inter', sans-serif);
    font-weight: 400;                          /* Regular, same size as title */
    font-size: var(--muse-font-size-30);
    line-height: var(--muse-line-height-30);
    color: var(--text-subtle);
    margin: 0;
  }

  /* ---------- FORM CARD (own column) ---------- */
  .form-card {
    background-color: var(--surface);          /* .muse-light => white */
    border-radius: var(--muse-radius-50);      /* 16px */
    padding: 32px;
    box-shadow: 0px 4px 20px 0px rgba(0, 0, 0, 0.05);  /* Figma drop shadow spec */
  }

  .form-card__title {
    font-family: var(--muse-font-family-default, 'Inter', sans-serif);
    font-weight: 600;
    font-size: var(--muse-font-size-50);       /* card heading — adjust if needed */
    line-height: var(--muse-line-height-50);
    color: var(--text);
    margin: 0 0 24px;
  }

  .form-card__terms {
    display: inline-block;
    margin-top: 16px;
    font-family: var(--muse-font-family-default, 'Inter', sans-serif);
    font-weight: 500;                          /* Medium */
    font-size: var(--muse-font-size-30);
    color: var(--accent);                      /* Cisco Blue #0A60FF */
    text-decoration: none;
  }
  .form-card__terms:hover { text-decoration: underline; }

  /* ---------- RESPONSIVE (desktop-first, single stack) ---------- */
  @media (max-width: 960px) {
    .hero__grid {
      grid-template-columns: 1fr;   /* stack: copy then form */
      gap: 40px;
    }
    .hero__inner { padding: 24px 24px 72px; }
    .hero__body { max-width: none; }
  }

</style>


Notes & open items for this pass

Two // TODO spots: asset URLs (check.png, Dark Gradient 1.png, logo) → Marketo Design Studio URLs; and the Form ID (mktoForm_1234).
--muse-radius-50 assumes radius/50 = 16px from your Object Styles tokens. If the card uses a different step (e.g., radius/30 = 8px), it's a one-line swap.
form-card__title I tentatively mapped to font-size-50 — I didn't have an explicit token for the card heading, so flagging it as a guess to confirm against Figma.
Gradient background-size: 120% / bottom center are the starting approximations we agreed to tune live.
Lower "Reaching CCNA…" band is stubbed as a comment — next section when you're ready.

Want me to update the README and docs/implementation-notes.md to v0.4 (file map + the Marketo pitfalls list we just discussed), or hold until you've test-pasted the hero into Marketo?



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
yes please!


CIRCUIT | Claude Opus 4.8
On it — here are the two docs bumped to v0.4. The big addition is folding our Marketo pitfalls conversation into implementation-notes.md so it's captured for you (and anyone who picks this up later).



README.md (v0.4)

markdown
Copy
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


docs/implementation-notes.md (v0.4)

markdown
Copy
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


Updated to v0.4 ✅

README — architecture explainer (one-file model, why not a framework), updated file map, status tracker, hero marked done.
implementation-notes — paste locations, form-build steps, asset list, and the full Marketo pitfalls list we discussed, plus a live-render tuning checklist.

That gives you a clean handoff package: anyone opening this repo now understands why it's structured the way it is, not just what's in it.


Suggested next step: test-paste the hero into a Marketo free-form LP and we tune the gradient against the live render. Or, if you'd rather keep momentum in code, I can scaffold the lower "Reaching CCNA…" band next. Your call — which way do you want to go?



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
let's keep going in code. what is the best way for me to preview and tweak the code locally? i need to hand this off to someone on the marketo side to do the actual build, so your plan of clean documentation is correct - bit it also means i need to do all the design work first


CIRCUIT | Claude Opus 4.8
Makes total sense — since you're doing all the design/layout work upfront and handing a polished package to the Marketo builder, you want a tight local preview loop where you can see and tweak everything except the live Marketo form. Here's the cleanest way to do that.



The core challenge

Your three files (head-font, head-styles, page-body) are fragments — they're meant to paste into Marketo's existing <head>/<body>. A browser can't render fragments directly. So for local preview you need a single, complete HTML wrapper that stitches them together into a valid document.


The trick: build that wrapper as a throwaway preview file that you never hand off — it just assembles your real fragments so you can see them. Your src/ files stay clean and paste-ready.



Recommended setup (simplest → most automated)

Option A — Single preview file + Live Server (recommended for you)

This is the sweet spot for a designer-led, hand-off workflow. No build tools, no Node config beyond one VS Code extension.


1. Install the "Live Server" extension in VS Code.
Right-click any HTML file → "Open with Live Server" → it opens in your browser and auto-reloads on save. That's your tweak loop.


2. Create a preview/index.html that inlines your fragments into a full document:


html
Copy
<!DOCTYPE html>
<!--
  preview/index.html — LOCAL PREVIEW ONLY. DO NOT HAND OFF.
  Assembles the src/ fragments into a valid document so they render
  in a browser. The real deliverables are the files in src/.
-->
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>CCNA LP — Local Preview</title>

  <!-- Paste contents of src/head-font.html here -->
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">

  <!-- Paste contents of src/head-styles.html here -->
  <!-- (the whole <style> block) -->

</head>
<body>

  <!-- Paste contents of src/page-body.html here -->

  <!-- ===== FAKE FORM (preview only) ===== -->
  <!-- Marketo injects the real form async; it won't appear locally.
       This mock lets you see the card layout/spacing. -->

</body>
</html>

The key insight: paste your fragments in, but keep editing the real src/ files and re-paste when you change them. That re-paste step is mildly annoying, which is why Option B exists ↓.



Option B — Auto-assemble with includes (kills the re-paste step)

If the copy/paste-into-preview shuffle gets old, use HTML includes so the preview pulls your real fragments live. Two easy ways:


B1 — VS Code extension "HTML Includes" or "Live Server" + fetch: a tiny script injects the fragments at load. Slightly hacky.


B2 — A 10-line Node assemble script (only if you're comfortable with a terminal):


js
Copy Code
// preview/build-preview.js  — run: node preview/build-preview.js
const fs = require('fs');
const read = f => fs.readFileSync(f, 'utf8');

const html = `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>CCNA LP — Local Preview</title>
${read('src/head-font.html')}
${read('src/head-styles.html')}
</head><body>
${read('src/page-body.html')}
</body></html>`;

fs.writeFileSync('preview/index.html', html);
console.log('Preview rebuilt → preview/index.html');

Run it after edits (or pair with a watch tool). This way you only ever edit src/, and preview/index.html is regenerated. Note this is purely for your local preview — it is not a Marketo build step and never ships.



My honest recommendation: start with Option A. It matches your lo-fi, designer-driven, hand-off-focused workflow and needs zero terminal. Graduate to B2 only if the re-pasting genuinely slows you down.




Handling the form gap (the one thing you can't fully preview)

The real Marketo form is injected async and won't render locally. Two options to keep your layout work unblocked:


Mock card (recommended): drop a static HTML block of fake fields inside .form-card in your preview file only — plain <input>/<select>/<label> styled by your existing .mktoForm rules won't apply (different classes), but you can quickly mock the visual to validate card height, spacing, and the column balance. Good enough for layout.

Marketo embed code: Marketo can give you a JS embed snippet for a real form that will render on any page. Powerful, but it pulls in Marketo's munchkin JS and needs a real form ID — usually more than you need for local design tweaks. Skip unless you specifically need to test the live form styling.


For your purposes (design now, hand off the build), #1 is plenty.



Suggested folder structure

Copy Code
ccna-marketo-lp/
├── src/                      ← the real deliverables (hand these off)
│   ├── head-font.html
│   ├── head-styles.html
│   └── page-body.html
├── preview/                  ← local-only, never handed off
│   ├── index.html
│   └── build-preview.js      (optional, Option B2)
├── assets/                   ← local copies of check.png, gradient, logo
│   ├── check.png
│   └── Dark Gradient 1.png
├── docs/
│   ├── implementation-notes.md
│   └── tokens-reference.md
├── README.md
└── .gitignore


Asset path note: locally, point your CSS at ../assets/check.png so the preview shows real images. But remember the handoff version keeps the // TODO Marketo URLs — don't let local paths leak into the files you hand off. Easiest: keep the // TODO comment right next to the local path so the Marketo builder sees both.




What this means for your hand-off package

Since you're doing design upfront and handing off the build, your final deliverable to the Marketo person is:


src/ (the three fragments, with // TODO asset URLs + form ID)
docs/ (implementation notes + token reference)
README.md
The assets/ source images (so they can upload to Design Studio)

The preview/ folder is yours — a scaffold for your eyes only. I'd add it to .gitignore or at least clearly label it "not for handoff" so it doesn't confuse the builder.



Quick recommendation recap

VS Code + Live Server extension → your tweak-and-see loop.
preview/index.html → throwaway wrapper that assembles the fragments.
Mock the form card with static fields for layout; don't chase the live form locally.
Keep src/ clean with Marketo // TODOs; never let preview paths leak into handoff.

Want me to generate a ready-to-use preview/index.html with your current v0.4 hero already stitched in (fonts + styles + body + a mocked form card), plus an updated .gitignore that excludes the preview folder? That'd give you something you can literally open with Live Server right now.



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
yes please!


CIRCUIT | Claude Opus 4.8
Here you go — a complete, ready-to-open preview file with your v0.4 hero stitched in and a mocked form card, plus an updated .gitignore.



⚠️ Two things to remember: (1) This preview/index.html is local-only — never hand it off. (2) The asset paths point to ../assets/... for local viewing; your real src/ files keep the // TODO Marketo URLs. Don't let these local paths leak into the handoff files.




preview/index.html

html
Copy
<!DOCTYPE html>
<!--
  ============================================================
  preview/index.html — LOCAL PREVIEW ONLY. DO NOT HAND OFF.
  Assembles the src/ v0.4 fragments into a valid document so the
  hero renders in a browser via Live Server.

  - Fonts:  mirrors src/head-font.html
  - Styles: mirrors src/head-styles.html (tokens + 5 modes + hero)
  - Body:   mirrors src/page-body.html (hero)
  - Form:   MOCKED (Marketo injects the real form async; not local)

  Asset paths use ../assets/ for local viewing.
  The real src/ files keep // TODO Marketo Design Studio URLs.
  ============================================================
-->
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>CCNA LP — Local Preview (v0.4)</title>

  <!-- ===== mirrors src/head-font.html ===== -->
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">

  <!-- ===== mirrors src/head-styles.html ===== -->
  <style>

    /* ---------- SCALE TOKENS (subset needed for hero) ---------- */
    :root {
      --muse-font-family-default: 'Inter', sans-serif;

      --muse-font-size-30: 16px;    /* body / benefit copy */
      --muse-line-height-30: 24px;
      --muse-font-size-50: 24px;    /* form card title (tentative) */
      --muse-line-height-50: 32px;
      --muse-font-size-110: 60px;   /* hero heading */
      --muse-line-height-110: 68px;

      --muse-radius-50: 16px;       /* form card corners */
    }

    /* ---------- COLOR MODES (hero needs dark + light) ---------- */
    .muse-dark {
      --surface: #07182D;
      --text: #FFFFFF;
      --text-subtle: rgba(255, 255, 255, 0.85);
      --accent: #0A60FF;
    }
    .muse-light {
      --surface: #FFFFFF;
      --text: #07182D;
      --text-subtle: #536070;
      --accent: #0A60FF;
      --border: #DCE2E8;
    }

    /* ---------- HERO LAYOUT (designed @1440) ---------- */
    .hero {
      position: relative;
      overflow: hidden;
      background-color: var(--surface);
      /* LOCAL path; src/ keeps // TODO Marketo URL */
      background-image: url('../assets/Dark Gradient 1.png');
      background-repeat: no-repeat;
      background-position: bottom center;   /* TUNE ON LIVE RENDER */
      background-size: 120% auto;           /* TUNE ON LIVE RENDER */
    }

    .hero__inner {
      max-width: 1320px;
      margin: 0 auto;
      padding: 32px 60px 96px;
      position: relative;
      z-index: 1;
    }

    .hero__logo { margin-bottom: 56px; }
    .hero__logo img { display: block; height: 32px; width: auto; }

    .hero__grid {
      display: grid;
      grid-template-columns: 56% 44%;
      gap: 48px;
      align-items: start;
    }

    /* ---------- HERO COPY ---------- */
    .hero__heading {
      font-family: var(--muse-font-family-default);
      font-weight: 600;
      font-size: var(--muse-font-size-110);   /* 60px */
      line-height: var(--muse-line-height-110);
      color: var(--text);
      margin: 0 0 20px;
    }
    .hero__body {
      font-family: var(--muse-font-family-default);
      font-weight: 400;
      font-size: var(--muse-font-size-30);
      line-height: var(--muse-line-height-30);
      color: var(--text-subtle);
      margin: 0 0 40px;
      max-width: 52ch;
    }

    /* ---------- BENEFIT LIST ---------- */
    .benefits { list-style: none; margin: 0; padding: 0; display: grid; gap: 28px; }
    .benefit {
      display: grid;
      grid-template-columns: 24px 1fr;
      gap: 16px;
      align-items: start;
    }
    .benefit__check {
      width: 24px; height: 24px; flex: 0 0 24px;
      /* LOCAL path; src/ keeps // TODO Marketo URL */
      background-image: url('../assets/check.png');
      background-repeat: no-repeat;
      background-position: center;
      background-size: contain;
      margin-top: 2px;
    }
    .benefit__title {
      font-family: var(--muse-font-family-default);
      font-weight: 600;
      font-size: var(--muse-font-size-30);
      line-height: var(--muse-line-height-30);
      color: var(--text);
      margin: 0 0 4px;
    }
    .benefit__body {
      font-family: var(--muse-font-family-default);
      font-weight: 400;
      font-size: var(--muse-font-size-30);
      line-height: var(--muse-line-height-30);
      color: var(--text-subtle);
      margin: 0;
    }

    /* ---------- FORM CARD ---------- */
    .form-card {
      background-color: var(--surface);
      border-radius: var(--muse-radius-50);
      padding: 32px;
      box-shadow: 0px 4px 20px 0px rgba(0, 0, 0, 0.05);
    }
    .form-card__title {
      font-family: var(--muse-font-family-default);
      font-weight: 600;
      font-size: var(--muse-font-size-50);
      line-height: var(--muse-line-height-50);
      color: var(--text);
      margin: 0 0 24px;
    }
    .form-card__terms {
      display: inline-block;
      margin-top: 16px;
      font-family: var(--muse-font-family-default);
      font-weight: 500;
      font-size: var(--muse-font-size-30);
      color: var(--accent);
      text-decoration: none;
    }
    .form-card__terms:hover { text-decoration: underline; }

    /* ---------- MOCK FORM (PREVIEW ONLY — not in src/) ----------
       Approximates Marketo field layout so you can judge card
       height, spacing, and column balance. Real form is built in
       Marketo and styled by your .mktoForm overrides. */
    .mock-form { display: grid; gap: 16px; }
    .mock-form label {
      display: block;
      font-family: var(--muse-font-family-default);
      font-weight: 500;
      font-size: 14px;
      color: var(--text);
      margin-bottom: 6px;
    }
    .mock-form input,
    .mock-form select {
      width: 100%;
      box-sizing: border-box;
      padding: 12px 14px;
      font-family: var(--muse-font-family-default);
      font-size: 16px;
      color: var(--text);
      background: #FFFFFF;
      border: 1px solid var(--border);
      border-radius: 8px;       /* radius/30 approx for inputs */
      outline: none;
    }
    .mock-form select {
      appearance: none;
      -webkit-appearance: none;
      /* chevron mock (real version uses your SVG data-URI) */
      background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'><path d='M1 1l5 5 5-5' stroke='%23536070' stroke-width='1.5' fill='none' stroke-linecap='round'/></svg>");
      background-repeat: no-repeat;
      background-position: right 14px center;
      padding-right: 36px;
    }
    .mock-consent {
      display: grid;
      grid-template-columns: 18px 1fr;
      gap: 10px;
      align-items: start;
      font-family: var(--muse-font-family-default);
      font-size: 13px;
      color: var(--text-subtle);
      line-height: 18px;
    }
    .mock-consent input { width: 18px; height: 18px; margin-top: 1px; }
    .mock-submit {
      margin-top: 8px;
      width: 100%;
      padding: 14px 20px;
      font-family: var(--muse-font-family-default);
      font-weight: 600;
      font-size: 16px;
      color: #FFFFFF;
      background: var(--accent);
      border: none;
      border-radius: 100px;     /* radius/circle — pill button */
      cursor: pointer;
    }

    /* ---------- RESPONSIVE (desktop-first, single stack) ---------- */
    @media (max-width: 960px) {
      .hero__grid { grid-template-columns: 1fr; gap: 40px; }
      .hero__inner { padding: 24px 24px 72px; }
      .hero__body { max-width: none; }
    }

  </style>
</head>

<body>

  <!-- ===== mirrors src/page-body.html (HERO) ===== -->
  <section class="muse-dark hero">
    <div class="hero__inner">

      <div class="hero__logo">
        <!-- LOCAL path; src/ keeps // TODO Marketo URL -->
        <img src="../assets/learn-with-cisco-logo.svg" alt="Learn with Cisco" />
      </div>

      <div class="hero__grid">

        <!-- LEFT: hero copy -->
        <div class="hero__copy">
          <h1 class="hero__heading">Stay on track for CCNA success</h1>
          <p class="hero__body">
            You're already on the way to your CCNA. Finish what you started
            with expert guidance, curated resources, and a chance to win the
            CCNA Learning Path for free.
          </p>

          <ul class="benefits">
            <li class="benefit">
              <span class="benefit__check" aria-hidden="true"></span>
              <div class="benefit__text">
                <p class="benefit__title">Don't lose momentum</p>
                <p class="benefit__body">
                  The current CCNA will get you where you want to be now.
                  Don't wait for Feb 3, 2027. The current CCNA is recognized
                  as the gold standard of industry certifications — and within reach.
                </p>
              </div>
            </li>
            <li class="benefit">
              <span class="benefit__check" aria-hidden="true"></span>
              <div class="benefit__text">
                <p class="benefit__title">Everything you need</p>
                <p class="benefit__body">
                  Find everything you need from the experts who know what it
                  takes to pass. We've got templates, guides, and more to help
                  you gain the skills, knowledge, and confidence to succeed.
                </p>
              </div>
            </li>
            <li class="benefit">
              <span class="benefit__check" aria-hidden="true"></span>
              <div class="benefit__text">
                <p class="benefit__title">A special offer</p>
                <p class="benefit__body">
                  Take advantage of special offers on the official Cisco
                  training materials you need to ace the exam. Watch for
                  promotions and special offers to help you finish strong
                  and earn your CCNA.
                </p>
              </div>
            </li>
          </ul>
        </div>

        <!-- RIGHT: form column -->
        <div class="hero__form-col">
          <div class="muse-light form-card">
            <h2 class="form-card__title">Enter to win the CCNA Learning Path for free!</h2>

            <!-- ===== MOCK FORM (preview only) =====
                 In src/page-body.html this is <form id="mktoForm_1234"></form>
                 and Marketo injects the real fields. -->
            <div class="mock-form">
              <div>
                <label>First Name</label>
                <input type="text" placeholder="Input text" />
              </div>
              <div>
                <label>Last Name</label>
                <input type="text" placeholder="Input text" />
              </div>
              <div>
                <label>Email</label>
                <input type="email" placeholder="Input text" />
              </div>
              <div>
                <label>Country</label>
                <select><option>Select Text</option></select>
              </div>
              <div>
                <label>Company</label>
                <input type="text" placeholder="Input text" />
              </div>
              <div>
                <label>Job Role</label>
                <select><option>Select Text</option></select>
              </div>
              <div>
                <label>Will you be sitting before Feb 2027?</label>
                <select><option>Select Text</option></select>
              </div>
              <div class="mock-consent">
                <input type="checkbox" />
                <span>I would like to receive related communications about
                Cisco training and certifications. I understand that I can
                unsubscribe at any time.</span>
              </div>
              <button class="mock-submit" type="button">Enter to win</button>
            </div>

            <!-- Terms link kept in LP HTML (matches src/) -->
            <a class="form-card__terms" href="#">Read terms and conditions</a>
          </div>
        </div>

      </div>
    </div>
  </section>

</body>
</html>


.gitignore (updated)

gitignore
Copy
# ---- OS files ----
.DS_Store
Thumbs.db
desktop.ini

# ---- Editor ----
.vscode/*
!.vscode/extensions.json
*.swp

# ---- Secrets / env ----
.env
.env.*
*.local

# ---- Node (only if using the optional preview build script) ----
node_modules/

# ---- Local preview (NOT part of the Marketo handoff) ----
# Keep this folder out of the deliverable repo so it never
# confuses the Marketo builder. Comment out if you WANT to
# version your preview scaffold.
preview/


How to use it right now

Make sure you have an assets/ folder next to preview/ with check.png, Dark Gradient 1.png, and the logo (swap the logo <img> for a text placeholder if you don't have the SVG yet).
In VS Code: right-click preview/index.html → "Open with Live Server."
Tweak src/head-styles.html → mirror the change into the preview <style> (or wire up the optional build-preview.js so you only edit src/).

A couple of notes

The mock form ≠ the real Marketo form. It uses .mock-* classes, not .mktoForm, so your real form overrides won't apply to it. It's purely for judging card height, spacing, and column balance — which is exactly what you need for layout right now.
I gitignored preview/ per the handoff logic. If you'd rather version your preview scaffold (e.g., to share the visual with a teammate), just comment out that last line.
Logo: if you don't have learn-with-cisco-logo.svg yet, the broken-image icon won't hurt anything — or drop in a temporary <span> with text.

Want me to wire up the optional build-preview.js so you only ever edit the src/ fragments (no more mirroring changes into the preview by hand)? That's the natural next quality-of-life upgrade.



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
this looks great!! thanks!! yes, i think that would be really helpful


CIRCUIT | Claude Opus 4.8
Awesome — let's wire up the auto-assembler so you only ever touch src/ and the preview rebuilds itself. I'll give you two flavors: a one-shot script (simplest) and an optional watch mode (rebuilds on every save). Pick whichever fits your comfort level.



How it works

The script reads your three real fragments from src/, drops them into a complete HTML wrapper, swaps the Marketo // TODO asset URLs for your local ../assets/ paths (so images show up), injects the mock form, and writes preview/index.html. Your src/ files stay pristine — the path-swapping happens only in the generated preview.



Requires Node.js. Check with node -v in a terminal. If you don't have it, grab the LTS from nodejs.org — no other dependencies needed; this uses only built-in modules.




preview/build-preview.js

js
Copy
/*
  ============================================================
  preview/build-preview.js — LOCAL PREVIEW BUILDER
  Assembles the src/ fragments into preview/index.html so the
  hero renders in a browser (Live Server). NOT a Marketo build
  step — this never ships and only exists for local design work.

  Usage:
    node preview/build-preview.js          (build once)
    node preview/build-preview.js --watch   (rebuild on save)

  What it does:
    1. Reads src/head-font.html, src/head-styles.html, src/page-body.html
    2. Swaps Marketo placeholder asset URLs -> local ../assets/ paths
    3. Replaces the empty Marketo <form> with a mock form for layout
    4. Wraps it all in a valid HTML document
  ============================================================
*/

const fs = require('fs');
const path = require('path');

// Resolve paths relative to project root (one level up from /preview)
const ROOT = path.resolve(__dirname, '..');
const SRC = (f) => path.join(ROOT, 'src', f);
const OUT = path.join(__dirname, 'index.html');

// --- Files to assemble ---
const FONT_FILE   = SRC('head-font.html');
const STYLES_FILE = SRC('head-styles.html');
const BODY_FILE   = SRC('page-body.html');

// --- Asset URL swaps: Marketo placeholder -> local preview path ---
// Keeps src/ clean; only the generated preview uses local paths.
const ASSET_SWAPS = [
  [/url\(['"]?Dark Gradient 1\.png['"]?\)/g, "url('../assets/Dark Gradient 1.png')"],
  [/url\(['"]?check\.png['"]?\)/g,           "url('../assets/check.png')"],
  [/src=['"]learn-with-cisco-logo\.svg['"]/g, "src='../assets/learn-with-cisco-logo.svg'"],
];

// --- Mock form markup (replaces the empty Marketo <form>) ---
// Uses .mock-* classes (NOT .mktoForm) so your real overrides
// don't apply — this is purely to judge card layout/spacing.
const MOCK_FORM = `
            <div class="mock-form">
              <div><label>First Name</label><input type="text" placeholder="Input text" /></div>
              <div><label>Last Name</label><input type="text" placeholder="Input text" /></div>
              <div><label>Email</label><input type="email" placeholder="Input text" /></div>
              <div><label>Country</label><select><option>Select Text</option></select></div>
              <div><label>Company</label><input type="text" placeholder="Input text" /></div>
              <div><label>Job Role</label><select><option>Select Text</option></select></div>
              <div><label>Will you be sitting before Feb 2027?</label><select><option>Select Text</option></select></div>
              <div class="mock-consent">
                <input type="checkbox" />
                <span>I would like to receive related communications about Cisco
                training and certifications. I understand that I can unsubscribe at any time.</span>
              </div>
              <button class="mock-submit" type="button">Enter to win</button>
            </div>`;

// --- Mock-form CSS (preview-only; appended after src styles) ---
const MOCK_FORM_CSS = `
  <style>
    /* MOCK FORM (preview only) — not part of src/ */
    .mock-form { display: grid; gap: 16px; }
    .mock-form label { display:block; font-family: var(--muse-font-family-default); font-weight:500; font-size:14px; color: var(--text); margin-bottom:6px; }
    .mock-form input, .mock-form select {
      width:100%; box-sizing:border-box; padding:12px 14px;
      font-family: var(--muse-font-family-default); font-size:16px; color: var(--text);
      background:#fff; border:1px solid var(--border); border-radius:8px; outline:none;
    }
    .mock-form select {
      appearance:none; -webkit-appearance:none; padding-right:36px;
      background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'><path d='M1 1l5 5 5-5' stroke='%23536070' stroke-width='1.5' fill='none' stroke-linecap='round'/></svg>");
      background-repeat:no-repeat; background-position:right 14px center;
    }
    .mock-consent { display:grid; grid-template-columns:18px 1fr; gap:10px; align-items:start;
      font-family: var(--muse-font-family-default); font-size:13px; color: var(--text-subtle); line-height:18px; }
    .mock-consent input { width:18px; height:18px; margin-top:1px; }
    .mock-submit { margin-top:8px; width:100%; padding:14px 20px; font-family: var(--muse-font-family-default);
      font-weight:600; font-size:16px; color:#fff; background: var(--accent); border:none; border-radius:100px; cursor:pointer; }
  </style>`;

function applySwaps(str) {
  return ASSET_SWAPS.reduce((acc, [re, rep]) => acc.replace(re, rep), str);
}

function readFragment(file, label) {
  if (!fs.existsSync(file)) {
    console.error(`  ⚠ Missing ${label}: ${path.relative(ROOT, file)} — inserting placeholder.`);
    return `<!-- MISSING: ${label} (${path.relative(ROOT, file)}) -->`;
  }
  return applySwaps(fs.readFileSync(file, 'utf8'));
}

function build() {
  const font   = readFragment(FONT_FILE,   'head-font.html');
  const styles = readFragment(STYLES_FILE, 'head-styles.html');
  let   body   = readFragment(BODY_FILE,   'page-body.html');

  // Replace the empty Marketo form with the mock form for preview
  body = body.replace(/<form id="mktoForm_\d+"><\/form>/, MOCK_FORM);

  const html = `<!DOCTYPE html>
<!--
  AUTO-GENERATED by preview/build-preview.js — DO NOT EDIT BY HAND.
  Edit the real fragments in src/ and re-run the script.
  LOCAL PREVIEW ONLY — never hand this off.
-->
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>CCNA LP — Local Preview (auto-built)</title>
${font}
${styles}
${MOCK_FORM_CSS}
</head>
<body>
${body}
</body>
</html>`;

  fs.writeFileSync(OUT, html);
  const stamp = new Date().toLocaleTimeString();
  console.log(`  ✓ [${stamp}] Preview rebuilt → ${path.relative(ROOT, OUT)}`);
}

// --- Run: once, or in watch mode ---
const watch = process.argv.includes('--watch');

build();

if (watch) {
  console.log('  👀 Watching src/ for changes… (Ctrl+C to stop)');
  [FONT_FILE, STYLES_FILE, BODY_FILE].forEach((file) => {
    if (fs.existsSync(file)) {
      fs.watch(file, { persistent: true }, () => {
        try { build(); } catch (e) { console.error('  ✗ Build error:', e.message); }
      });
    }
  });
}


Two important notes so this "just works"

Your src/page-body.html mock-form swap depends on one exact pattern. The script looks for <form id="mktoForm_1234"></form> (any number) and replaces it with the mock. That matches what we wrote in v0.4 — good. If you ever change that line's format, update the regex on this line:

js
Copy Code
body = body.replace(/<form id="mktoForm_\d+"><\/form>/, MOCK_FORM);
The mock-form CSS is injected by the script, not pulled from src/. That's intentional — mock styles are preview-only and shouldn't live in your handoff files. So when you tweak real form styling later, that goes in src/head-styles.html under .mktoForm; the mock just approximates layout.



Your new workflow

Copy Code
1. Edit any file in  src/
2. Run:  node preview/build-preview.js --watch     (leave it running)
3. Open preview/index.html with Live Server (once)
4. Save in src/  →  script rebuilds  →  Live Server auto-reloads

Two terminals/processes running together = edit src/, see it instantly. You never touch preview/index.html by hand again — in fact, the script stamps it "AUTO-GENERATED — DO NOT EDIT."



Optional: one-command convenience

If you'd like to skip remembering the command, I can add a tiny package.json with npm scripts so you just run npm run dev. It would look like:


json
Copy
{
  "name": "ccna-marketo-lp-preview",
  "private": true,
  "scripts": {
    "build": "node preview/build-preview.js",
    "dev": "node preview/build-preview.js --watch"
  }
}

Then npm run dev starts the watcher. (Still zero dependencies — pure Node.)



Quick recap

build-preview.js assembles src/ → preview/index.html, swaps in local asset paths, injects the mock form. ✅
--watch rebuilds on save; pair with Live Server for instant feedback. ✅
src/ stays clean with Marketo // TODOs — the path-swapping & mock live only in the generated preview. ✅

Want me to:


(a) add that package.json so it's a tidy npm run dev, and/or
(b) update the README to document this local preview workflow (so future-you, or a teammate, knows how to run it)?

Either or both — just say the word!



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
yep, let's do the package and update readme!


CIRCUIT | Claude Opus 4.8
Here you go — the package.json for the tidy npm run dev command, plus the README updated to v0.5 documenting the full local preview workflow.



package.json

json
Copy
{
  "name": "ccna-marketo-lp-preview",
  "version": "0.5.0",
  "private": true,
  "description": "Local preview tooling for the CCNA 'Stay on Track' Marketo landing page. Assembles src/ fragments into a browser-viewable page. NOT a Marketo build step.",
  "scripts": {
    "build": "node preview/build-preview.js",
    "dev": "node preview/build-preview.js --watch"
  },
  "license": "UNLICENSED"
}


Zero dependencies — the builder uses only Node's built-in fs and path modules, so there's no npm install step and no node_modules to worry about. "private": true and "license": "UNLICENSED" just keep it from ever being accidentally published.




README.md (v0.5)

markdown
Copy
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

Then right-click preview/index.html → Open with Live Server (once).


Copy Code
Edit src/  →  script rebuilds preview/index.html  →  Live Server reloads

Command	Does
npm run build	Assemble preview/index.html once
npm run dev	Same, but rebuilds on every save (watch mode)

What the builder does

Reads the three src/ fragments and wraps them in a valid HTML doc.
Swaps Marketo placeholder asset URLs → local ../assets/ paths (so images render locally — your src/ files stay clean).
Injects a mock form (.mock-* classes) so you can judge card height/spacing/column balance. The real form is built in Marketo.


⚠️ Never hand off preview/index.html. It's auto-generated, uses
local asset paths, and contains a fake form. It's stamped
"AUTO-GENERATED — DO NOT EDIT." Always edit the src/ fragments.




Design Tokens (MUSE)

Font: Inter — Regular (400), Medium (500), Semibold (600)
Theming: CSS custom properties scoped to mode classes (.muse-light, .muse-dark, .muse-gray, .muse-contrast-light, .muse-contrast-dark)
Hero heading: --muse-font-size-110 (60px), Semibold
Body / benefit copy: --muse-font-size-30, Regular
Benefit titles: --muse-font-size-30, Semibold
Form card: radius/50 (16px), shadow 0 4px 20px rgba(0,0,0,0.05)


Status Tracker

Section	Status
Tokens (typography, radii, 5 color modes)	✅ Done
Marketo form overrides (.mktoForm + !important)	✅ Done
Hero (logo, heading, body, 3 benefits, form column)	✅ Done (v0.4)
Local preview tooling (build-preview.js, npm scripts)	✅ Done (v0.5)
Gradient overlay	⚠️ Approx — tune on live render
Lower "Reaching CCNA…" band + icon cards	⬜ Next
Form built in Marketo UI (7 fields + consent)	⬜ Pending
Asset URLs → Marketo Design Studio	⬜ Pending (TODOs in code)
Real Form ID swapped in	⬜ Pending


Handoff Package (what goes to the Marketo builder)

Include:


src/ (the three fragments — with // TODO asset URLs + form ID)
assets/ (source images to upload to Design Studio)
docs/ (implementation notes + token reference)
README.md

Exclude:


preview/ and package.json (your local tooling — not needed for the build)


Version Control

Local Git for development; SharePoint folder for backup/sharing as a
stopgap until GitHub access is granted. Each source file carries a
changelog header.


Copy Code

---

### What changed in v0.5
- **`package.json`** added → `npm run dev` (watch) and `npm run build` (one-shot), zero dependencies.
- **README** bumped to v0.5 with:
  - A new **Local Preview** section (setup + daily workflow + what the builder does).
  - File map updated to include `assets/`, `preview/`, and `package.json`.
  - A clear **Handoff Package** section spelling out what to include vs. exclude — exactly the clarity your Marketo builder will appreciate.
  - Architecture note clarifying that Node is used *only* for local preview, not as a Marketo build step (heading off the same confusion that tripped up the Figma Make attempt).
  - Status tracker updated.

---

You've now got a complete, self-documenting local dev loop:

ccna-marketo-lp/
├── src/ ← deliverables (clean, paste-ready)
├── assets/ ← source images
├── preview/ ← local-only: build-preview.js + generated index.html
├── docs/ ← implementation notes + token reference
├── package.json ← npm run dev / build
├── README.md
└── .gitignore


Copy Code

**Suggested next step:** now that you can see your work live, let's build the **lower "Reaching CCNA is closer than you think" band** with the icon-card row — that's the last major structural section before the page is layout-complete. Want to tackle that next? If so, it'd help to know how many cards there are and whether you have the icons/copy, or if we should stub them as placeholders for now.


Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
one thing to finish up - do i need to actually run a command to tell my repo to read the package.js, or does that happen automatically?


CIRCUIT | Claude Opus 4.8
Good question — and the short answer is: no, you don't need to run anything to "register" package.json. There's no activation step. Node and npm just look for a package.json in the current folder automatically whenever you run a command. Let me unpack the nuance though, because there are a couple of spots where people trip up.



What's automatic vs. what you actually run

Thing	Automatic?	What you do
npm "finding" / reading package.json	✅ Yes	Nothing — it reads it on every command
Running your scripts	❌ No	You type npm run dev / npm run build
npm install (dependencies)	⚠️ N/A here	Skip it — you have zero dependencies

So the file isn't something you "turn on." It just sits there, and the moment you run an npm command from that folder, npm reads it.



The one thing that actually matters: where you run the command

This is the real gotcha. npm reads the package.json in your current working directory (the folder your terminal is "in"). So:


Open a terminal in VS Code (Terminal → New Terminal).

Make sure it's pointed at your project root — the folder that contains package.json:

Copy Code
ccna-marketo-lp/      ← terminal should be HERE
├── package.json
├── src/
├── preview/
└── ...
VS Code usually opens the terminal at your project root automatically if you opened the folder via File → Open Folder. You can confirm with:

bash
Copy Code
pwd        # Mac/Linux — prints current folder
cd         # Windows (alone) — prints current folder
You should see the path ending in ccna-marketo-lp.

Then just run:

bash
Copy
npm run dev

If you run it from the wrong folder, npm will complain it can't find a package.json (or finds the wrong one). That's the only real "registration" issue you'll hit — and it's just about location, not setup.



Quick sanity check

Want to confirm npm sees your scripts before committing to the watch mode? Run:


bash
Copy
npm run

With no script name, npm just lists the available scripts it found in your package.json. You should see:


Copy Code
Scripts available in ccna-marketo-lp-preview via `npm run`:
  build
    node preview/build-preview.js
  dev
    node preview/build-preview.js --watch

If you see that list, everything's wired correctly. ✅



About npm install (you can skip it — but here's why it's safe to run)

You may have seen tutorials say "run npm install first." That step downloads dependencies into a node_modules/ folder. Since our builder uses only Node's built-in modules (fs, path), you have no dependencies, so there's nothing to install.


Running npm install anyway won't hurt — it'll just create a tiny package-lock.json and an empty-ish node_modules/. (Our .gitignore already excludes node_modules/.)
But it's genuinely unnecessary here. You can go straight to npm run dev.


TL;DR

No activation command — npm reads package.json automatically.
The only requirement: run the command from the folder that contains package.json (your project root).
Skip npm install — zero dependencies.
Sanity check with npm run (lists your scripts) → then npm run dev.

Once you've confirmed npm run dev is humming and Live Server is showing the hero, we'll be perfectly set up to build the lower "Reaching CCNA…" band next. 🚀



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
ok perfect! let's keep going. here's the screenshot for the closer than you think timeline. attached is the screenshot for the layout, as well as the icons you'll need- filenames correspond with the title of each stage. each circle representing the stage is 125px, and they actually use a color that isn't in the main brand palette (bright blue): 02C8FF. we have permission to use it, and we can add it to our tokens file

Uploaded files:

ccna-closer-than-you-think.png

pass.png

practice.png

CIRCUIT | Text & image file upload | Claude Opus 4.8
Perfect — this is a clean, well-specced section. I can read the layout clearly from the screenshot, and the 4 icons + filenames map neatly to the stages. Let me build it, but first let me lay out what I'm seeing and flag the one thing worth a decision (that off-palette blue).



What I'm reading from the screenshot

A centered section on a light/white surface with:


Centered heading "Reaching CCNA is closer than you think" + a centered subhead
A 4-stage horizontal timeline, each stage = a 125px bright-blue circle with a dark icon, connected by thin horizontal lines between circles
Below each circle: a stage title (Study / Practice / Schedule / Pass before Feb 2027) + a short body blurb

Stage	Icon file	Title	Blurb
1	study.png	Study	Stay focused on your studies, including practice with hands-on labs.
2	practice.png	Practice	Check your readiness with practice exams.
3	schedule.png	Schedule	Before the new CCNA releases, schedule your exam.
4	pass.png	Pass before Feb 2027	You've got this! Get ready to pass the exam with confidence.


The off-palette blue — recommended token approach

#02C8FF isn't in the 5 semantic modes, and that's fine — but I want to add it deliberately so it's documented, not a magic hex floating in the CSS. Since you said we can add it to the tokens file, here's my recommendation:


Treat it as a campaign accent rather than overloading the existing semantic accent (#0A60FF Cisco Blue). That keeps the brand-system accent clean while giving this campaign its bright-blue moment. I'll add:


css
Copy Code
--muse-campaign-accent: #02C8FF;   /* CCNA "closer than you think" timeline circles
                                      Off-palette, approved for this campaign. Not a
                                      core MUSE semantic token. */

I'll scope it in :root (not inside a mode class) since it's a fixed campaign color, not mode-dependent. We'll document it in tokens-reference.md with the "approved, campaign-specific, off-palette" note so nobody mistakes it for a core MUSE token later.



One quick check: do you want this color usable across the whole page (e.g., if it shows up elsewhere later), or strictly scoped to this timeline? I've defaulted to a page-wide --muse-campaign-accent since that's the most flexible — but if you'd rather I lock it tight to the timeline only, say the word and I'll scope it to .timeline instead.




A couple of layout decisions to confirm

The connector lines — in the screenshot they run behind/between the circles at vertical center. I'll draw them as a single thin line behind the row of circles (cleaner than 3 separate segments), masked so they appear between circles. Color looks like a subtle gray (border-ish, ~`#DCE2E8`). Sound right?
Responsive behavior — desktop-first, 4-across. Below the breakpoint, I'll stack them 2×2 (then 1-up on very narrow). The screenshot is clearly designed for the 4-across desktop view, so that's the priority. OK?
Section background — light/white (.muse-light). The screenshot shows it on white, sitting below the dark hero. Confirm it's not the gray surface.


What I'll build once you confirm

page-body.html → replace the stubbed <!-- LOWER BAND --> comment with the real timeline section (heading, subhead, 4 stages with icon + title + blurb, connector line).
head-styles.html → add the --muse-campaign-accent token + .timeline layout CSS (125px circles, connector line, 4-col grid, responsive stack).
tokens-reference.md → document #02C8FF as approved campaign accent.
build-preview.js → add 02C8FF icon asset swaps so the 4 timeline icons render locally (study.png, practice.png, schedule.png, pass.png → ../assets/...).
Bump to v0.6.


Before I write it, just confirm these four:


Campaign accent scope: page-wide --muse-campaign-accent (my default) or timeline-only?
Connector line: single thin gray line behind circles — yes?
Responsive: 4-across desktop → 2×2 stack on smaller — good?
Section surface: white (.muse-light) — correct?

Answer those (even just "all good") and I'll generate the v0.6 files.



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
1. page wide
2. single thin line is good, should be the same accent blue
3. responsive - good as proposed
4. yes to white


CIRCUIT | Claude Opus 4.8
Perfect — all four confirmed. One small but important catch on #2 that I want to flag before building:



You said the connector line should be the accent blue. Just to be precise about which blue: did you mean the campaign bright blue #02C8FF (matching the circles) or the core Cisco Blue #0A60FF? In the screenshot the line reads as a faint gray, so this is a deliberate change from the reference. I'll go with the campaign blue #02C8FF to match the circles since that's the most likely intent — but I'll add a one-line comment so it's a trivial swap if you meant the other blue or want it lighter/thinner. Flagging because "accent blue" is slightly ambiguous now that we have two blues in play.



Here's the v0.6 build. Four files touched.



1. head-styles.html — additions (v0.6)

html
Copy
<!--
  ============================================================
  head-styles.html — TIMELINE ADDITIONS
  Version: v0.6
  Changelog:
    v0.6 — Added --muse-campaign-accent (#02C8FF, approved off-palette).
           Added .timeline section: centered head, 4x 125px circles,
           single connector line, 4-col grid, 2x2 responsive stack.
  ============================================================
-->
<style>

  /* ---------- CAMPAIGN ACCENT TOKEN ----------
     #02C8FF — bright blue, APPROVED for the CCNA "closer than you
     think" campaign. NOT a core MUSE semantic token. Page-wide scope
     by request. Distinct from --accent (#0A60FF Cisco Blue). */
  :root {
    --muse-campaign-accent: #02C8FF;
  }

  /* ---------- TIMELINE SECTION ---------- */
  .timeline {
    background-color: var(--surface);   /* .muse-light => white */
    padding: 96px 60px;
  }

  .timeline__inner {
    max-width: 1320px;
    margin: 0 auto;
  }

  /* Centered heading + subhead */
  .timeline__head {
    text-align: center;
    margin-bottom: 64px;
  }
  .timeline__heading {
    font-family: var(--muse-font-family-default);
    font-weight: 600;                          /* Semibold */
    font-size: var(--muse-font-size-110);      /* 60px — match hero scale */
    line-height: var(--muse-line-height-110);
    color: var(--text);
    margin: 0 0 12px;
  }
  .timeline__subhead {
    font-family: var(--muse-font-family-default);
    font-weight: 400;
    font-size: var(--muse-font-size-30);
    line-height: var(--muse-line-height-30);
    color: var(--text-subtle);
    margin: 0;
  }

  /* ---------- STAGES ROW ---------- */
  /* The connector line is a single element behind the circles,
     spanning between the first and last circle centers. */
  .timeline__stages {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
    position: relative;
  }

  /* Single connector line (behind circles, at circle vertical center).
     Circle is 125px, so center sits at 62.5px from the row top. */
  .timeline__stages::before {
    content: "";
    position: absolute;
    top: 62.5px;                 /* vertical center of the 125px circle */
    left: 12.5%;                 /* ≈ center of first column (1/8 of width) */
    right: 12.5%;                /* ≈ center of last column */
    height: 1px;
    background-color: var(--muse-campaign-accent);  /* // SWAP if a different/lighter line is wanted */
    z-index: 0;
  }

  .stage {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    position: relative;
    z-index: 1;                  /* sit above the connector line */
  }

  .stage__circle {
    width: 125px;
    height: 125px;
    border-radius: var(--muse-radius-circle, 100px);  /* full circle */
    background-color: var(--muse-campaign-accent);    /* #02C8FF */
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 24px;
  }
  .stage__icon {
    width: 56px;                 /* icon size within the 125px circle */
    height: 56px;
    display: block;
  }

  .stage__title {
    font-family: var(--muse-font-family-default);
    font-weight: 600;            /* Semibold */
    font-size: var(--muse-font-size-50);   /* stage title — confirm token */
    line-height: var(--muse-line-height-50);
    color: var(--text);
    margin: 0 0 12px;
  }
  .stage__body {
    font-family: var(--muse-font-family-default);
    font-weight: 400;
    font-size: var(--muse-font-size-30);
    line-height: var(--muse-line-height-30);
    color: var(--text-subtle);
    margin: 0;
    max-width: 26ch;
  }

  /* ---------- RESPONSIVE (desktop-first; 2x2 then 1-up) ---------- */
  @media (max-width: 960px) {
    .timeline { padding: 72px 24px; }
    .timeline__stages { grid-template-columns: repeat(2, 1fr); gap: 48px 24px; }
    /* Connector line spans only the full 4-across layout; hide on stack
       since it no longer maps to a single row. */
    .timeline__stages::before { display: none; }
  }
  @media (max-width: 540px) {
    .timeline__stages { grid-template-columns: 1fr; }
  }

</style>


2. page-body.html — replace the stub (v0.6)

Replace the <!-- LOWER BAND (future scope — stub) --> block from v0.4 with this:


html
Copy
<!-- ============ TIMELINE: "Reaching CCNA is closer than you think" ============ -->
<section class="muse-light timeline">
  <div class="timeline__inner">

    <div class="timeline__head">
      <h2 class="timeline__heading">Reaching CCNA is closer than you think</h2>
      <p class="timeline__subhead">
        You've already invested time in your CCNA journey. Keep going and plan ahead.
      </p>
    </div>

    <div class="timeline__stages">

      <!-- Stage 1 -->
      <div class="stage">
        <div class="stage__circle">
          <!-- // TODO: replace with Marketo Design Studio asset URL -->
          <img class="stage__icon" src="study.png" alt="" aria-hidden="true" />
        </div>
        <p class="stage__title">Study</p>
        <p class="stage__body">Stay focused on your studies, including practice with hands-on labs.</p>
      </div>

      <!-- Stage 2 -->
      <div class="stage">
        <div class="stage__circle">
          <!-- // TODO: replace with Marketo Design Studio asset URL -->
          <img class="stage__icon" src="practice.png" alt="" aria-hidden="true" />
        </div>
        <p class="stage__title">Practice</p>
        <p class="stage__body">Check your readiness with practice exams.</p>
      </div>

      <!-- Stage 3 -->
      <div class="stage">
        <div class="stage__circle">
          <!-- // TODO: replace with Marketo Design Studio asset URL -->
          <img class="stage__icon" src="schedule.png" alt="" aria-hidden="true" />
        </div>
        <p class="stage__title">Schedule</p>
        <p class="stage__body">Before the new CCNA releases, schedule your exam.</p>
      </div>

      <!-- Stage 4 -->
      <div class="stage">
        <div class="stage__circle">
          <!-- // TODO: replace with Marketo Design Studio asset URL -->
          <img class="stage__icon" src="pass.png" alt="" aria-hidden="true" />
        </div>
        <p class="stage__title">Pass before Feb 2027</p>
        <p class="stage__body">You've got this! Get ready to pass the exam with confidence.</p>
      </div>

    </div>
  </div>
</section>
<!-- ============================================================================ -->


Note on the icons: I set alt="" / aria-hidden="true" because each icon is paired with a visible text title right below it — so the icon is decorative for screen-reader purposes, and the title carries the meaning. This avoids redundant "Study, Study" announcements. If you'd rather the icons carry alt text, easy change.




3. build-preview.js — add icon asset swaps (v0.6)

Add these four lines to the ASSET_SWAPS array so the timeline icons render locally:


js
Copy
const ASSET_SWAPS = [
  [/url\(['"]?Dark Gradient 1\.png['"]?\)/g, "url('../assets/Dark Gradient 1.png')"],
  [/url\(['"]?check\.png['"]?\)/g,           "url('../assets/check.png')"],
  [/src=['"]learn-with-cisco-logo\.svg['"]/g, "src='../assets/learn-with-cisco-logo.svg'"],

  // v0.6 — timeline stage icons
  [/src=['"]study\.png['"]/g,    "src='../assets/study.png'"],
  [/src=['"]practice\.png['"]/g, "src='../assets/practice.png'"],
  [/src=['"]schedule\.png['"]/g, "src='../assets/schedule.png'"],
  [/src=['"]pass\.png['"]/g,     "src='../assets/pass.png'"],
];


4. tokens-reference.md — add the campaign accent (v0.6)

Add this section:


markdown
Copy
## Campaign Accent (off-palette, approved)

| Token | Value | Usage | Notes |
|-------|-------|-------|-------|
| `--muse-campaign-accent` | `#02C8FF` | CCNA timeline circles + connector line | **Off-palette.** Approved for the CCNA "closer than you think" campaign only. NOT a core MUSE semantic token. Page-wide scope. Distinct from `--accent` (`#0A60FF` Cisco Blue). |


v0.6 recap

Campaign accent #02C8FF added page-wide in :root, clearly documented as off-palette/approved. ✅
Timeline section built: centered head, 4× 125px circles, single connector line (in campaign blue per your call), 4-col grid → 2×2 → 1-up responsive. ✅
Preview builder updated to swap the 4 icon paths so it renders locally. ✅
Tokens doc updated. ✅

Two things to eyeball on the live preview

Connector line position — I anchored it at left/right: 12.5% (the approximate center of the outer columns). With gap: 24px the exact column centers shift a hair; if the line under/overshoots the first/last circles, that 12.5% is the number to nudge. Easy to dial in visually.
stage__title token — I mapped it to font-size-50 (same as the form card title guess). Confirm against Figma when you can.

Run npm run dev and it should drop right in below the hero. Want me to bump the README status tracker to mark the timeline done and update the version line to v0.6?



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
timeline section is looking great!! that said, now the header is messed up. can you double check my head styles file to make sure i'm not missing a closing tag or something?

Uploaded files:
head-styles.html

CIRCUIT | Text & image file upload | Claude Opus 4.8
Great catch instinct — but the good news is your tags are fine. There's no missing closing tag. The problem is a CSS variable naming mismatch between your two <style> blocks, and it explains exactly why the timeline looks great but the hero/header broke.


Let me show you what's happening.



The root cause: two different variable naming conventions

Your file has two <style> blocks that use different variable names for the same things, and they don't talk to each other.


Block 1 (your v0.3 — the real, full styles) uses the prefixed MUSE names:


css
Copy Code
--muse-color-surface
--muse-color-text
--muse-color-text-subtle
--muse-color-accent

Block 2 (the v0.6 timeline I gave you) uses short names:


css
Copy Code
var(--surface)
var(--text)
var(--text-subtle)

Here's the critical part: in my earlier examples and the preview file, I'd been using the short names (--surface, --text, etc.) — those were the simplified ones from the preview scaffold. But your actual production head-styles.html (v0.3) defines the full --muse-color-* names. The two never got reconciled.


Why the timeline still looks fine

The timeline mostly uses --muse-campaign-accent (which is defined) and --muse-radius-circle (defined). Its text colors fall back to inherited/default values that happen to look okay on white. So it renders "well enough."


Why the header broke

This is the actual culprit. Your v0.6 block contains:


css
Copy Code
:root {
  --muse-campaign-accent: #02C8FF;
}

That's a second :root block. It's harmless on its own — but the bigger issue is that the timeline <style> block references undefined variables (--surface, --text, --text-subtle), and more importantly, there's nothing in your file actually breaking the header via tags. So let me be precise about what's really happening to the header 👇



Wait — let me reframe. What's actually wrong with the header?

Looking carefully, your hero/header uses the .lp-* classes (.lp-page, .lp-hero, .lp-form) from your v0.3 block — NOT the .hero / .hero__grid classes from the v0.4 markup I wrote.


This tells me something important: your page-body.html and your head-styles.html are out of sync. Your CSS is the older .lp-* layout system, but somewhere the markup may have shifted. So before I send you chasing a phantom closing tag, I need to see what's really mismatched.


Can you confirm one thing for me: in your current page-body.html, does the hero use:


(A) class="lp-page", class="lp-hero", class="lp-form" (the v0.3 system), or
(B) class="muse-dark hero", class="hero__grid", etc. (the v0.4 system I wrote)?

That answer determines the fix, because your two files are using two different layout vocabularies, and that mismatch — not a broken tag — is almost certainly why the header "messed up" the moment the timeline block was added.



The clean fix (regardless of A or B)

The real problem is variable-name drift. Let's unify on your production convention (--muse-color-*), since that's what your big, finished v0.3 block uses. I'll correct the timeline block to match:


Replace the timeline <style> block's variable references like this:


Timeline block (wrong)	Should be (your convention)
var(--surface)	var(--muse-color-surface)
var(--text)	var(--muse-color-text)
var(--text-subtle)	var(--muse-color-text-subtle)

Here's the corrected timeline block — swap your current v0.6 <style> block for this (only the variable names changed; everything else is identical):


html
Copy
<style>
  /* ---------- CAMPAIGN ACCENT TOKEN ---------- */
  :root {
    --muse-campaign-accent: #02C8FF;
  }

  /* ---------- TIMELINE SECTION ---------- */
  .timeline {
    background-color: var(--muse-color-surface);   /* was --surface */
    padding: 96px 60px;
  }
  .timeline__inner { max-width: 1320px; margin: 0 auto; }

  .timeline__head { text-align: center; margin-bottom: 64px; }
  .timeline__heading {
    font-family: var(--muse-font-family-default);
    font-weight: var(--muse-font-weight-semibold);
    font-size: var(--muse-font-size-120);          /* 60px in YOUR scale (see note!) */
    line-height: var(--muse-line-height-120);
    color: var(--muse-color-text);                 /* was --text */
    margin: 0 0 12px;
  }
  .timeline__subhead {
    font-family: var(--muse-font-family-default);
    font-weight: var(--muse-font-weight-regular);
    font-size: var(--muse-font-size-30);
    line-height: var(--muse-line-height-30);
    color: var(--muse-color-text-subtle);          /* was --text-subtle */
    margin: 0;
  }

  .timeline__stages {
    display: grid; grid-template-columns: repeat(4, 1fr);
    gap: 24px; position: relative;
  }
  .timeline__stages::before {
    content: ""; position: absolute; top: 62.5px;
    left: 12.5%; right: 12.5%; height: 1px;
    background-color: var(--muse-campaign-accent);
    z-index: 0;
  }
  .stage {
    display: flex; flex-direction: column; align-items: center;
    text-align: center; position: relative; z-index: 1;
  }
  .stage__circle {
    width: 125px; height: 125px;
    border-radius: var(--muse-radius-circle);
    background-color: var(--muse-campaign-accent);
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 24px;
  }
  .stage__icon { width: 56px; height: 56px; display: block; }
  .stage__title {
    font-family: var(--muse-font-family-default);
    font-weight: var(--muse-font-weight-semibold);
    font-size: var(--muse-font-size-50);
    line-height: var(--muse-line-height-50);
    color: var(--muse-color-text);                 /* was --text */
    margin: 0 0 12px;
  }
  .stage__body {
    font-family: var(--muse-font-family-default);
    font-weight: var(--muse-font-weight-regular);
    font-size: var(--muse-font-size-30);
    line-height: var(--muse-line-height-30);
    color: var(--muse-color-text-subtle);          /* was --text-subtle */
    margin: 0; max-width: 26ch;
  }

  @media (max-width: 960px) {
    .timeline { padding: 72px 24px; }
    .timeline__stages { grid-template-columns: repeat(2, 1fr); gap: 48px 24px; }
    .timeline__stages::before { display: none; }
  }
  @media (max-width: 540px) {
    .timeline__stages { grid-template-columns: 1fr; }
  }
</style>


⚠️ Two more important things I caught while reading your file

1. Your font-size scale is DIFFERENT from what I assumed!
This is a big one. Your actual v0.3 token block defines:


css
Copy Code
--muse-font-size-120: 60px;   /* ← 60px is 120, NOT 110! */
--muse-font-size-110: 48px;   /* ← 110 is 48px */
--muse-font-size-130: 76px;

But back when we discussed the hero heading, you told me "it's actually 60," and I mapped that to --muse-font-size-110. In your real file, 60px = --muse-font-size-120. So:


The timeline heading above I've set to --muse-font-size-120 (correct 60px).
Your hero heading — check whether it's pointing at -110 (which is 48px in your file) when you wanted 60px. That mismatch could be part of why the header looks off! Your v0.3 hero (.lp-hero__title) actually uses -130 (76px).

2. Your hero uses .lp-* classes, mine used .hero__*.
As noted above — your production CSS never adopted the v0.4 .hero system. So if your page-body.html has .hero__grid markup, none of it is styled. This is the most likely "header is messed up" cause.



My recommendation

Before more code, let's reconcile the two systems so we're not debugging ghosts. Could you paste your current page-body.html? Once I see which class vocabulary your markup actually uses (.lp-* vs .hero__*) and your real font scale, I can:


Confirm the true cause of the header breakage,
Unify everything on one naming convention + your real token scale, and
Give you a clean, consistent v0.7 set.

To directly answer your original question though: you're not missing a closing tag — both <style> blocks are properly opened and closed. The issue is variable-name drift (and likely a class-name mismatch) between blocks. Paste page-body.html and I'll nail it down.



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
yep, here's the body!

Uploaded files:
page-body.html

CIRCUIT | Text & image file upload | Claude Opus 4.8
Thanks — and this actually explains everything. The file came through as text only, with all the HTML tags stripped out. That's the smoking gun.



What this tells us

When I look at your page-body.html, I see only the content — "Stay on track for CCNA success," the benefit blurbs, "✓" characters, etc. — but none of the markup: no <section>, no <div class="...">, no <h1>, nothing.


Two possibilities:


The paste into this chat stripped the tags (most likely — chat interfaces sometimes render/flatten HTML), and your actual file on disk is fine. OR
Your actual file lost its tags during an edit/save (less likely, but worth ruling out).

Either way, I can't see your real class names from this, so I can't yet confirm .lp-* vs .hero__*. But here's the thing — I don't think I need to anymore. The content order you pasted tells me what I need:



Notice your benefit titles read "Find everything you need from the experts who know what it takes to pass" and "Take advantage of special offers..." — these are longer/different from the shortened versions I put in the v0.4 markup ("Everything you need," "A special offer"). And there's a › chevron on the terms link.



That means your page-body.html is the v0.3-era body that pairs with your v0.3 .lp-* CSS — not the v0.4 .hero__* markup I wrote. So your hero has always been the .lp-* system, and it was working fine until the timeline block was appended.



So what actually broke the header?

Let's rule this out cleanly. Since your hero is .lp-* and it worked before you added the timeline block, the timeline <style> block is the only new variable. The most likely culprits, in order:


The duplicate :root in the timeline block. This is valid CSS and shouldn't break the header… but if anything in that second block has a syntax error, the browser can discard rules after the error — which could cascade up and affect earlier elements. Worth a hard look.

A stray/mismatched tag in the timeline markup you pasted into page-body.html. Since your file paste stripped tags, I genuinely can't verify the timeline markup closed all its <div>s. An unclosed <div> in the timeline section can visually break everything above it by throwing off the document structure — and that would absolutely "mess up the header." This is my new leading theory.



How to actually diagnose this in 60 seconds

Rather than me guessing blind from de-tagged text, let's get a real answer:


Option 1 — Browser DevTools (fastest):


Open your live preview, right-click the broken header → Inspect.
Look at the Console tab — CSS syntax errors sometimes show as warnings.
In the Elements tab, check if the timeline <section> is nested inside the hero (it shouldn't be). If the timeline appears inside the hero's DOM, you've got an unclosed <div> in the hero/form-card.

Option 2 — Re-share the file so tags survive:
Paste page-body.html again, but wrap the whole thing in a code block (triple backticks ``` before and after). That preserves the <tags> so I can actually read the structure and spot an unclosed <div> directly.


Copy Code
```
<paste your page-body.html here, tags and all>
```


My strong hunch (and the likely fix)

Given that the header broke the moment the timeline was added, I'd bet on an unclosed <div> in the timeline markup — most likely a missing </div> on one of the .stage blocks or the .timeline__inner/.timeline__stages wrapper. When a <div> doesn't close, the browser auto-nests everything that follows, and the layout above can collapse.


To check fast: in your page-body.html, count that the timeline section has balanced divs:


<section class="muse-light timeline"> → needs </section>
<div class="timeline__inner"> → needs </div>
<div class="timeline__head"> → </div>
<div class="timeline__stages"> → </div>
4× <div class="stage"> → each needs its own </div>
each .stage has a <div class="stage__circle"> → </div>

That's the spot most likely to have a missing </div>.



TL;DR

Your file paste lost all its HTML tags, so I can't read the structure — but the content confirms your hero is the v0.3 .lp-* system, working fine until the timeline was added.
The header almost certainly broke from either a syntax slip in the timeline <style> block or (my leading bet) an unclosed <div> in the timeline markup.
Re-paste page-body.html inside a code block so the tags survive, and I'll spot the exact unclosed tag immediately. Or pop open DevTools → Elements and check whether the timeline section is wrongly nested inside the hero.

Once I can see the real tags, this'll be a one-line fix. Want to re-share it in a code block?



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
weird, i don't know how that happened? are you able to see via a screenshot from dev tools?

Uploaded files:

Screenshot 2026-06-17 at 12.12.03 PM.png

CIRCUIT | Text & image file upload | Claude Opus 4.8
This is exactly what I needed — the DevTools Elements tree tells me the truth, and the news is good: your structure is clean. Nothing is broken, nothing is unclosed. Let me walk you through what I see.



What the DevTools tree confirms

Copy Code
<div class="lp-page muse-dark">          ✅ opens + closes
  <section class="lp-hero">              ✅ closes
    <h1 class="lp-hero__title">          ✅
    <p class="lp-hero__intro">           ✅
    <ul class="lp-hero__list">           ✅
      3× <li class="lp-hero__item">      ✅
  <section class="lp-form muse-light">   ✅ closes
    <div class="lp-form__card">          ✅ closes
      <h2 class="lp-form__title">        ✅
      <div class="mock-form">            ✅
      <a class="lp-form__terms">         ✅
  </div>                                 ✅ lp-page closes correctly
  <!-- TIMELINE comment -->
  <section class="muse-light timeline">  ✅ closes
</body>                                  ✅

Every tag is balanced. There is no unclosed <div>. My "missing </div>" theory was wrong — and I'm glad, because this is a much simpler fix.



The two things this screenshot actually reveals

1. Your hero uses .lp-* classes (confirmed)

lp-page, lp-hero, lp-form — exactly the v0.3 system, styled by your big production <style> block. Not the .hero__* system. So your hero markup is correct and matches your CSS. Good.


2. 🎯 Here's the real culprit: class="lp-page muse-dark"

Look at that top line carefully:


html
Copy Code
<div class="lp-page muse-dark">

Your entire page — hero and the wrapper — is set to .muse-dark. That means everywhere inside it, the color variables resolve to dark-mode values:


--muse-color-surface: #07182D (dark navy)
--muse-color-text: #FFFFFF (white)

The hero is supposed to be dark, so that's fine for the top. But here's the problem:



The timeline <section class="muse-light timeline"> is OUTSIDE the .lp-page muse-dark div (it's a sibling, after the closing </div>). So the timeline correctly gets .muse-light. ✅


BUT — when you added the timeline <style> block, it contains a second :root { --muse-campaign-accent }, and more importantly, the timeline block I gave you originally referenced --surface / --text (undefined in your file). You already may have started swapping those… and depending on what got changed, the header's variables may have been disturbed.



Actually — let me be precise rather than hand-wavy, because the tree shows me the header structure is fine. So if the header looks wrong, it's a styling/variable issue, not structure. The most likely scenarios:



Most likely cause + how to confirm in 30 seconds

Since structure is perfect, the header "messing up" is almost certainly one of these, and DevTools will tell you which instantly:


A. A CSS syntax error in the timeline <style> block is causing the browser to discard rules. Even one bad character (like a smart-quote " instead of a straight ", or one of those mojibake characters) can kill a chunk of CSS.



⚠️ I see a red flag for this. Your pasted files showed garbled characters like âââ where there should be box-drawing characters in comments, and â for apostrophes/dashes. That's a character-encoding problem (the file isn't being read as UTF-8). If those mojibake characters landed inside a CSS rule or value — not just comments — they'd break the CSS. This is now my leading theory.



B. The hero heading font-size token mismatch I flagged earlier (your file: -120 = 60px, but hero .lp-hero__title uses -130 = 76px). That wouldn't "break" it, just size it differently.



How to confirm the encoding/syntax theory right now

In DevTools, with the broken header element selected:


Console tab → look for any CSS warnings (e.g., "Invalid property value" or "Unexpected token"). Screenshot that if you see anything.
Click the <div class="lp-page muse-dark"> in Elements → look at the Styles panel on the right. Check whether --muse-color-surface, --muse-color-text etc. are resolving (showing a value) or showing as invalid/struck-through. If the variables are dead, the header loses its colors → "messed up."
Check your file encoding in VS Code: bottom-right status bar should say "UTF-8." If it says something else (like "Windows-1252"), that's your bug. Click it → "Reopen with Encoding" → UTF-8, or "Save with Encoding" → UTF-8.


The likely fix

If it's the encoding issue (those âââ characters), here's the clean path:


In VS Code, Save with Encoding → UTF-8 for head-styles.html.
Replace the timeline <style> block with the corrected version I gave you in my last message — the one using your real --muse-color-* names — and make sure it's typed with straight quotes and normal dashes (no smart quotes, no box-drawing mojibake inside rules).
The comment banners with âââ are harmless as long as they're inside <!-- --> or /* */ — but if any leaked into a CSS value, that's the break.


So, to directly answer you:

Yes, the DevTools screenshot was perfect — and it proves your HTML is 100% structurally sound. No missing tags. 🎉
The header issue is CSS-side, and the garbled âââ / â characters in your files point to a UTF-8 encoding problem that may be corrupting a CSS rule.
Next step: Check the Console for CSS errors and the Styles panel to see if --muse-color-* variables are resolving on the .lp-page element. Screenshot the Console (or the Styles panel for .lp-page) and I'll pinpoint the exact broken line.

Can you grab a shot of the Console tab (any red/yellow CSS warnings) or the Styles panel when .lp-page is selected? That'll show me precisely what's not resolving.



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
hmm looks like all my html files already have utf-8 encoding, and there are no errors in the console - looks like all the dark styles are resolving correctly - screenshot attached

Uploaded files:

Screenshot 2026-06-17 at 12.19.03 PM.png

CIRCUIT | Text & image file upload | Claude Opus 4.8
This is the perfect screenshot — and it actually clears my encoding theory and points to the real answer. Look at the very bottom:


Copy Code
:root {                                    index.html:256
  --muse-campaign-accent: ■ #02C8FF;

index.html:256 — your campaign token is defined way down at line 256, while .muse-dark is at line 89. Everything's resolving. No errors. All the dark variables are correct. So nothing is "broken" in the CSS-error sense.


Which means the header isn't broken at all — it's rendering exactly as coded. The real question is: what looks "wrong" to you? Because the styles are all applying cleanly.



My strong hypothesis now

Since every variable resolves and there are no errors, the header "looking messed up" is almost certainly a visual/layout shift, not a failure. The most likely candidates:


The hero background var(--muse-color-surface) is now #07182D (dark navy) — correct — but is the gradient overlay missing or mispositioned? Your .lp-page background shows just var(--muse-color-surface) with a TODO for the glow. If the page used to have something there and now doesn't, it'd look flatter/different.

Spacing/scale changed. When you added the timeline block, did the hero heading or spacing shift? The .lp-hero__title uses --muse-font-size-130 (76px) — if that looks too big/small versus your intent, that's a token choice, not a bug.

The timeline pushed layout and changed how the hero reads in context — sometimes adding a big new section below makes the thing above look off even though it's unchanged.


The honest truth: from the data, your header CSS is healthy. So I need to see the symptom, not the code.



Let me see what you see

Could you grab a screenshot of the actual rendered page (the browser viewport, not DevTools) showing the messed-up header? That's the one piece I'm missing. Right now I've confirmed:


✅ HTML structure is sound (Elements tree)
✅ No console errors
✅ UTF-8 encoding is fine
✅ All --muse-color-* variables resolve correctly
✅ --muse-campaign-accent is defined (line 256)

…so whatever's wrong is visual, and a render screenshot will let me spot it instantly.



While you grab that — one thing worth checking

Compare the header before vs. after adding the timeline. A quick test to isolate it:



Temporarily comment out the entire timeline <style> block AND the timeline <section> in your files, then reload.


If the header snaps back to normal → the timeline block is the cause (likely a layout interaction, e.g., the second <style>/:root or a margin), and we'll hunt it precisely.
If the header still looks off → the timeline was a red herring, and something else changed in the hero.


This 30-second test cleanly splits the problem in half.



Where we stand

You came in worried about a missing closing tag — and we've now definitively ruled that out (DevTools tree is balanced), along with encoding and CSS errors. That's real progress: the problem is narrower than feared.


What I need to finish the diagnosis:


A screenshot of the rendered header (browser viewport) so I can see the actual symptom, and
Ideally, the result of the comment-out test above (does the header recover when the timeline is removed?).

Send me the rendered-page screenshot and I'll pinpoint it — we're one screenshot away from the fix. 🔍



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
heres the current header! take a look while i run the test

Uploaded files:

Screenshot 2026-06-17 at 12.24.26 PM.png

CIRCUIT | Text & image file upload | Claude Opus 4.8
Found it. And it's a great catch on your part to grab this — the symptom is staring right at us, and it's not a broken tag or a layout collapse at all.


The header isn't using Inter — it's falling back to a serif font

Look at the heading "Stay on track for CCNA success" and the body text. That's a serif font (looks like Times New Roman / a default serif), not Inter (which is a clean sans-serif). Everything else — the dark navy surface, white text, blue checkmarks, the form card, spacing — is actually rendering correctly. The only thing wrong is the typeface.


That's why it "looks messed up" — the wrong font throws off the entire visual character of the header, making it read as broken even though the layout is sound.



Why this is happening

Your --muse-font-family-default is defined as:


css
Copy Code
'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;

That ends in sans-serif, so even a fallback should be sans-serif — yet you're getting serif. That tells me one of two things is happening:


Most likely: Inter isn't loading, AND the heading/body aren't actually pointing at --muse-font-family-default.


Here's the key clue — look at your .lp-hero__title and .lp-hero__intro rules in the v0.3 block:


css
Copy Code
.lp-hero__title {
  font-size: var(--muse-font-size-130); ...
  /* ❌ NO font-family declared! */
}
.lp-hero__intro {
  font-size: var(--muse-font-size-40); ...
  /* ❌ NO font-family declared! */
}

Neither the hero title nor the intro nor the benefit text ever sets font-family. They inherit it from their parent — and if nothing up the chain sets the font on <body> or .lp-page, they fall back to the browser default, which is serif.


The Marketo form text does look correct (sans-serif) because your .mktoForm * rule explicitly forces font-family: var(--muse-font-family-default) !important — but the hero text has no such rule.



The fix (one line)

Set the base font on the page wrapper or body so everything inherits Inter. Add this to your head-styles.html — simplest is to put it on .lp-page (or body):


css
Copy Code
.lp-page {
  font-family: var(--muse-font-family-default);   /* ← ADD THIS LINE */
  display: flex; flex-wrap: wrap; gap: 48px; min-height: 100vh; padding: 64px;
  background: var(--muse-color-surface);
}

Or, more robustly, set it globally so nothing slips through:


css
Copy
body, .lp-page, .timeline {
  font-family: var(--muse-font-family-default);
}

That'll cascade Inter into the hero title, intro, and benefit text in one shot.



But wait — also confirm Inter is actually loading

The serif fallback also makes me want to double-check that head-font.html is actually pasted/linked in the preview and Inter is downloading. Quick check in DevTools:


Network tab → reload → filter for "inter" or "fonts" → confirm the Google Fonts stylesheet + font files load (status 200).
Or Computed tab on the heading → look at font-family → it'll show what's actually being used.

If Inter is loading but the heading still shows serif, it's purely the missing font-family declaration (the fix above). If Inter is not loading at all, also verify your head-font.html <link> is present in the assembled preview/index.html.



Why the timeline "triggered" it (the red herring explained)

Here's the satisfying part: the timeline almost certainly didn't cause this. The hero text was probably always going to fall back to serif because it never declared a font-family — but you may not have noticed until you were closely comparing the header against the nicely-styled timeline (whose text, by inheritance from… also nothing, hmm).


Actually — this raises one more useful diagnostic: does the timeline text also show as serif in your render? If the timeline is also serif, it confirms the global "no font-family set" theory. If the timeline is sans-serif but the hero is serif, then something more specific is going on. Either way, the body { font-family: ... } fix resolves all of it.



TL;DR

🎯 The header isn't broken — it's rendering in a serif fallback font instead of Inter. Layout, colors, structure: all correct.
Cause: your .lp-hero__title / .lp-hero__intro / benefit text never declare font-family, so they inherit the browser default (serif). Only the Marketo form forces Inter explicitly.
Fix: add font-family: var(--muse-font-family-default); to .lp-page (and/or body, .timeline) so everything inherits Inter.
Also verify: Inter is actually loading (Network tab) and head-font.html is in your assembled preview.

Let me know what your comment-out test showed and whether the timeline text is also serif — but I'm confident the one-line font-family addition on body/.lp-page is your fix. Want me to write the clean v0.7 update with this baked in (plus a global body font-family so this never bites again)?



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
comment out test didn't fix the issue, and timeline font is correct (not serif). just to clarify on adding the new line - am i adding a brand new line for body, .lp-page, .timeline {
font-family: var(--muse-font-family-default);
}


CIRCUIT | Claude Opus 4.8
Two great data points from your test — and they refine the diagnosis nicely:


Comment-out test didn't fix it → confirms the timeline is innocent (as suspected). ✅
Timeline font is correct (sans-serif), hero is serif → this is the key clue. It means the font is available and working somewhere on the page, but the hero specifically isn't getting it.

That actually narrows it down: the timeline text inherits Inter fine, but the hero text doesn't. Since both live on the same page with the same --muse-font-family-default token defined, the difference must be that the hero elements aren't inheriting from a parent that sets the font — i.e., nothing in the .lp-page / .lp-hero chain declares font-family, while the timeline text happens to land on Inter through some other path (or its own inheritance chain differs).


So yes — your fix is exactly right. Let me answer your clarifying question precisely:



Yes — add a brand-new rule

You're adding a completely new CSS rule (not modifying an existing one). Drop it near the top of your head-styles.html <style> block — ideally right after the :root scale tokens, so it sets the baseline before anything else:


css
Copy
/* ───────── BASE FONT (ensures Inter cascades everywhere) ───────── */
body,
.lp-page,
.timeline {
  font-family: var(--muse-font-family-default);
}

A few notes on the why and the where:


It's a new, standalone rule — don't merge it into .lp-page { ... }. Keeping it separate and explicit (covering body, .lp-page, and .timeline) makes it bulletproof: anything inside any of those containers inherits Inter.
Placement: put it after :root (so --muse-font-family-default is already defined) and before your color modes/layout. Cascade order doesn't strictly matter for a base rule like this, but top-of-file keeps it findable.
body is the real safety net. Setting it on body means everything on the page inherits Inter unless something overrides it — which is the behavior you actually want for a single-font design.


One thing to verify while you add it

Since the timeline is fine but the hero is serif, before you call it solved, confirm the fix actually lands on the hero. After adding the rule and reloading:


Right-click the "Stay on track for CCNA success" heading → Inspect.
In the Computed tab (not Styles), look at font-family.
If it now shows Inter, -apple-system, … → fixed. 🎉
If it still shows a serif (like Times or serif) → then body isn't the parent of .lp-hero__title, OR something is overriding it. In that case, also add .lp-hero and .lp-hero__title explicitly:
css
Copy Code
.lp-hero, .lp-hero__title, .lp-hero__intro,
.lp-hero__item-title, .lp-hero__item-body {
  font-family: var(--muse-font-family-default);
}

But I expect the body, .lp-page, .timeline rule alone will do it — body should catch the hero.



Why this matters for your handoff (worth a note)

This is actually a good bug to have caught now, because it has implications for the Marketo build:



Your hero text relied on inheritance for its font, with no explicit declaration. The Marketo form looked fine only because .mktoForm * force-sets the font. On a real Marketo LP, the <body> font may differ from your local preview's default — so explicitly setting font-family on body isn't just a preview fix, it's the correct production behavior. I'd recommend keeping this rule in your handoff src/head-styles.html, not just the preview.



I'll fold a note about this into the implementation docs when we do the v0.7 cleanup.



TL;DR

Yes — add that exact block as a brand-new rule (don't merge it into .lp-page). Put it right after :root.
Use all three selectors (body, .lp-page, .timeline) — body is the catch-all safety net.
Verify via the heading's Computed → font-family showing Inter. If it's still serif, add the explicit .lp-hero* selectors as a backstop.
Keep this rule in the handoff version — it's correct production behavior, not just a preview patch.

Go ahead and add it — then tell me what the Computed font-family shows on the heading. If it's Inter, we're clean and I'll write up the consolidated v0.7 (this fix + the font-scale token reconciliation we flagged earlier). 🚀



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
that worked! font family is inter, so sounds like we're good to go there. now, the only issue is the layout. the gradient background image was showing up before - now its not. and the text and form are aligned all the way to the left hand side of the page - they should have significant padding on both sides. any idea whats going on there?


CIRCUIT | Claude Opus 4.8
Good — Inter's locked in. Now the layout. Two separate symptoms here, and I have a strong hunch they share one root cause: something is off with your .lp-page rule (the wrapper that controls both the padding and the background gradient). Let me reason through each.



Symptom 1: No padding (text/form jammed to the left edge)

Your .lp-page rule is supposed to provide the padding:


css
Copy Code
.lp-page {
  display: flex; flex-wrap: wrap; gap: 48px;
  min-height: 100vh;
  padding: 64px;          /* ← THIS is your side padding */
  background: var(--muse-color-surface);
}

padding: 64px should give you 64px on all sides. If text is flush-left, that padding isn't applying. And here's the thing — you just edited this exact rule to add the font-family line. So my #1 suspicion:



Did the font-family edit accidentally disturb the .lp-page rule? For example:


A missing semicolon after the new line, breaking the rules after it (padding/background would die).
The line got added outside the { } braces.
A stray brace closed the rule early.


Remember: I recommended adding font-family as a separate body, .lp-page, .timeline { } rule — not inside .lp-page { }. If it went inside .lp-page and a brace/semicolon got fumbled, that would break padding and background simultaneously — which is exactly the two things now failing. 🎯



Symptom 2: Gradient background gone

Same rule, same story. The gradient lives on .lp-page's background. Now — important caveat:


Looking at your v0.3 .lp-page, the background is actually just:


css
Copy Code
background: var(--muse-color-surface);
/* TODO (your team): add bottom-right Cisco Blue glow gradient */

So in the committed v0.3 file, there's only the solid color + a TODO comment — no actual gradient image. But you said "the gradient was showing up before." That means you (or a prior edit) had added a background-image to .lp-page that isn't in the version you pasted me. If your recent edit overwrote or broke that rule, the gradient would vanish along with the padding.



The unified theory

Both symptoms = the .lp-page rule's padding and background declarations stopped applying, almost certainly because the recent font-family edit introduced a syntax error in or near .lp-page. One broken brace/semicolon kills multiple declarations at once.



How to confirm in 20 seconds (DevTools)

This is the fastest way to see the break:


Right-click the hero area → Inspect.
Select the <div class="lp-page muse-dark"> element.
In the Styles panel, find the .lp-page rule and look at padding and background:
If they're struck through / missing / show a warning icon → the rule is broken (syntax error). That's your culprit.
If padding: 64px is there but greyed/overridden → something else is overriding it.
Also glance at the Console — a CSS parse error sometimes logs there.


Most likely fix

Open head-styles.html and look at your .lp-page rule and the new font-family rule right around it. You want them to look like two clean, separate rules:


css
Copy Code
/* New base-font rule — SEPARATE, fully closed */
body,
.lp-page,
.timeline {
  font-family: var(--muse-font-family-default);
}

/* .lp-page layout rule — intact, all declarations present */
.lp-page {
  font-family: var(--muse-font-family-default); /* fine to also have here */
  display: flex;
  flex-wrap: wrap;
  gap: 48px;
  min-height: 100vh;
  padding: 64px;
  background: var(--muse-color-surface);
}

Check specifically for:


A missing ; after the font-family line you added.
A missing or extra } between the new rule and .lp-page (this is the classic — an extra } would prematurely close things; a missing one would swallow the next rule).
The font-family line accidentally landing between .lp-page { and its declarations without proper syntax.


About the gradient specifically

Once padding is restored, let's also settle the gradient properly, since the v0.3 file you shared doesn't actually contain the gradient image — just the TODO. So I need to know:



Where was the gradient coming from "before"? Did you have a background-image: url(...) on .lp-page that isn't in the version you pasted me? If so, paste me your current .lp-page rule (in a code block so it survives) and I'll see exactly what's there now vs. what should be.



If you want, I can also give you a clean, correct .lp-page background that layers the dark gradient overlay properly (like we did for the .hero earlier) — using your assets/Dark Gradient 1.png locally with the Marketo // TODO for handoff.



TL;DR

Both issues are almost certainly one broken .lp-page rule — the recent font-family edit likely introduced a stray brace/semicolon that killed padding and background together.
Confirm: Inspect .lp-page in DevTools → are padding: 64px and background struck-through/missing? Check Console for a CSS parse error.
Fix: make sure the new font rule and .lp-page are two cleanly separated, fully-braced rules. Hunt for a missing ; or a stray/missing }.
Gradient: the v0.3 file you shared has no gradient image (just a TODO) — so paste your current .lp-page rule in a code block and I'll reconcile what's there.

Pop open DevTools on .lp-page and tell me whether padding/background are struck through — that'll instantly confirm the broken-rule theory. And paste the current .lp-page rule so I can see the gradient situation. We're really close! 🔧



Generate as Powerpoint

Copy to Clipboard

Good response

Bad response
KB
You

Copy to Clipboard
no parse error but the padding is struck through as you expected. how do i add a code block here so i can show you the new rule? i can't find a missing bracket. the image def needs to be added back though - i think it used to be there as URL path, but is now just a comment - i must have overwritten it


CIRCUIT | Claude Opus 4.8
Perfect — the struck-through padding confirms it: the .lp-page rule's declarations are being invalidated. Now let's get you sharing the code so I can spot it.


How to add a code block here

Type three backticks (the ` key, usually top-left of your keyboard under Esc), then optionally a language name, then your code, then three more backticks to close. Like this:


Copy Code
```css
.lp-page {
  padding: 64px;
}
```

So your message would literally be:


Line 1: ```css
Then paste your rule(s)
Last line: ```

The css part just turns on color-coding — totally optional. The key is the three backticks above and below. Paste a generous chunk — not just .lp-page, but the new font-family rule above it AND a bit after it too. The bug is usually in the seams between rules, so I want to see the boundaries.



A targeted hint while you grab it

Since padding is struck through but there's no parse error, that's a specific signature. A hard syntax error usually would show a console warning. "Struck through, no error" more often means one of these:


An invalid value on a line just before padding — the browser silently drops the bad declaration and sometimes the property name got merged with the line above. Classic cause: a missing semicolon on the font-family line, so the browser reads:

css
Copy Code
font-family: var(--muse-font-family-default)
display: flex;   /* ← now "default) display" is one invalid value */
The browser chokes on the merged line and strikes the affected declarations — without always throwing a console error. This is my #1 bet. Check: does your font-family line inside .lp-page end with a ;?

The font-family line sitting between .lp-page { and the rest without its semicolon — same effect.


So even though you can't find a missing bracket — look for a missing semicolon instead. That's a different beast and easy to miss.



On the gradient (you're right — you overwrote it)

Confirmed by your own read: it was a url() path, now it's just the /* TODO */ comment. So you didn't break it — you replaced the line. Easy to restore. Once you paste the current rule, I'll give you a clean .lp-page that:


Layers the dark gradient overlay (Dark Gradient 1.png) over the solid --muse-color-surface, like we did for .hero earlier,
Uses the local ../assets/ path for preview with the Marketo // TODO comment for handoff,
Restores padding: 64px cleanly.


TL;DR

Code block: three backticks ``` on their own line, paste code, three backticks to close. Add css after the first set for color (optional).
Paste the new font rule + .lp-page + a little after so I can see the seams.
Look for a missing semicolon, not a bracket — "struck-through padding + no parse error" strongly points to a ; missing on the font-family line, merging it into the next declaration.
Gradient: you overwrote the url() with a comment — I'll restore it properly once I see the current rule.

Paste away and I'll pinpoint it! 🔍




So the form ID was already correct, which means the embed itself isn't the problem. Since the form still isn't rendering with the right ID, the issue is most likely one of these — quickest to check in order:

Is form 6409 approved/active? A draft form returns nothing even with a correct embed.
Is the baseUrl host right? //564-WHV-323.mktoweb.com is still unconfirmed. Pull the exact host + forms2.min.js URL from Design Studio → Forms → 6409 → Form Actions → Embed Code. A wrong host = library never loads = MktoForms2 is not defined.
Console check on the live page — open dev tools:
Does forms2.min.js load (Network tab, 200)?
Type MktoForms2 in the console — defined, or error?
Any red errors mentioning the form or munchkin?
Tell me what the console shows and I can pinpoint it from there.



The cause
Your two columns are flex items in .lp-page__inner (display:flex; flex-wrap:wrap):

.lp-hero → flex: 0 1 638px
.lp-form → flex: 0 1 450px
638 + 450 + 64px gap = 1152px, which fits inside your 1200px inner — so they should sit side by side. They do in local preview because there's only an empty <form> there. But once Marketo injects the real form, .lp-form now contains wide form content, and here's the trap:

Flex items default to min-width: auto, which means they refuse to shrink below their content's intrinsic minimum width. Marketo's rendered form carries a wide natural/min width (its configured form width + field widths). So .lp-form can no longer compress to ~450px — it wants to be wider than the space left next to the hero. Total exceeds 1200px → flex-wrap kicks in → the form drops below the hero.

That's exactly why it looks right locally (empty form = no width pressure) but wraps live (real form = width pressure). It's not the async timing or the styling — it's the form's intrinsic width fighting min-width: auto.

The fix
Add min-width: 0 to the flex children so they're allowed to shrink to their flex-basis regardless of content. This is the standard remedy for "flex item won't shrink / overflows because of wide content":


.lp-hero { flex: 0 1 638px; min-width: 0; }
.lp-form { flex: 0 1 450px; min-width: 0; }
min-width: 0 on .lp-form is the one that matters here; adding it to .lp-hero too is cheap insurance against the same thing from the other side.

You already have .mktoForm { width: 100% !important; }, which constrains the form once the column is sized — but it doesn't override the column's min-content calculation. min-width: 0 is what unblocks that.

If it still wraps after that
Then Marketo has a hard wide width on an inner element your overrides don't reach. Quick belt-and-suspenders addition:


.lp-form, .lp-form__card, .mktoForm { max-width: 100% !important; }
.mktoForm { min-width: 0 !important; }



That's Marketo's classic consent-checkbox positioning bug. The opt-in row is a checkbox + a long label, and Marketo writes inline styles onto that row that your current overrides don't fully neutralize — typically either position: absolute with a left offset, a big margin-left (Marketo's left-label alignment), or a fixed wide width. Any of those lets the label escape the card to the right, which is exactly what the screenshot shows. (That stray empty box under the dropdown is the same row's wrapper rendering oddly.)

The fix
Add a defensive override for the checkbox row that forces it back into normal flow and keeps it inside the card. This goes in section 3 (MARKETO FORM OVERRIDES), right after your existing .mktoCheckboxList rules:


/* Consent row: stop Marketo's inline positioning/width from pushing the
   opt-in text outside the card. Forces it back into normal flow. */
.mktoForm .mktoFormRow,
.mktoForm .mktoFieldWrap,
.mktoForm .mktoCheckboxList,
.mktoForm .mktoCheckboxList label {
  position: static !important;
  float: none !important;
  left: auto !important;
  top: auto !important;
  margin-left: 0 !important;
  max-width: 100% !important;
}
.mktoForm .mktoCheckboxList label { width: auto !important; }   /* wrap beside the box, inside the card */