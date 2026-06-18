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

## Campaign Accent (off-palette, approved)

| Token | Value | Usage | Notes |
|-------|-------|-------|-------|
| `--muse-campaign-accent` | `#02C8FF` | CCNA timeline circles + connector line | **Off-palette.** Approved for the CCNA "closer than you think" campaign only. NOT a core MUSE semantic token. Page-wide scope. Distinct from `--accent` (`#0A60FF` Cisco Blue). |

## Machine-readable companion
`docs/tokens.json` — same tokens in **W3C DTCG format** (`$type`/`$value`,
`{alias}` refs). Imports into Tokens Studio (Figma) + Style Dictionary. This
`.md` stays the prose source of truth; keep the two in sync when values change.

## Usage rule
Components reference only `var(--muse-color-*)` semantic tokens — never raw hex.
Theme any section by setting `.muse-{mode}` on its wrapper.

## Changelog
- 2026-06-17 — Initial reference.

