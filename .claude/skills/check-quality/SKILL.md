---
name: check-quality
description: Run Foundry's own quality gate locally — typecheck, token-leakage lint, manifest truthfulness, the exact WCAG AA contrast pairs for its coral-on-steel palette, the styleguide component coverage, responsive and accessibility checklists. Use after editing anything under themes/foundry, and before publishing.
---

# Foundry — local quality gate

Run all nine checks. Any failure blocks publishing. Commands assume the repo
root (`tailthemes.com/`).

---

## 1. Typecheck and the repo consistency gate

```bash
bunx tsc --noEmit
bun run check
```

Both must be silent/green. `bun run check` validates the manifest, the
`lib/preview-registry.tsx` entry, the `lib/stats.ts` row, token leakage, and that
`theme.json` `tokens`/`tokensDark` match `src/theme.css` key for key. TypeScript
is strict and `any` is not permitted in Foundry.

It also runs the HTML edition gates: `html/html.json`'s routes must project
`theme.json` `pages` exactly, every route needs a compiled
`html/dist/<path>/index.html` with one `h1`, no unresolved Nunjucks syntax, no
React or Next.js marker and no remote font or CDN asset. Anything touched under
`html/src/` — including a token edit, which its stylesheet imports — needs
`bun run build-html foundry` before the gate runs.

## 2. Token-leakage lint

No colour may exist outside `src/theme.css`. All four of these must return
nothing:

```bash
# hex literals and arbitrary colour values in markup
grep -rnE '#[0-9a-fA-F]{6}([0-9a-fA-F]{2})?\b|\[#|bg-\[|text-\[|border-\[|fill-\[|stroke-\[' \
  themes/foundry/src/components themes/foundry/src/app

# Tailwind palette classes
grep -rnE '\b(bg|text|border|ring|outline|fill|stroke|from|via|to|decoration|shadow)-(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-[0-9]{2,3}\b' \
  themes/foundry/src/components themes/foundry/src/app

# literal black/white
grep -rnE '\b(text|bg|border|fill|stroke)-(white|black)\b' \
  themes/foundry/src/components themes/foundry/src/app

# inline styles — must return exactly ONE file: page-header.tsx
grep -rn 'style={' themes/foundry/src/components themes/foundry/src/app
```

`page-header.tsx` carries the theme's single inline style: the mask geometry for
the laid-paper layer (invariant 9). It is a `url()`, a `linear-gradient` and the
`mask-*` values that composite them — **no colour**, which is the only thing this
lint is about. The gradient's stops are `currentColor`, not black, for exactly
that reason: an alpha mask reads only the alpha channel, so a literal colour
would buy nothing and cost the lint. If a second file appears here, or if that
object grows a colour, the gate is red.

The same layer means one more check has to pass:

```bash
# the SHEET is a mask, never a picture: no CSS background image anywhere, and
# every <img> in the theme belongs to the plate primitive
grep -rn 'background-image\|backgroundImage' themes/foundry/src
grep -rln '<img' themes/foundry/src

# the shipped assets
ls themes/foundry/src/assets
```

The first must return **nothing** — `laid-paper.jpg` reaches the page through
`mask-image`, and a `background-image` anywhere would mean someone painted a
picture where the theme paints a token.

The second must return **exactly one file: `components/ui/plate.tsx`**. Foundry
ships photography as of 2.4.0, but it ships it through one primitive, so the
frame, the loading strategy, the intrinsic dimensions and the rule that no type
crosses a photograph are decided in a single place. A second file with an `<img>`
in it means that rule just became unenforceable.

The third must list `README.md` plus exactly these thirteen assets, and nothing
else. A fourteenth means a plate was added without a section that needed it:

```
laid-paper.jpg      the page-header mask (grayscale by contract)
case-halcyon.jpg    /work + home teaser — case 01 cover
case-marlow.jpg     /work + home teaser — case 02 cover
case-northbank.jpg  /work + home teaser — case 04 cover
case-verity.jpg     /work + home teaser — case 03 cover
journal-bindery.jpg /journal — the bench the article is about
studio-arch.jpg     /studio — the arch, full-bleed band
team-nadia-okonkwo.jpg /studio — Nadia at work
team-ines-ferreira.jpg /studio — Ines at work
team-milo-vance.jpg    /studio — Milo at work
team-priya-raman.jpg   /studio — Priya at work
team-callum-reid.jpg   /studio — Callum at work
team-sofia-brandt.jpg  /studio — Sofia at work
```

**Every photograph is evidence for a claim already in the copy.** That is the
gate on adding one, and it is a design rule with teeth: `/work` may carry a
plate because the entry claims artefacts, `/studio` may carry the arch because
the h1 names it. The hero may not, ever — it is the A6 type-only slab.

**No type sits over any photograph.** Verify it, because it is what keeps every
contrast pair in §4 computed against a token rather than against pixels:

```bash
# a plate is a figure with its caption BELOW it — nothing absolutely positioned
# over an image, no scrim, no gradient overlay on a photograph
grep -rn 'absolute' themes/foundry/src/components/ui/plate.tsx
```

Must return nothing.

Alpha is allowed in exactly **two** places, and both are genuine translucency
rather than a colour state: `bg-background/85` (the sticky header's scrim under
`backdrop-blur`) and `bg-foreground/10` (the page-header texture layer). As of
2.0.0 nothing else may carry an opacity modifier — `hover:bg-primary/90`,
`hover:border-muted-foreground/40` and `shadow-lg shadow-foreground/5` all
shipped until 1.4.0 and are gone:

```bash
# alpha colour STATES and bare shadows — must return exactly the two lines above
grep -rnE '(bg|text|border|ring|shadow|fill|stroke)-[a-z-]+/[0-9]+|\bshadow-(sm|md|lg|xl|2xl)\b' \
  themes/foundry/src/components themes/foundry/src/app
```

Non-colour arbitrary values for grid templates (`lg:grid-cols-[4rem_1fr_20rem]`)
are fine; there is no token for a grid track.

### 2a. Type-scale leakage — the same rule, applied to sizes

Sizes route through tokens exactly like colours (`themes/CONTRACT.md` § Type
scale). **All three must return nothing:**

