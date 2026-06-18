/*
  ============================================================
  tools/build-tokens-studio.js — TOKENS STUDIO FILE GENERATOR
  Derives docs/tokens.studio.json (Tokens Studio "legacy" format)
  from docs/tokens.json (W3C DTCG format), so the two never drift.

  Edit docs/tokens.json (the DTCG source of truth), then run:
    node tools/build-tokens-studio.js      (or: npm run tokens:studio)

  What it does:
    - maps $value/$type  ->  value/type
    - maps DTCG types    ->  Tokens Studio types
        fontFamily->fontFamilies, fontWeight->fontWeights,
        font.size dimension->fontSizes, font.lineHeight->lineHeights,
        radius->borderRadius, size->spacing, color->color, typography->typography
    - wraps everything in a single "global" token set
    - preserves {alias} references and per-token descriptions
  ============================================================
*/

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'docs', 'tokens.json');
const OUT = path.join(ROOT, 'docs', 'tokens.studio.json');

const d = JSON.parse(fs.readFileSync(SRC, 'utf8'));

const leaf = (value, type, description) =>
  description ? { value, type, description } : { value, type };

// Map a DTCG dimension/color group { "10": {$value}, ... } -> Tokens Studio leaves
const mapGroup = (group, tsType) => {
  const out = {};
  for (const [k, v] of Object.entries(group)) {
    if (k.startsWith('$')) continue;
    out[k] = leaf(v.$value, tsType, v.$description);
  }
  return out;
};

const g = { font: {} };

g.font.family = {
  default: leaf(d.font.family.default.$value.join(', '), 'fontFamilies'),
};
g.font.weight = {};
for (const [k, v] of Object.entries(d.font.weight)) {
  if (k.startsWith('$')) continue;
  g.font.weight[k] = leaf(String(v.$value), 'fontWeights');
}
g.font.size = mapGroup(d.font.size, 'fontSizes');
g.font.lineHeight = mapGroup(d.font.lineHeight, 'lineHeights');
g.radius = mapGroup(d.radius, 'borderRadius');
g.size = mapGroup(d.size, 'spacing');

// color: mode subgroups + the campaign-accent leaf
g.color = {};
for (const [k, v] of Object.entries(d.color)) {
  if (k.startsWith('$')) continue;
  if ('$value' in v) {
    g.color[k] = leaf(v.$value, 'color', v.$description); // campaign-accent
  } else {
    g.color[k] = mapGroup(v, 'color'); // a mode
  }
}

// textStyle -> typography (composite value object kept verbatim, aliases intact)
g.textStyle = {};
for (const [k, v] of Object.entries(d.textStyle)) {
  if (k.startsWith('$')) continue;
  g.textStyle[k] = leaf({ ...v.$value }, 'typography');
}

const out = {
  global: g,
  $themes: [],
  $metadata: { tokenSetOrder: ['global'] },
};

fs.writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n');

const count = (node) => {
  if (node && typeof node === 'object') {
    if ('value' in node && 'type' in node) return 1;
    return Object.entries(node)
      .filter(([k]) => !k.startsWith('$'))
      .reduce((n, [, v]) => n + count(v), 0);
  }
  return 0;
};
console.log(`  ✓ Wrote ${path.relative(ROOT, OUT)} — ${count(out.global)} tokens in "global" set`);
