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

  2) EXPORT — produce the Marketo deliverable for ONE chosen
     version: clean, flattened, verbatim. Base styles + the chosen
     theme are merged into a SINGLE head-styles.html (no concat step
     for the developer). NO asset swaps, NO mock form — the real
     mktoForm placeholder and Marketo asset names are preserved.

       node preview/build-preview.js export v2
     → writes dist/<version>/{head-font,head-styles,page-body}.html + HANDOFF.txt

  VERSIONS = themes. A version is just src/themes/<version>.html, a
  RAW-CSS fragment spliced in before the final </style> of the base
  stylesheet (so it wins the cascade). v1's theme is empty = the base
  design. Themes are design-side only; the developer only ever
  receives a flattened export.
  ============================================================
*/

const fs = require('fs');
const path = require('path');

// Resolve paths relative to project root (one level up from /preview)
const ROOT = path.resolve(__dirname, '..');
const SRC = (f) => path.join(ROOT, 'src', f);
const THEME_FILE = (v) => path.join(ROOT, 'src', 'themes', `${v}.html`);

// --- Shared source fragments ---
const FONT_FILE   = SRC('head-font.html');
const STYLES_FILE = SRC('head-styles.html');
const BODY_FILE   = SRC('page-body.html');

// --- Asset URL swaps: Marketo placeholder -> local preview path ---
// PREVIEW ONLY. Export keeps the original Marketo asset names.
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
              <div><label>Will you be sitting before Feb 2027?</label><select><option>Select Text</option></select></div>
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
  </style>`;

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

// Splice a theme's raw CSS in just before the FINAL </style> of the
// base stylesheet, so its rules land last and win the cascade.
function withTheme(stylesHtml, version) {
  const themeFile = THEME_FILE(version);
  if (!fs.existsSync(themeFile)) {
    throw new Error(
      `Unknown version "${version}" — no theme at src/themes/${version}.html.\n` +
      `       Create that file (raw CSS, no <style> wrapper) to add the version.`
    );
  }
  // Strip the HTML-comment header; keep only the CSS rules.
  const themeCss = read(themeFile).replace(/<!--[\s\S]*?-->/g, '').trim();
  if (!themeCss) return stylesHtml; // empty theme (e.g. v1 baseline)

  const marker = '</style>';
  const idx = stylesHtml.lastIndexOf(marker);
  if (idx === -1) throw new Error('No </style> found in head-styles.html');

  const block = `\n/* ════════ THEME OVERRIDES: ${version} (build-injected) ════════ */\n${themeCss}\n`;
  return stylesHtml.slice(0, idx) + block + stylesHtml.slice(idx);
}

function stamp() { return new Date().toLocaleTimeString(); }

// ── PREVIEW mode ─────────────────────────────────────────

function buildPreview(version) {
  const font   = applySwaps(read(FONT_FILE, 'head-font.html'));
  const styles = applySwaps(withTheme(read(STYLES_FILE, 'head-styles.html'), version));
  let   body   = applySwaps(read(BODY_FILE, 'page-body.html'));

  body = body.replace(/<form id="mktoForm_\d+"><\/form>/, MOCK_FORM);

  const html = `<!DOCTYPE html>
<!--
  AUTO-GENERATED by preview/build-preview.js (preview mode, ${version}) — DO NOT EDIT BY HAND.
  Edit src/ fragments + src/themes/${version}.html and re-run.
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

// ── EXPORT mode (Marketo deliverable) ────────────────────

function handoffNote(version) {
  return `CCNA "Stay on Track" — Marketo handoff (${version})
=====================================================
Generated by preview/build-preview.js — these are the files to paste
into Marketo. Plain HTML/CSS, no build step.

  head-font.html    -> LP <head>, FIRST  (Inter web font)
  head-styles.html  -> LP <head>, AFTER head-font  (the design is fully
                       baked in here — base + the ${version} theme are already
                       merged; nothing else to combine)
  page-body.html    -> LP <body>. Replace the empty <form id="mktoForm_XXXX">
                       with the real form embed; build the form fields in the
                       Marketo Form editor (NOT hand-coded).

Assets: upload assets/ to Marketo Design Studio and point the image URLs at
the Design Studio paths. The filenames in this code are placeholders.

This is ONE chosen version. Do not look for other versions — there is only
this deliverable.
`;
}

function buildExport(version) {
  // Fail fast on an unknown version before creating any output dir.
  const styles = withTheme(read(STYLES_FILE, 'head-styles.html'), version);

  const outDir = path.join(ROOT, 'dist', version);
  fs.mkdirSync(outDir, { recursive: true });

  // head-font + page-body: VERBATIM (real mktoForm placeholder, Marketo asset names).
  fs.writeFileSync(path.join(outDir, 'head-font.html'), read(FONT_FILE, 'head-font.html'));
  fs.writeFileSync(path.join(outDir, 'page-body.html'), read(BODY_FILE, 'page-body.html'));
  // head-styles: base + theme flattened into one file.
  fs.writeFileSync(path.join(outDir, 'head-styles.html'), styles);
  // Short paste guide for the developer.
  fs.writeFileSync(path.join(outDir, 'HANDOFF.txt'), handoffNote(version));

  console.log(`  ✓ [${stamp()}] Export (${version}) → ${path.relative(ROOT, outDir)}/`);
  console.log(`     head-font.html · head-styles.html (base+theme merged) · page-body.html · HANDOFF.txt`);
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
      console.log(`  👀 Watching src/ + themes/${version}.html… (Ctrl+C to stop)`);
      [FONT_FILE, STYLES_FILE, BODY_FILE, THEME_FILE(version)].forEach((file) => {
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