```bash
# bare Tailwind size steps — banned outright
grep -rnE '\btext-(xs|sm|base|lg|xl|[2-9]xl)\b' \
  themes/foundry/src/components themes/foundry/src/app

# tracking and display leading picked by hand — the step owns both
grep -rnE 'tracking-(tight|tighter|wide|wider|widest|normal)|leading-(none|tight|snug|relaxed|loose)' \
  themes/foundry/src/components themes/foundry/src/app

# display weight picked by hand — font-display carries --display-weight
grep -rn 'font-semibold' themes/foundry/src/components themes/foundry/src/app
```

At 1.4.0 the first of these returned **216 hits across 12 stock steps** and the
second 32 more. Both are zero now, and a single new hit means someone stopped
using the ladder.

Every `--font-*` token's first family must actually load, which `bun run check`
enforces and `bun run screenshots` re-checks in the browser before every shot:

```bash
ls themes/foundry/src/fonts   # 4 woff2 + 3 OFL files, and nothing else
grep -n "foundry" lib/preview-registry.tsx | grep PREVIEW_FONTS -A2
```

## 3. Radius and container discipline

Foundry's radius is `0.25rem` and there is exactly one of it.

```bash
# must return only: rounded-themed, rounded-none, rounded-full
grep -rhoE 'rounded-[a-z-]*' themes/foundry/src | sort -u

# rounded-full is status dots ONLY (Foundry has no pills)
grep -rn 'rounded-full' themes/foundry/src

# bespoke gutters — should be empty; every section uses <Container>
grep -rn 'max-w-.*px-' themes/foundry/src/components/*.tsx
```

## 4. Contrast — the verified pairs

Foundry's shipped palette. Re-run this after **any** token change (the rebrand
skill has the runnable script; the numbers below are what it must reproduce).

### Light — `:root, .tt-foundry`
| Pair | Colours | Ratio | Min |
|---|---|---|---|
| foreground / background | `#13181d` on `#f4faff` | 16.98 | 4.5 |
| foreground / card | `#13181d` on `#ffffff` | 17.86 | 4.5 |
| foreground / muted | `#13181d` on `#e8f0f7` | 15.51 | 4.5 |
| foreground / secondary | `#13181d` on `#e1ecf4` | 14.89 | 4.5 |
| foreground / accent | `#13181d` on `#fbeae4` | 15.30 | 4.5 |
| foreground / surface-tint | `#13181d` on `#eaf3fa` | 15.90 | 4.5 |
| muted-foreground / background | `#4e5a63` on `#f4faff` | 6.73 | 4.5 |
| muted-foreground / card | `#4e5a63` on `#ffffff` | 7.08 | 4.5 |
| muted-foreground / muted | `#4e5a63` on `#e8f0f7` | 6.15 | 4.5 |
| muted-foreground / secondary | `#4e5a63` on `#e1ecf4` | 5.90 | 4.5 |
| muted-foreground / accent | `#4e5a63` on `#fbeae4` | 6.06 | 4.5 |
| muted-foreground / surface-tint | `#4e5a63` on `#eaf3fa` | 6.30 | 4.5 |
| secondary-foreground / background | `#2e3841` on `#f4faff` | 11.36 | 4.5 |
| secondary-foreground / card | `#2e3841` on `#ffffff` | 11.94 | 4.5 |
| secondary-foreground / muted | `#2e3841` on `#e8f0f7` | 10.37 | 4.5 |
| secondary-foreground / secondary | `#2e3841` on `#e1ecf4` | 9.96 | 4.5 |
| secondary-foreground / accent | `#2e3841` on `#fbeae4` | 10.23 | 4.5 |
| secondary-foreground / surface-tint | `#2e3841` on `#eaf3fa` | 10.64 | 4.5 |
| accent-foreground / background | `#a8412c` on `#f4faff` | 5.77 | 4.5 |
| accent-foreground / card | `#a8412c` on `#ffffff` | 6.07 | 4.5 |
| accent-foreground / muted | `#a8412c` on `#e8f0f7` | 5.28 | 4.5 |
| accent-foreground / secondary | `#a8412c` on `#e1ecf4` | 5.06 | 4.5 |
| accent-foreground / accent | `#a8412c` on `#fbeae4` | 5.20 | 4.5 |
| accent-foreground / surface-tint | `#a8412c` on `#eaf3fa` | 5.41 | 4.5 |
| ring / background | `#a8412c` on `#f4faff` | 5.77 | 3.0 |
| ring / card | `#a8412c` on `#ffffff` | 6.07 | 3.0 |
| ring / muted | `#a8412c` on `#e8f0f7` | 5.28 | 3.0 |
| ring / secondary | `#a8412c` on `#e1ecf4` | 5.06 | 3.0 |
| ring / accent | `#a8412c` on `#fbeae4` | 5.20 | 3.0 |
| ring / surface-tint | `#a8412c` on `#eaf3fa` | 5.41 | 3.0 |
| primary / background | `#e26d5a` on `#f4faff` | 3.04 | 3.0 (large only) |
| primary / card | `#e26d5a` on `#ffffff` | 3.20 | 3.0 (large only) |
| primary / muted | `#e26d5a` on `#e8f0f7` | 2.78 | 3.0 (large only) |
| primary / secondary | `#e26d5a` on `#e1ecf4` | 2.67 | 3.0 (large only) |
| primary / accent | `#e26d5a` on `#fbeae4` | 2.74 | 3.0 (large only) |
| primary / surface-tint | `#e26d5a` on `#eaf3fa` | 2.85 | 3.0 (large only) |
| primary-foreground / primary | `#2b120c` on `#e26d5a` | 5.50 | 4.5 |
| primary-foreground / primary-hover | `#2b120c` on `#f7806c` | 6.91 | 4.5 |
| primary-foreground / primary-active | `#2b120c` on `#ff9a88` | 8.56 | 4.5 |
| border / background (hairline) | `#cedce8` on `#f4faff` | 1.33 | decorative |

