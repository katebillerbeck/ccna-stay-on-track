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