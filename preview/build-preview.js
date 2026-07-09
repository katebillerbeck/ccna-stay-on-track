/*
  ============================================================
  preview/build-preview.js — LOCAL PREVIEW + MARKETO EXPORT
  ============================================================

  Two modes, one script:

  1) PREVIEW (default) — assemble src/ fragments into a browser-
     viewable page for design work. Applies LOCAL-ONLY transforms
     (asset-URL swaps + mock form). NEVER hand this output off.

       node preview/build-preview.js            (preview v1)
       node preview/build-preview.js v2          (preview v2)
       node preview/build-preview.js v2 --watch  (rebuild on save)
     → writes preview/<version>.html

  2) EXPORT — produce the Marketo deliverable for ONE chosen version
     as an .rtf (same format as the docs handed back and forth, e.g.
     "ccna page v6"): the FULL assembled Marketo page — template shell
     + font + styles(+theme) + body — with real Design Studio asset
     URLs and the real form embed. NO preview swaps, NO mock form.

       node preview/build-preview.js export v2
     → writes dist/<version>/ccna-page-<version>.rtf  (+ .html + HANDOFF.txt)

  VERSIONS = a theme (+ optional body):
    • src/themes/<version>.html  — RAW CSS spliced before the final
      </style> of the base stylesheet (so it wins the cascade).
    • src/bodies/<version>.html  — OPTIONAL version-specific body. If
      absent, the shared src/page-body.html is used.
    v1's theme is empty and it has no body override = the base design.
  ============================================================
*/

const fs = require('fs');
const path = require('path');

// Resolve paths relative to project root (one level up from /preview)
const ROOT = path.resolve(__dirname, '..');
const SRC = (f) => path.join(ROOT, 'src', f);
const THEME_FILE = (v) => path.join(ROOT, 'src', 'themes', `${v}.html`);
const BODY_OVERRIDE = (v) => path.join(ROOT, 'src', 'bodies', `${v}.html`);
// Thank-you pages live in their own area (src/thank-you/), sharing one theme.
const THANKYOU_BODY  = (v) => path.join(ROOT, 'src', 'thank-you', `${v}.html`);
const THANKYOU_THEME = path.join(ROOT, 'src', 'thank-you', 'theme.html');

// Overlay themes (src/themes/_<name>.html) layer on top of a base version via the
// naming "<base>-<overlay>", e.g. "v2-bed". The variant reuses the base's body +
// meta and just splices the overlay CSS after the base theme. The leading
// underscore marks the file as a partial, not a standalone version.
const OVERLAY_THEME = (name) => path.join(ROOT, 'src', 'themes', `_${name}.html`);
function splitVariant(version) {
  const m = version.match(/^(.+)-([a-z0-9]+)$/);
  if (m && fs.existsSync(OVERLAY_THEME(m[2]))) return { base: m[1], overlay: m[2] };
  return { base: version, overlay: null };
}

// --- Shared source fragments ---
const FONT_FILE   = SRC('head-font.html');
const STYLES_FILE = SRC('head-styles.html');
const BODY_FILE   = SRC('page-body.html');   // default body (Version A)

// Marketo Design Studio image host (from the approved embed + prior RTF handoffs).
const MKTO_IMG_BASE = 'https://learnwith.cisco.com/rs/564-WHV-323/images/';