### Dark — `.dark, .tt-foundry.dark`
| Pair | Colours | Ratio | Min |
|---|---|---|---|
| foreground / background | `#e5eff8` on `#0c1216` | 16.19 | 4.5 |
| foreground / card | `#e5eff8` on `#141a1f` | 15.06 | 4.5 |
| foreground / muted | `#e5eff8` on `#181f24` | 14.31 | 4.5 |
| foreground / secondary | `#e5eff8` on `#19242c` | 13.56 | 4.5 |
| foreground / accent | `#e5eff8` on `#2c1d17` | 13.92 | 4.5 |
| foreground / surface-tint | `#e5eff8` on `#1a2126` | 13.99 | 4.5 |
| muted-foreground / background | `#93a2ae` on `#0c1216` | 7.20 | 4.5 |
| muted-foreground / card | `#93a2ae` on `#141a1f` | 6.70 | 4.5 |
| muted-foreground / muted | `#93a2ae` on `#181f24` | 6.36 | 4.5 |
| muted-foreground / secondary | `#93a2ae` on `#19242c` | 6.03 | 4.5 |
| muted-foreground / accent | `#93a2ae` on `#2c1d17` | 6.19 | 4.5 |
| muted-foreground / surface-tint | `#93a2ae` on `#1a2126` | 6.22 | 4.5 |
| secondary-foreground / background | `#d3e0eb` on `#0c1216` | 14.04 | 4.5 |
| secondary-foreground / card | `#d3e0eb` on `#141a1f` | 13.06 | 4.5 |
| secondary-foreground / muted | `#d3e0eb` on `#181f24` | 12.40 | 4.5 |
| secondary-foreground / secondary | `#d3e0eb` on `#19242c` | 11.75 | 4.5 |
| secondary-foreground / accent | `#d3e0eb` on `#2c1d17` | 12.07 | 4.5 |
| secondary-foreground / surface-tint | `#d3e0eb` on `#1a2126` | 12.12 | 4.5 |
| accent-foreground / background | `#f6a88f` on `#0c1216` | 9.80 | 4.5 |
| accent-foreground / card | `#f6a88f` on `#141a1f` | 9.12 | 4.5 |
| accent-foreground / muted | `#f6a88f` on `#181f24` | 8.66 | 4.5 |
| accent-foreground / secondary | `#f6a88f` on `#19242c` | 8.21 | 4.5 |
| accent-foreground / accent | `#f6a88f` on `#2c1d17` | 8.43 | 4.5 |
| accent-foreground / surface-tint | `#f6a88f` on `#1a2126` | 8.47 | 4.5 |
| ring / background | `#f2917a` on `#0c1216` | 8.18 | 3.0 |
| ring / card | `#f2917a` on `#141a1f` | 7.61 | 3.0 |
| ring / muted | `#f2917a` on `#181f24` | 7.23 | 3.0 |
| ring / secondary | `#f2917a` on `#19242c` | 6.85 | 3.0 |
| ring / accent | `#f2917a` on `#2c1d17` | 7.03 | 3.0 |
| ring / surface-tint | `#f2917a` on `#1a2126` | 7.06 | 3.0 |
| primary / background | `#f2917a` on `#0c1216` | 8.18 | 4.5 |
| primary / card | `#f2917a` on `#141a1f` | 7.61 | 4.5 |
| primary / muted | `#f2917a` on `#181f24` | 7.23 | 4.5 |
| primary / secondary | `#f2917a` on `#19242c` | 6.85 | 4.5 |
| primary / accent | `#f2917a` on `#2c1d17` | 7.03 | 4.5 |
| primary / surface-tint | `#f2917a` on `#1a2126` | 7.06 | 4.5 |
| primary-foreground / primary | `#2b0f07` on `#f2917a` | 7.76 | 4.5 |
| primary-foreground / primary-hover | `#2b0f07` on `#dd7e68` | 6.18 | 4.5 |
| primary-foreground / primary-active | `#2b0f07` on `#c96c56` | 4.91 | 4.5 |
| border / background (hairline) | `#28333c` on `#0c1216` | 1.46 | decorative |

**Known and intentional — the light-mode `--primary` pairs that do NOT pass, and
why that is correct.** This is Foundry's ONE sanctioned deviation (AGENTS.md
§ Signature, deviation, register, motion): coral display type at 3.04:1, kept as
a large-text-only colour and bought with a strict size rule plus a second derived
coral that carries everything else.

| Pair | Ratio | Why it is fine |
|---|---|---|
| `text-primary` on `bg-background` | 3.04 | The deviation itself: display type only, `type-d1` (24px) and above. **This is the ceiling**: 2.3.0's steel canvas leaves 1.3% over the 3.0 floor, so a darker `--background` fails the gate. |
| `text-primary` on `bg-card` | 3.20 | Same, on the styleguide's inserted sheet. |
| `text-primary` on `bg-muted` | 2.78 | Foundry never does this. Coral on a tinted surface is always `text-accent-foreground`. |
| `text-primary` on `bg-secondary` | 2.67 | Same rule. |
| `text-primary` on `bg-accent` | 2.74 | Same rule — including inside the `cta` panel. |
| `text-primary` on `bg-surface-tint` | 2.85 | Same rule. `--surface-tint` is a hover ground, never a text ground. |

**The state ramp.** `--primary-hover` / `--primary-active` move lightness only
(ΔL ±0.06 / ±0.12 at constant chroma and hue), *toward the ground* in each mode.
That direction is not a preference, it is forced: `--primary-foreground` is a
deep brown, so darkening the coral in light mode would take the button label from
5.50 to 4.31 to 3.39 and fail AA at both steps. Lifting takes it to 6.91 and
8.56. In dark the ground is dark, so the same rule darkens, and the label holds
6.18 / 4.91. `--primary-active` in light is chroma-clipped to 0.1247 because
C 0.1498 falls outside sRGB at L 0.79 — a recorded escape-hatch hex.
Note that the *button against the page* drops to 2.42 / 1.95 while pressed; WCAG
1.4.11 governs the resting state, which is 3.04.

`--border` is a decorative hairline (1.33:1 light, 1.46:1 dark — 2.3.0 picked the
steel hairlines to hold those two steps exactly, because the ruled ledger is the
signature) and never carries
information alone: every hairline grid also changes background (`bg-card` tiles
on a `bg-border` gap grid).

**The combination to police in review.** Every `text-primary` hit must be
(a) display-size text — `type-d1` (24px) or larger — on `bg-background`/`bg-card`,
(b) a fill (`bg-primary`), or (c) a decorative `aria-hidden` mark:

```bash
grep -rn 'text-primary' themes/foundry/src/components themes/foundry/src/app \
  | grep -v 'text-primary-foreground'
```

As shipped this returns exactly **four** class hits, all legitimate, plus two
comment lines in `ui/arrow-link.tsx` that exist to warn against the substitution:

| Hit | Why it passes |
|---|---|
| `hero.tsx` — `<span className="text-primary">carry weight.</span>` | Display text at `type-d4` (44→81px) on `bg-background` (3.09:1, large-text AA) |
| `site-header.tsx` — `<FoundryMark className="… text-primary" />` | Decorative `aria-hidden` mark on `bg-background` |
| `app/components.tsx` — the hero row of the type-scale specimen | Same treatment quoted at `type-d4`, on `bg-card` (3.20:1, large-text AA) |
| `app/components.tsx` — `<FoundryMark className="size-6 text-primary" />` in the `ui` frame | Same decorative mark, on `bg-background` inside the frame |

The styleguide's two `bg-primary` status-dot samples are decorative fills whose
meaning is carried by the mono caption beside them, so they are not text hits.

The footer mark sits on `bg-muted`, so it uses `text-accent-foreground` instead —
keep it that way. `bg-primary` status dots (header, footer) are decorative fills
whose meaning is carried by the adjacent text, and are allowed on any surface.

**Icons obey the same rule.** Every lucide icon in Foundry inherits a token
class: `text-foreground` (menu toggle), `text-muted-foreground` (FAQ `+`/`−`),
`text-accent-foreground` (link arrows) or `text-primary-foreground` (arrows
inside a coral button). The header `FoundryMark` is the only coral icon and the
only one measured against the 3:1 non-text-graphic floor rather than 4.5:1.
No icon may be given `text-primary` on a tinted surface.

### The sheet — contrast against the composite, not the token

`page-header` puts a `bg-foreground/10` layer under its type (invariant 9), so
on that one section the ratios above are computed against the wrong colour. The
surface is `--background` modulated by the mask, and it must be checked at the
mask's extremes, not at its mean. **The 2.2.1 bottom ramp does not move these
numbers**: it composites with `intersect`, so it can only reduce the layer's
alpha, and the table below is still the worst case (it now occurs over the band's
upper two thirds rather than over all of it). Shipped numbers for `laid-paper.jpg` at 10%
(mask luminance: darkest 64px patch 0.084, mean 0.226, brightest patch 0.522,
brightest single pixel 0.913):

| Pair on `page-header` | Light: flat → mean → brightest patch → brightest pixel | Dark: flat → mean → brightest patch → brightest pixel |
|---|---|---|
| `text-foreground` h1 | 16.98 → 16.25 → 15.27 → 14.06 | 16.19 → 15.52 → 14.48 → 13.13 |
| `text-muted-foreground` lead | 6.73 → 6.44 → 6.05 → 5.57 | 7.20 → 6.90 → 6.44 → 5.84 |
| `text-accent-foreground` eyebrow | 5.77 → 5.53 → 5.19 → **4.78** | 9.80 → 9.39 → 8.77 → 7.95 |

`text-accent-foreground` over the brightest single pixel is the floor of the
whole section at **4.78:1** (2.3.0's steel canvas moved it from 4.88), and it is
the number to re-run if either the opacity or the asset changes:

```
surface = background·(1 − 0.10·m) + foreground·(0.10·m)
```

**`text-primary` must never appear on this section.** The coral is 3.04:1 flat —
1.3% over the large-text floor — and the same layer takes it to 2.91:1 at the
mask mean and 2.73:1 over the brightest patch. That is why `hero.tsx`, whose
display span *is* `text-primary`, carries no layer. Recomputed at 2.3.0 against
the steel canvas (`#f4faff`): 2.91 at the mask mean, 2.73 over the brightest
patch, 2.52 over the brightest pixel — the arithmetic that killed the idea is
unchanged, and the flat number now sits closer to the floor than it ever has.
If someone adds coral to `page-header`, or the layer to `hero`, this gate is red.

## 5. Responsive

Render `src/app/home.tsx`, `work.tsx`, `services.tsx`, `team.tsx`,
`contact.tsx`, `journal.tsx`, `legal.tsx` and `components.tsx` at
**375 / 768 / 1280 / 1920**, in light *and* dark. Look for:

- **375** — no horizontal page scroll anywhere. The hero h1 clamps to 44px and
  must not clip at `leading-none`; the services ledger rows stack to
  number → name/summary → price row; `selected-work` rows stack with the outcome
  block last; the header shows the `<details>` menu button and it opens over the
  content; `team-grid` portraits are full-width 4:3 sheets followed by
  the full-width studio photograph; each `work-index`
  entry is index-numeral-and-year on one baseline row, then prose blocks and the
  outcome strip single-column; `contact-desk`'s three cells stack and the arch's
  `41` sits on one baseline row with its `The arch` slug. **The mono answer line
  in a desk cell holds ~32 characters before it wraps at this width** —
  `Answered Monday to Thursday, 9 to 6` orphaned its `6`, which is why the
  shipped string is `Answered Mon to Thu, 9 to 6`.
- **768** — `capabilities` and `team-grid` are 2-up, `process` is still stacked,
  the hero facts rail is 2-up, `open-roles` and `contact-desk` are stacked
  (three desk cells in two columns would leave a `bg-border` slab, so the grid
  has no `sm:` step on purpose); `work-index` outcome
  strips are 3-up — the tightest cells in the theme, so check a five-digit
  figure (`40,000`) does not orphan a digit.
- **The header, at every width.** The desktop nav appears at `lg`, not `md`:
  five items plus the toggle and the button measure ~735px against the 704px a
  768 viewport leaves inside the gutter, which is why the breakpoint moved in
  2.2.0. Check the three states — 375/768 show the wordmark, the toggle and the
  `<details>` button (768 adds the availability line and the CTA); 1024 shows
  the nav without the availability line; 1280 shows everything. The toggle is in
  the bar at every width and must never also appear inside the menu panel.
- **The new sections at 375**: the enquiry form's two-up rows stack, every
  control is ≥44px tall, an error note wraps to two lines without pushing its
  field; the drawn map's labels stay clear of each other at ~0.96 scale (the
  viewBox is 300 units wide for exactly this reason); the journal's meta rail
  sits above the prose rather than beside it; the legal grid is one column and
  the company number does not clip at `type-d4`.