// --- Asset URL swaps: Marketo placeholder -> local preview path ---
// PREVIEW ONLY. Export rewrites to real Design Studio URLs instead (see applyMarketoAssets).
const ASSET_SWAPS = [
  [/url\(['"]?Dark Gradient 1\.png['"]?\)/g, "url('../assets/dark-gradient.png')"],
  [/url\(['"]?check\.png['"]?\)/g,           "url('../assets/check.png')"],
  [/url\(['"]?finish-strong\.png['"]?\)/g,   "url('../assets/finish-strong.png')"],
  [/src=['"]learn-with-cisco-logo\.png['"]/g, "src='../assets/learn-with-cisco-logo.png'"],

  // timeline stage icons (80px bright PNGs, circle baked in)
  [/src=['"]timeline-study\.png['"]/g,    "src='../assets/icons/timeline/bright/timeline-study.png'"],
  [/src=['"]timeline-practice\.png['"]/g, "src='../assets/icons/timeline/bright/timeline-practice.png'"],
  [/src=['"]timeline-schedule\.png['"]/g, "src='../assets/icons/timeline/bright/timeline-schedule.png'"],
  [/src=['"]timeline-pass\.png['"]/g,     "src='../assets/icons/timeline/bright/timeline-pass.png'"],

  // v0.8 — resource-card / section icons (any icon_*.png in assets/)
  [/src=['"](icon_[a-z0-9_]+\.png)['"]/g, "src='../assets/$1'"],

  // free-resources gradient icons (SVG, 48x48, in assets/icons/resources/gradient/)
  [/src=['"](gradient-[A-Za-z0-9-]+\.svg)['"]/g, "src='../assets/icons/resources/gradient/$1'"],

  // v2 — small hero gradient + hero/card images. Specific rules above run first;
  // this generic rule then catches any remaining BARE image filename (no slashes).
  [/url\(['"]?dark-gradient-small\.png['"]?\)/g, "url('../assets/dark-gradient-small.png')"],
  [/src=['"]([\w-]+\.(?:jpe?g|png))['"]/g,       "src='../assets/$1'"],
];

// --- Mock form markup (PREVIEW ONLY; replaces the empty Marketo <form>) ---
// Uses .mock-* classes (NOT .mktoForm) so real overrides don't apply.
const MOCK_FORM = `
            <div class="mock-form">
              <div><label>First Name</label><input type="text" placeholder="Input text" /></div>
              <div><label>Last Name</label><input type="text" placeholder="Input text" /></div>
              <div><label>Email</label><input type="email" placeholder="Input text" /></div>
              <div><label>Country</label><select><option>Select Text</option></select></div>
              <div><label>Company</label><input type="text" placeholder="Input text" /></div>
              <div><label>Job Role</label><select><option>Select Text</option></select></div>
              <div><label>Will you be testing before February 2027?</label><select><option>Select Text</option></select></div>
              <div class="mock-consent">
                <input type="checkbox" />
                <span>I would like to receive related communications about Cisco
                training and certifications. I understand that I can unsubscribe at any time.</span>
              </div>
              <button class="mock-submit" type="button">Enter to win</button>
            </div>`;

// --- Mock-form CSS (PREVIEW ONLY; appended after src styles) ---
const MOCK_FORM_CSS = `
  <style>
    /* MOCK FORM (preview only) — mirrors the real .mktoForm overrides so the
       preview reflects production. Uses full --muse-color-* tokens (the form
       card is .muse-light, so they resolve). Not part of src/. */
    .mock-form { display: grid; gap: 8px; }
    .mock-form label { display:block; font-family: var(--muse-font-family-default); font-weight:400; font-size:12px; line-height:16px; color: var(--muse-color-text-subtle); margin-bottom:6px; }
    .mock-form input, .mock-form select {
      width:100%; box-sizing:border-box; padding:6px 12px;
      font-family: var(--muse-font-family-default); font-size:12px; line-height:16px; color: var(--muse-color-text);
      background: var(--muse-color-surface); border:1px solid var(--muse-color-border-interactive); border-radius:8px; outline:none;
      transition: border-color .15s ease, box-shadow .15s ease;
    }
    .mock-form input::placeholder { color: var(--muse-color-text-subtle); }
    .mock-form input:hover, .mock-form select:hover { border-color: var(--muse-color-border-interactive); }
    .mock-form input:focus, .mock-form select:focus { border-color: var(--muse-color-accent); box-shadow: 0 0 0 3px var(--muse-color-glow); }
    .mock-form select {
      appearance:none; -webkit-appearance:none; padding-right:44px; cursor:pointer; color: var(--muse-color-text-subtle);
      background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%2307182D' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'/></svg>");
      background-repeat:no-repeat; background-position:right 16px center; background-size:20px 20px;
    }
    .mock-consent { display:flex; gap:12px; align-items:flex-start; margin-top:16px;
      font-family: var(--muse-font-family-default); font-size:16px; color: var(--muse-color-text); line-height:24px; }
    .mock-consent input { flex:0 0 auto; width:20px; height:20px; margin-top:2px; }
    .mock-submit { margin-top:24px; width:100%; padding:10px 20px; font-family: var(--muse-font-family-default);
      font-weight:600; font-size:16px; color: var(--muse-color-text-on-accent); background: var(--muse-color-surface-card-royal); border:none; border-radius:100px; cursor:pointer; }
    .mock-submit:hover { background: var(--muse-color-accent); }
    /* v2 (Version B) taller form — mirror the real .cards-b .mktoForm overrides (preview only). */
    .cards-b .mock-form { gap: 16px; }
    .cards-b .mock-form input, .cards-b .mock-form select { padding: 10px 12px; }
    .cards-b .mock-consent { margin-top: 24px; }
  </style>`;

// --- Marketo template shell (full-page wrapper, captured from prior RTF handoffs) ---
// Split so per-page SEO meta (src/meta/<version>.html) can be injected between the
// document head open and the Marketo platform includes.
const MKTO_HEAD_TOP = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">`;
const MKTO_HEAD_PLATFORM = `    <link rel="stylesheet" type="text/css" media="all" href="/css/mktLPSupportCompat.css">
    <script type="text/javascript" src="//www.cisco.com/c/dam/cdc/t/ctm-core.js"></script>`;
const MKTO_BODY_CLOSE = `    <div class="mktoContent" style="font-family: helvetica,arial,sans-serif; font-size: 14px;"></div>
    <script type="text/javascript" src="//www.cisco.com/c/dam/cdc/t/ctm.js"></script>
  </body>
</html>`;

// ── helpers ──────────────────────────────────────────────

function read(file, label) {
  if (!fs.existsSync(file)) {
    throw new Error(`Missing ${label || 'file'}: ${path.relative(ROOT, file)}`);
  }
  return fs.readFileSync(file, 'utf8');
}

function applySwaps(str) {
  return ASSET_SWAPS.reduce((acc, [re, rep]) => acc.replace(re, rep), str);
}

function stripLeadingComment(s) {
  return s.replace(/^\s*<!--[\s\S]*?-->\s*/, '');
}

// Version-specific body if present, else the shared default body (Version A).
// Order: thank-you page → LP body override → default page-body.
function bodyFileFor(version) {
  const { base } = splitVariant(version);
  if (fs.existsSync(THANKYOU_BODY(base))) return THANKYOU_BODY(base);
  if (fs.existsSync(BODY_OVERRIDE(base))) return BODY_OVERRIDE(base);
  return BODY_FILE;
}

// Resolve a version's theme: exact src/themes/<v>.html, else the shared
// thank-you theme for ty* targets, else null (no theme overrides).
function themeFileFor(version) {
  if (fs.existsSync(THEME_FILE(version))) return THEME_FILE(version);
  if (/^ty\d+$/.test(version) && fs.existsSync(THANKYOU_THEME)) return THANKYOU_THEME;
  return null;
}

// A target is "known" only if it has its OWN body or an EXACT theme. The shared
// thank-you theme must NOT validate a target on its own — otherwise a typo like
// "ty9" would silently build with the default body. (guards typos)
function isKnownVersion(version) {
  const { base, overlay } = splitVariant(version);
  const baseKnown = fs.existsSync(THEME_FILE(base))
      || fs.existsSync(THANKYOU_BODY(base))
      || fs.existsSync(BODY_OVERRIDE(base));
  return baseKnown && (!overlay || fs.existsSync(OVERLAY_THEME(overlay)));
}

// Splice a theme's raw CSS in just before the FINAL </style> of the
// base stylesheet, so its rules land last and win the cascade.
function withTheme(stylesHtml, version) {
  if (!isKnownVersion(version)) {
    throw new Error(
      `Unknown version "${version}" — no theme (src/themes/${version}.html), ` +
      `body override (src/bodies/${version}.html), or thank-you page (src/thank-you/${version}.html).`
    );
  }
  const { base, overlay } = splitVariant(version);

  // Base theme first, then the overlay (if any) so the overlay wins the cascade.
  const parts = [];
  const baseTheme = themeFileFor(base);
  if (baseTheme) parts.push(read(baseTheme).replace(/<!--[\s\S]*?-->/g, '').trim());
  if (overlay)   parts.push(read(OVERLAY_THEME(overlay)).replace(/<!--[\s\S]*?-->/g, '').trim());
  const themeCss = parts.filter(Boolean).join('\n\n');
  if (!themeCss) return stylesHtml; // no overrides (e.g. v1 baseline)

  const marker = '</style>';
  const idx = stylesHtml.lastIndexOf(marker);
  if (idx === -1) throw new Error('No </style> found in head-styles.html');

  const block = `\n/* ════════ THEME OVERRIDES: ${version} (build-injected) ════════ */\n${themeCss}\n`;
  return stylesHtml.slice(0, idx) + block + stylesHtml.slice(idx);
}

// EXPORT: rewrite bare asset filenames -> real Marketo Design Studio URLs.
// Leaves absolute (http/https), protocol-relative (//) and data: refs untouched.
function applyMarketoAssets(str) {
  return str
    // honor the one rename the prior handoffs used (spaced placeholder -> real file)
    .replace(/Dark Gradient 1\.png/g, 'dark-gradient.png')
    .replace(/(src=)(['"])(?!https?:|\/\/|data:)([^'"]+\.(?:png|jpe?g|svg))\2/g,
             (_m, pre, q, file) => `${pre}${q}${MKTO_IMG_BASE}${file}${q}`)
    .replace(/url\((['"]?)(?!https?:|\/\/|data:)([^'")]+\.(?:png|jpe?g|svg))\1\)/g,
             (_m, q, file) => `url(${q}${MKTO_IMG_BASE}${file}${q})`);
}

function stamp() { return new Date().toLocaleTimeString(); }

// ── RTF wrapping (matches the TextEdit/cocoa RTF the team hands off) ──

const RTF_HEADER =
`{\\rtf1\\ansi\\ansicpg1252\\cocoartf2870
\\cocoatextscaling0\\cocoaplatform0{\\fonttbl\\f0\\fswiss\\fcharset0 Helvetica;}
{\\colortbl;\\red255\\green255\\blue255;}
{\\*\\expandedcolortbl;;}
\\margl1440\\margr1440\\vieww11520\\viewh8400\\viewkind0
\\pard\\tx720\\tx1440\\tx2160\\tx2880\\tx3600\\tx4320\\tx5040\\tx5760\\tx6480\\tx7200\\tx7920\\tx8640\\pardirnatural\\partightenfactor0
\\f0\\fs24 \\cf0\\uc0 `;

function escapeRtfText(s) {
  let out = '';
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    const code = s.charCodeAt(i);
    if (ch === '\\') out += '\\\\';
    else if (ch === '{') out += '\\{';
    else if (ch === '}') out += '\\}';
    else if (code > 127) { out += `\\u${code > 32767 ? code - 65536 : code} `; }
    else out += ch;
  }
  return out;
}

function htmlToRtf(html) {
  const lines = html.replace(/\t/g, '    ').split(/\r?\n/);
  const body = lines.map((l) => escapeRtfText(l) + '\\').join('\n');
  return RTF_HEADER + body + '\n}';
}

// Per-page SEO/social meta (src/meta/<version>.html), injected into <head> on export.
// Falls back to an empty <title> (matching the old shell) when a page has no meta file.
function metaFor(version) {
  const { base } = splitVariant(version);
  const f = path.join(ROOT, 'src', 'meta', `${base}.html`);
  return fs.existsSync(f) ? read(f).replace(/\s+$/, '') : '    <title></title>';
}

// Assemble the FULL Marketo page (real asset URLs, real form). throws on bad version.
function assembleMarketoPage(version) {
  const font   = stripLeadingComment(read(FONT_FILE, 'head-font.html')).trim();
  const styles = withTheme(read(STYLES_FILE, 'head-styles.html'), version);
  const body   = read(bodyFileFor(version), 'page-body');
  const meta   = metaFor(version);

  const page = `${MKTO_HEAD_TOP}
${meta}
${MKTO_HEAD_PLATFORM}
${font}
   ${styles}
  </head>
  <body>
${body}
${MKTO_BODY_CLOSE}`;

  return applyMarketoAssets(page);
}

// ── PREVIEW mode ─────────────────────────────────────────

function buildPreview(version) {
  const font   = applySwaps(read(FONT_FILE, 'head-font.html'));
  const styles = applySwaps(withTheme(read(STYLES_FILE, 'head-styles.html'), version));
  let   body   = applySwaps(read(bodyFileFor(version), 'page-body'));

  body = body.replace(/<form id="mktoForm_\d+"><\/form>/, MOCK_FORM);

  const html = `<!DOCTYPE html>
<!--
  AUTO-GENERATED by preview/build-preview.js (preview mode, ${version}) — DO NOT EDIT BY HAND.
  Edit src/ fragments + src/themes/${version}.html (+ src/bodies/${version}.html) and re-run.
  LOCAL PREVIEW ONLY — asset URLs are swapped to ../assets/ and the form is a
  mock. NEVER hand this off to Marketo. Use \`export\` for the deliverable.
-->
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>CCNA LP — Local Preview ${version} (auto-built)</title>
${font}
${styles}
${MOCK_FORM_CSS}
</head>
<body>
${body}
</body>
</html>`;

  const out = path.join(__dirname, `${version}.html`);
  fs.writeFileSync(out, html);
  console.log(`  ✓ [${stamp()}] Preview (${version}) → ${path.relative(ROOT, out)}`);
}

// ── EXPORT mode (Marketo deliverable, .rtf) ──────────────

function handoffNote(version, rtfName) {
  const { base, overlay } = splitVariant(version);
  const bedded = overlay === 'bed';
  if (/^ty\d+$/.test(base)) {
    return `CCNA "Stay on Track" — Marketo handoff (thank-you ${version})
=====================================================
${rtfName} is the deliverable: the FULL Marketo thank-you page (template
shell + <head> + <body>), same .rtf format as the landing pages.
A companion .html with identical contents is included for quick QA.
${bedded ? `
LAYOUT: CONTENT-BED variant — capped at 1440px with side rails + drop shadow, to
match the landing page (and cisco.com). The plain "${base}" export is full-bleed.
` : ``}
PASTE MAP (Marketo LP template):
  • Everything in <head> (font links + the <style> block) -> template head.
  • Everything in <body> -> LP body.
  • This page has NO form (it is a post-submission page).

ROUTING: this is one of TWO thank-you variations (ty1 / ty2). Marketo decides
which URL a visitor lands on based on a FORM-FIELD value on the landing page.
Wire that rule on the Marketo side; there is no routing logic in this page.

ASSETS — upload to Design Studio (same /rs/564-WHV-323/images/ path the URLs
already point at):
  • dark-gradient-small.png                      (hero background; shared with LP Version B)
  • learn-with-cisco-logo.png
  • the gradient card icons referenced in <body> (gradient-*.svg)

NOTE: the hero body copy is still placeholder (flagged // COPY TODO in the body),
and the "Start CCNA Prep now" button href is a // TODO.
`;
  }
  return `CCNA "Stay on Track" — Marketo handoff (${version})
=====================================================
${rtfName} is the deliverable: the FULL Marketo landing page (template
shell + <head> + <body>), same .rtf format as the prior "ccna page" docs.
A companion .html with identical contents is included for quick QA.
${bedded ? `
LAYOUT: CONTENT-BED variant of Version B — the page is capped at 1440px with side
rails + a drop shadow (approximating cisco.com / learningnetwork.cisco.com). The
plain "v2" export is the full-bleed alternative; same page, layout only. Ship
whichever the team picks.
` : ``}
PASTE MAP (Marketo LP template):
  • Everything in <head> (font links + the <style> block) -> LP template head.
  • Everything in <body> -> LP body.
  • The form renders from <form id="mktoForm_6409"> via MktoForms2.loadForm();
    build the fields in the Marketo Form editor (NOT hand-coded).

PRE-FLIGHT CHECKLIST — the .rtf is ready to PASTE, but complete these before it
renders correctly live. These are Marketo-side setup, not fixes to the file:

  1. UPLOAD ASSETS to Design Studio (the URLs already point at
     /rs/564-WHV-323/images/). This page uses:
        • learn-with-cisco-logo.png                    (nav)
        • dark-gradient-small.png                      (hero background)
        • video-placeholder.png                        (hero — TEMPORARY, see #2)
        • hank-and-patrick-cc.jpg                      (card 1)
        • GettyImages-1198419911_RP.jpg                (card 2)
        • timeline-study.png / -practice / -schedule / -pass.png   (timeline icons)
     (dark-gradient.png and finish-strong.png appear only in leftover shared CSS
      this page does NOT use — safe to ignore, do not need uploading.)

  2. VIDEO — the hero currently shows video-placeholder.png. Replace it with the
     real embedded video per docs/video-swap.md (video handled separately), or
     ship the placeholder for now.

  3. FORM — the page hosts <form id="mktoForm_6409"> via MktoForms2.loadForm().
     The FIELDS are built in the Marketo Form editor (NOT in this HTML). Confirm
     the field set is finalized, and whether Version B keeps form 6409 or gets
     its own.

  4. TERMS & CONDITIONS — confirm the linked PDF exists at
     /rs/564-WHV-323/images/CCNA-Learning-Path Giveaway-Terms-and-Conditions.pdf

NOTES: this is Version B (content-bed layout) for the A/B test with Version A.
Copy is finalized (docs/v2-copy-updates.md). Remaining // TODO markers in source
are just asset URLs to point at Design Studio.
`;
}

function buildExport(version) {
  const page = assembleMarketoPage(version);   // throws on unknown version before writing

  const outDir = path.join(ROOT, 'dist', version);
  fs.mkdirSync(outDir, { recursive: true });

  const rtfName  = `ccna-page-${version}.rtf`;
  const htmlName = `ccna-page-${version}.html`;
  fs.writeFileSync(path.join(outDir, rtfName), htmlToRtf(page));
  fs.writeFileSync(path.join(outDir, htmlName), page);
  fs.writeFileSync(path.join(outDir, 'HANDOFF.txt'), handoffNote(version, rtfName));

  console.log(`  ✓ [${stamp()}] Export (${version}) → ${path.relative(ROOT, outDir)}/`);
  console.log(`     ${rtfName} (deliverable) · ${htmlName} (QA) · HANDOFF.txt`);
}

// ── CLI ──────────────────────────────────────────────────

const argv = process.argv.slice(2);
const watch = argv.includes('--watch');
const positional = argv.filter((a) => !a.startsWith('--'));

try {
  if (positional[0] === 'export') {
    const version = positional[1];
    if (!version) {
      console.error('  ✗ Usage: node preview/build-preview.js export <version>   (e.g. export v2)');
      process.exit(1);
    }
    buildExport(version);
  } else {
    const version = positional[0] || 'v1';
    buildPreview(version);

    if (watch) {
      console.log(`  👀 Watching src/ + themes/${version}.html + bodies/${version}.html… (Ctrl+C to stop)`);
      const parsed = splitVariant(version);
      [FONT_FILE, STYLES_FILE, BODY_FILE, THEME_FILE(parsed.base), BODY_OVERRIDE(parsed.base),
       THANKYOU_BODY(parsed.base), THANKYOU_THEME, parsed.overlay ? OVERLAY_THEME(parsed.overlay) : null]
        .filter(Boolean).forEach((file) => {
        if (fs.existsSync(file)) {
          fs.watch(file, { persistent: true }, () => {
            try { buildPreview(version); } catch (e) { console.error('  ✗ Build error:', e.message); }
          });
        }
      });
    }
  }
} catch (e) {
  console.error('  ✗', e.message);
  process.exit(1);
}