- **1280** — the ledger becomes its three-column `[3.5rem_1fr_16rem]` grid with
  prices flush right; `selected-work` becomes `[4rem_1fr_20rem]`; `work-index`
  becomes `[8rem_1fr]` with the index numeral as a stacked rail and the
  `The brief` / `What we made` blocks 2-up; `manifesto` and `faq` headings are
  sticky; `capabilities` and `team-grid` are 3-up before the full-width studio
  photograph; `process` is 4-up; `contact-desk` is
  3-up and its grid runs one container step **wider** (`wide`) than the heading
  above it, with the arch's `41` hanging `-ml-10` into the container gutter.
- **`/components` at every width** — a frame is a fluid block, so nothing may
  push it wider than its `Container`: check the type-scale specimens (the
  `type-d4` row is the tightest), the eight-cell palette grid (2-up at 640,
  4-up at 1024 — never a half-empty row showing `bg-border` as a slab), and the
  primitives frame, whose label column collapses above the content below `lg`.
  Every framed section is the same component proven on its own page, so a
  failure here is the frame, not the section.
- **1920** — content stops at `max-w-6xl` and stays centred; the alternating
  `bg-background` / `bg-muted` bands still read as bands, not stripes; the
  display type does not become the only thing on screen.
- Section padding rhythm intact: no two adjacent sections share a background
  (see the table in `AGENTS.md`).

## 6. Accessibility and interaction

- **One `<h1>` per page, and it belongs to whichever section opens the route**
  (AGENTS.md § Opening devices): `hero` on `/`, `work-index heading="page"` on
  `/work`, `services-ledger heading="page"` on `/services`,
  `team-grid heading="page"` on `/team`, `contact-desk heading="page"` on
  `/contact`, `journal-entry` on `/journal`, and `page-header` on `/legal` — the
  one route that still opens with the masthead. No skipped heading levels.
  Two things exist to keep the count at one, and both are checkable: a component
  in `heading="page"` mode is never preceded by a `page-header`, and
  `legal-notice` takes `showHeading={false}` on `/legal` so the clause grid does
  not add a second display heading under the masthead.
  `/components` also has exactly one `<h1>`: its opening `PageHeader`. The
  nested `hero`, framed `page-header` and `journal-entry` specimens alone pass
  `headingLevel={2}`; the journal specimen shifts its subheads to `h3`. Every
  other specimen renders its default `heading="section"` form. The full verifier
  discovered and retired the former four-`h1` exception, so any count other than
  one is a regression.
- **A `heading="page"` component moves its own outline up one step, and that is
  not optional.** Dropping the section `h2` above a list would otherwise leave
  `h1` → `h3` — a skipped level on four routes at once. Each component keeps a
  tag variable for it, and the *type class never changes*: the step owns the
  size, the tag owns the outline.

  | Component | `"section"` | `"page"` |
  |---|---|---|
  | `work-index` | client `h3`, brief/made `h4` | client `h2`, brief/made `h3` |
  | `services-ledger` | service name `h3` | service name `h2` |
  | `team-grid` | person name `h3` | person name `h2` |
  | `contact-desk` | desk + arch `h3`, sub-heads `h4` | desk + arch `h2`, sub-heads `h3` |
  | `legal-notice` | clause `h3` (`showHeading` true) | clause `h2` (`showHeading` false) |

  `/work` runs the deepest outline in the theme — `h1` → `h2` (client) → `h3`
  (`The brief` / `What we made`) — and nothing anywhere skips a level. Walk
  every route's outline after touching any of the five.
- **Tab through every page.** Order: skip link → header nav → page content →
  footer. Focus rings must be visible on the paper background, on `bg-muted`
  bands, *and* inside the coral `bg-accent` CTA panel (this is why `--ring` is
  the darker coral).
- **`<details>` disclosures** (header menu, FAQ) open with Enter/Space, and the
  glyph swaps shape rather than colour — hamburger → `X`, `+` → `−`.
- **The two islands, driven in a real browser** — static captures cannot show
  either, so this list is run, not read:

  ```bash
  # exactly two, and they are the two in AGENTS.md invariant 7
  grep -rln "use client" themes/foundry/src
  ```

  **Mode toggle** — press it: the `dark` class lands on the nearest
  `.tt-foundry` wrapper (or `<html>` standalone), `aria-pressed` flips, the glyph
  swaps Moon ↔ Sun, `--background` actually changes, and `localStorage`
  `foundry-mode` records it. Then open `?mode=dark` with a stored *light* choice:
  the URL must win, because the marketplace and the screenshot pipeline both
  address modes that way. Foundry has **no `dark:` utilities anywhere** — Tailwind
  v4 compiles that variant to `prefers-color-scheme` unless the app declares
  `@custom-variant dark`, so a `dark:` class would follow the OS while this
  button follows the class. Keep dark values in the token block:

  ```bash
  grep -rn "dark:" themes/foundry/src   # comments only — no utilities
  ```

  **Enquiry form** — submit it empty: four notes appear, `aria-invalid` lands on
  four controls, focus moves to the first bad one and nothing navigates. Type a
  broken address and leave the field: the note appears on blur, not on the first
  keystroke. Fix it: the note clears. Submit a valid form and **watch the
  submitting state**: the `<fieldset>` goes `disabled`, every control takes the
  inactive slate surface rather than raw browser chrome, the button says
  *Sending the enquiry*, carries `aria-busy` and refuses a second press, and Tab
  cannot reach a field whose value is already in flight. Then the success panel
  renders inside the `aria-live="polite"` region and states the POST boundary.
  Press *Send another*: an empty form with no notes. Every error is icon + words
  + a border move, never colour alone.

  **The four field states, checked in both modes** — `/components`'s `Field ·
  states` row shows all of them side by side: rest (with its hint), invalid,
  read-only (legible value, default cursor) and disabled (inactive slate,
  `cursor-not-allowed`). Two regressions to watch for, because both are silent:
  a `<select>` that paints itself read-only (the read-only rules must not reach
  the shared `control` string), and a *disabled* control that paints itself
  read-only instead (a disabled input matches `:read-only`, so the read-only
  rules carry `enabled:`).
- **The drawn map** is `role="img"` with an `aria-label` that describes what it
  shows, and every fact in it also exists in the prose beside it. Its strokes are
  non-text graphics on the figure's `bg-card` ground: the arch marker and the
  walk route are `--accent-foreground` (6.07:1 light, 9.15:1 dark — floor 3:1),
  the named streets and every label are `--muted-foreground` (7.17 / 6.68), the
  viaduct is `--secondary-foreground` (12.01 / 13.08), and only the unnamed side
  street uses the decorative `--border` hairline, which carries nothing.
- **Whole-row links**: each `selected-work` row is a single `<a>` wrapping the
  heading — check the accessible name reads as the client name plus summary, and
  that the focus outline is inset (`focus-visible:-outline-offset-2`) so it is
  not clipped by the row.
- **Monograms are decorative** — `aria-hidden` inside `ui/monogram.tsx`. The
  person's name is always adjacent in real text. Never let a monogram become the
  only carrier of a name.
- **Definition lists** are real `<dl>`/`<dt>`/`<dd>` (hero facts, manifesto
  numbers, CTA details, team since/focus). The `<dt>` is visible wherever the
  label is on screen — never a visible label duplicated by an `sr-only` `<dt>`
  (that announces it twice). Where the figure must sit above its label, the DOM
  keeps `<dt>` first and `flex-col-reverse` does the ordering, as in `manifesto`.
- **Icons** are `lucide-react` named imports carrying `aria-hidden="true"`,
  `strokeWidth={1.5}` and a `size-*` class (never `size`/`width`/`height`
  props) — decorative only, never the sole carrier of meaning. `FoundryMark` in
  `ui/icons.tsx` is the one hand-drawn SVG; `ui/monogram.tsx` is the other
  bespoke identity primitive and is `aria-hidden` too.
- No console errors or warnings in either mode.

## 7. Manifest truthfulness

```bash
# every component file listed in theme.json exists
node --input-type=module -e '
const m = await import("./themes/foundry/theme.json", { with: { type: "json" } });
const fs = await import("node:fs");
let bad = 0;
for (const c of m.default.components) {
  const p = `themes/foundry/${c.file}`;
  if (!fs.existsSync(p)) { console.log("MISSING", p); bad++; }
}
console.log(bad ? "FAIL" : `OK — ${m.default.components.length} components`);
process.exit(bad ? 1 : 0)'
```

Then confirm by eye:

- `tokens` and `tokensDark` match `src/theme.css` **exactly**, key for key
  (`bun run check` enforces the key sets; the *values* are on you).
- `palette` = `{ bg: --background, surface: --card, accent: --primary,
  text: --foreground, line: --border }`.
- Each page's `sections` array matches the order in `src/app/<page>.tsx`,
  including `site-header` and `site-footer`.
- `dependencies` is `["lucide-react"]` — the UI icon set is Foundry's only
  runtime dependency, and any package an import drags in must be declared here.
- `priceCents` is `0` **and** `license` is `"free"` — Foundry is the free
  flagship and `validateManifest` rejects the two disagreeing.
- `version` was bumped if anything a buyer would notice changed.

## 8. Link integrity — routes and anchors

v1.1 shipped five dead destinations, four of them `href` **fields inside a data
array** that a `grep 'href="'` never sees. Match both forms:

```bash
grep -rnE 'href[=:]' themes/foundry/src
```

Every hit must be one of: a manifest route (`/`, `/work`, `/services`, `/team`,
`/contact`, `/components`), a `mailto:`/`tel:`, or an anchor that a rendered
section defines.
`/components` renders every section, so every anchor in the table below also
resolves there — including the three links the styleguide's own primitives frame
uses (`#contact`, `#ledger`, `#cases`).

| Anchor | Defined by | Rendered on |
|---|---|---|
| `#main` | every page shell | all five site pages |
| `#contact` | `cta.tsx` | all five site pages — this is why every page closes with `<Cta />`. Since 2.1.0 the nav points at the `/contact` route instead, so this anchor is the landmark buyers link to and the one the styleguide's primitives frame demonstrates. Keep the id |
| `#work` | `selected-work.tsx` | `/` |
| `#cases` | `work-index.tsx` | `/work` |
| `#halcyon-rail` `#marlow-and-kite` `#verity-health` `#northbank-press` | `work-index.tsx` `<li id>` | `/work` |
| `#ledger` | `services-ledger.tsx` | `/`, `/services` |
| `#roles` | `open-roles.tsx` | `/team` |
| `#desks` | `contact-desk.tsx` | `/contact` |
| `#arch` | `contact-desk.tsx`, on the address entry | `/contact` — the footer's `Arch 41, Bermondsey` lands here, and it must land on the address, not above it |
| `#enquiry` | `enquiry-form.tsx` | `/contact` — a landmark, not a link target |
| `#note` `#notes` | `journal-entry.tsx`, `journal-notes.tsx` | `/journal` — landmarks |
| `#terms` | `legal-notice.tsx` | `/legal` — landmark; the footer's `Legal & privacy` lands on the route |

Then click the four "Read the case" links from `/` and confirm each lands with
the entry's index numeral clear of the sticky header (`scroll-mt-24` against an
`h-16` / `sm:h-20` bar), and click the footer's `Arch 41, Bermondsey` from any
page and confirm `/contact#arch` lands with the `41` clear of the same bar.

**The five nav items are five routes.** `Work` → `/work` · `Services` →
`/services` · `Studio` → `/team` (the manifest titles it "Studio") · `Journal` →
`/journal` · `Contact` → `/contact`. A nav item that resolves to an anchor on a
*different* page is the failure 2.1.0 fixed, and the grep above cannot see it,
because it resolves. `/legal` is reachable from the footer's legal bar only,
which is where a reader looks for it.

## 9. Styleguide coverage — `data-component` against the manifest

`/components` is inventory, and inventory drifts silently. The frames on
`src/app/components.tsx` must cover every component in `theme.json`: one frame
per section, one shared `ui` frame for all ten primitives, nothing extra,
nothing twice (the capture selector is flat, so a nested or repeated frame
shoots the same pixels twice and the screenshots manifest lies).

```bash
node --input-type=module -e '
const manifest = (await import("./themes/foundry/theme.json", { with: { type: "json" } })).default;
const fs = await import("node:fs");
const page = fs.readFileSync("themes/foundry/src/app/components.tsx", "utf8");

// Two shapes carry a frame name: the shell wrappers write the attribute
// literally, the section specimens pass it to <Frame name="…"> (which sets
// data-component={name}, so the label and the attribute cannot disagree).
const frames = [
  ...[...page.matchAll(/data-component="([a-z0-9\/-]+)"/g)].map((m) => m[1]),
  ...[...page.matchAll(/<Frame\b[^>]*?name="([a-z0-9\/-]+)"/g)].map((m) => m[1]),
];
const expected = new Set(
  manifest.components.map((c) => (c.name.startsWith("ui/") ? "ui" : c.name)),
);

const problems = [];
const seen = new Set();
for (const name of frames) {
  if (seen.has(name)) problems.push(`duplicate frame: ${name}`);
  seen.add(name);
  if (!expected.has(name)) problems.push(`frame is not a manifest component: ${name}`);
}
for (const name of expected) if (!seen.has(name)) problems.push(`missing frame: ${name}`);
if (!manifest.pages.some((p) => p.path === "/components"))
  problems.push("manifest pages is missing /components");

for (const p of problems) console.log("FAIL", p);
console.log(
  problems.length
    ? "FAIL"
    : `OK — ${frames.length} frames cover ${manifest.components.length} components`,
);
process.exit(problems.length ? 1 : 0)'
```

As shipped this prints `OK — 22 frames cover 30 components`: nineteen section
specimens, `site-header` and `site-footer` captured in place, and one `ui` frame.

Then confirm by eye:

- Each frame's visible mono label equals its `data-component` value (they come
  from the same string in `Frame`, so a mismatch means someone hand-rolled a
  frame — put it back through `Frame`).
- After `bun run screenshots foundry`, `screenshots/components/` holds
  **2 × the frame count** PNGs (light + dark at 1280) and the screenshots
  manifest lists each with `kind: "component"`. A count that disagrees with the
  script above is the drift the publish gate fails on.
- The tokens panel renders variables, never values: `grep -n '#' src/app/components.tsx`
  returns only anchors. A hex in this file is both a token-lint failure and a
  documentation lie, because a rebrand would not move it.

## 10. The fixture spine — every fact that appears twice

Foundry's fiction is the strongest thing it ships: thirty-one companies, four
cases, six priced services, six named people, and every number agreeing with
every other number. Until 2.0.0 that agreement was **care, not construction**.
2.5.0 makes the work spine construction: `src/fixtures/foundry.ts` owns all six
people and all four projects, and the components project from it.

This is the table. A fact appears here the moment it exists in two places; a
fact with one location stays out of it and is marked single-sourced. After any
copy edit, walk the rows and re-grep.

| # | Fact | Value | Every location |
|---|---|---|---|
| 1 | Companies since 2016 | **31** | `manifesto` numbers · `client-band` label ("Thirty-one companies since 2016") · `work-index` **totals row** · `work-index` footnote ("twenty-seven more" + the 4 cases = 31) · `work-index`'s page h1 ("Thirty-one companies") |
| 2 | Projects at a time | **4** | `hero` facts note · `manifesto` numbers · `manifesto` body ("four projects at a time") · `site-footer` brand blurb · `faq` engagement "How far ahead are you booked?" ("four project slots") |
| 3 | Work from referral | **94%** | `manifesto` numbers · `work-index` **totals row** |
| 4 | Median engagement | **7 wks** | `manifesto` numbers · `work-index` **totals row** |
| 5 | Engagement length | **4–12 weeks** | `hero` facts · `services-ledger` row durations, whose envelope this is (`4–6` … `8–12`) — 2.2.1 deleted the `/services` masthead fact that stated it a third time |
| 6 | Next opening | **November, two slots** | `site-header` status chip · `hero` facts · `site-footer` status line · `cta` details · `faq` engagement "How far ahead are you booked?" (the two page-header facts went with the mastheads in 2.2.1; five locations was already three too many) |
| 7 | Studio size | **12 people, six shown** | `hero` facts · `site-footer` blurb · `manifesto` body · `team-grid`'s page h1 ("Twelve people") and closing note ("the other six") · `faq` engagement "Who actually does the work?" |
| 8 | Service prices | **£8k · £4k · £14k · £18k · £5k · £6k/mo** | `services-ledger` rows · `faq` engagement "What does a brand cost?" (£8k floor, and £8k + £4k + £14k = £26k sits inside the quoted £24k–£60k band) |
| 9 | Marlow & Kite wordmark year | **1984** | canonical case `summary` · case outcome · proof quote (Priya Marlow) in `fixtures/foundry` → `selected-work` + `work-index` · `journal-entry` body |
| 10 | Marlow & Kite online revenue | **61%, up from 12%** | canonical case teaser outcome + outcome strip in `fixtures/foundry` → `selected-work` + `work-index` + `journal-entry` |
| 11 | Discovery fee | **£2,400, credited** | `services-ledger` footnote · `enquiry-form`'s "Then a number" step · `faq` engagement "What does a brand cost?" (paid discovery) |
| 12 | Retainer notice | **one month, either way** | `services-ledger` row 06 summary · `faq` working "What happens after handover?" |
| 13 | Post-handover support | **90 days on call** | `process` phase 04 output · `faq` working "What happens after handover?" |
| 14 | Verity Health design system | **11 teams, 2 releases to parity** | canonical case summary, teaser outcome and outcomes in `fixtures/foundry` → `selected-work` + `work-index` · `services-ledger` featured-row proof (Dan Osei, VP Engineering, Verity Health) |
| 15 | Northbank Press archive | **40,000 pieces** | canonical case summary + outcome in `fixtures/foundry` → `selected-work` + `work-index` |
| 16 | Studio address | **Arch 41, Bermondsey, SE1** | `hero` facts note · `site-footer` contact column · `site-footer` colophon · `open-roles` location · `faq` working "Where do you work?" · `/legal` page-header fact · `legal-notice` registry (with the postcode) · `contact-desk`'s arch entry (the only place the street, `Crimscott Street`, is named) |
| 17 | Typefaces | **Fraunces, Archivo, IBM Plex Mono** | `site-footer` colophon · `src/fonts.ts` · `theme.json` `typefaces` · `src/theme.css` font tokens |
| 18 | New-business address | **hello@foundry.studio** | `cta` primary button · `site-footer` contact column · `contact-desk` desk 01 |
| 19 | Jobs address | **jobs@foundry.studio** | `open-roles` two role links and its closing note · `contact-desk` desk 02 |
| 20 | Studio phone | **+44 20 7946 0912** (`tel:+442079460912`) | `site-footer` contact column · `contact-desk` desk 03 |
| 21 | Reply windows | **new business within one working day · jobs within a week** | `cta` details ("Reply time · Within one working day") · `contact-desk` desks 01 and 02 · `open-roles` lede ("reply within a week") · `enquiry-form`'s "Inside a day" step and its sent panel |
| 22 | Who answers new business | **Nadia, and there is no new business team** | `manifesto` body ("There is no new business team. There is Nadia, and she answers her own email.") · `contact-desk` desk 01 · `enquiry-form`'s "Inside a day" step and its sent panel |
| 23 | Unsolicited applications | **two of the twelve arrived that way** | `open-roles` closing note · `contact-desk` desk 02 · `journal-notes` "Hiring without portfolios" |
| 24 | First call | **30 minutes, no deck** | `cta` details ("First call · 30 minutes, no deck") · `enquiry-form`'s "Then a call" step |
| 25 | Company number | **09942310, registered in England and Wales** | `site-footer` legal bar · `legal-notice` company-number block · `/legal` page-header is deliberately NOT a fourth location (it carries the office, not the number) |
| 26 | Marlow & Kite order value | **2.4× average order value** | `work-index` outcome · `journal-entry` outcome strip |
| 27 | Payment terms | **a third to book, a third at sign-off, a third on handover, thirty days** | `faq` working "How do you invoice?" · `legal-notice` "Invoicing" |
| 28 | Ownership | **yours on final payment, source files included** | `faq` working "Who owns the work?" · `legal-notice` "Ownership" |
| 29 | Speculative work | **we do not pitch for free** | `faq` engagement "Will you pitch for free?" · `open-roles` no-spec-work note · `journal-notes` "We do not pitch for free" · `enquiry-form`'s closing line |
| 30 | Published prices | **the ledger is public, and the numbers are the ones we charge** | `services-ledger` framing · `journal-notes` "Why the prices are on the site" |
| 31 | Project duration | **Halcyon 11 weeks · Marlow 10 · Verity 12 · Northbank 12** | `fixtures/foundry` `durationWeeks` → every `/work` provenance row; Halcyon's 11-week outcome derives from the same constant |
| 32 | Project credits | **three named Foundry people per case** | each case stores only `teamIds`; `/work` resolves names and roles from `TEAM_MEMBERS`, the same objects `team-grid` renders |

Rows 9 and 10 gained a location each in 2.2.0: the Marlow & Kite **1984
wordmark** and the **61%, up from 12%** both now appear in `journal-entry` as
well as `selected-work` and `work-index`, because the article is that case
written long. Priya Marlow is named in the article too — her *quote* stays
where the proof rule put it, inside the case entry on `/work`, and the article
links there rather than repeating it.

**Single-sourced, and deliberately so** (adding a second appearance means adding
a spine row): `/team`'s "Average tenure 4.5 years" (reconcilable across twelve
staff but not derivable from the six shown), the four case years, the six
people's `since` values, each project's governing constraint, the two salary
bands in `open-roles`, and — from
2.1.0 — the arch's street (`Crimscott Street`) and the phone's answering hours
(`Mon to Thu, 9 to 6`), stated once inside `contact-desk`. From 2.2.0: the VAT
number, the postcode `SE1 3JU`, the five-working-day complaints window and the
two-year retention period (all in `legal-notice`), the journal's four note dates
and its byline, and the discovery fee's third appearance is a spine row, not a
new fact (row 11).

**The walk from Bermondsey moved from single-sourced to a pair**: `contact-desk`'s
"Getting here" prose says eight minutes and the drawn map's station label says
the same. They sit in one file and must be edited together — a map is
information, so it can contradict the page the way any other fact can. (London
Bridge's fifteen stayed single-sourced: the map names the station and leaves the
timing to the prose, which is also why the label fits.)

```bash
# The cheap mechanical sweep. Any count that moves is either a spine break or a
# new row this table owes.
grep -rohE '£[0-9,]+k?|[0-9]+%|[0-9]+ (wks|weeks|people|companies)|1984|40,000|31\b' \
  themes/foundry/src | sort | uniq -c | sort -rn
```

Then prove the canonical project joins themselves:

```bash
bun -e '
import { TEAM_MEMBERS, WORK_CASES } from "./themes/foundry/src/fixtures/foundry";
const expected = ["halcyon-rail", "marlow-and-kite", "verity-health", "northbank-press"];
const slugs = WORK_CASES.map((project) => project.slug);
const valid = JSON.stringify(slugs) === JSON.stringify(expected)
  && new Set(slugs).size === 4
  && WORK_CASES.every((project) => project.teamIds.length === 3)
  && WORK_CASES.every((project) => new Set(project.teamIds).size === 3)
  && WORK_CASES.every((project) => project.teamIds.every((id) => TEAM_MEMBERS[id]))
  && WORK_CASES.every((project) => project.durationWeeks > 0)
  && WORK_CASES.every((project) => project.constraint.trim().endsWith("."))
  && new Set(WORK_CASES.map((project) => project.cover.src)).size === 4;
console.log(valid ? "OK — four anchored cases, four plates, twelve valid team credits" : "FAIL");
process.exit(valid ? 0 : 1);'
```

**Proof placement is part of the spine now.** The three client quotes are no
longer pooled: Erin Vasquez sits in `testimonial` on `/` only, Dan Osei sits
inside the `£14k` design-systems ledger row (next to the price his quote
justifies), and Priya Marlow sits inside the Marlow & Kite case entry (next to
the 1984 wordmark her quote is about). Moving one back into a shared block
re-creates the "same three quotes on three pages" failure the 2.0.0 pass fixed.
