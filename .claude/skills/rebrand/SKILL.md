---
name: rebrand
description: Re-colour the Foundry theme to a buyer's brand by editing tokens in themes/foundry/src/theme.css only, keeping both light and dark complete and re-verifying WCAG AA — including the bright-accent contrast trap the palette is built around. Use when asked to change Foundry's colours, apply a brand palette, adjust the radius, or swap fonts.
---

# Rebrand Foundry

Foundry is built so that a rebrand is a **single-file edit**. Every colour, the
radius and the font families live in `themes/foundry/src/theme.css`. Nothing in
`src/components/` or `src/app/` contains a colour, so nothing there should change.

**Never rename a token.** The names are the contract between the CSS, the
components, `theme.json` and these skills.

**Change the two wordmarks separately.** The studio name lives in
`<span data-brand-name>` in `src/components/site-header.tsx` and
`src/components/site-footer.tsx`. That is a copy edit, not a token edit — and it
is the only place the buyer's name is injected. Other mentions of "Foundry" in
the demo copy are ordinary text.

## 1. Collect the brand input

You need, at minimum, the brand's primary colour. Ask for the rest only if the
user has it: a paper/background colour, a text colour, and whether they want a
sharper or softer radius.

## 2. Derive the full set from that input

Foundry's palette is a dozen decisions. Work them out in this order and write
down each hex before touching the file.

| Token | How Foundry derives it |
|---|---|
| `--primary` | The brand colour **at full confidence** — do not pre-darken it. This is display type, fills and marks. Foundry ships `#e26d5a`. |
| `--primary-foreground` | Whatever reaches **4.5:1 on `--primary`**. For a bright brand colour that is a very dark tint of the brand hue (`#2b120c`), *not* white — white on Foundry's coral is only 3.20:1. Check, don't assume. |
| `--accent-foreground` | **The critical one.** The brand hue darkened until it reaches 4.5:1 on `--background`, `--card`, `--muted`, `--secondary` **and** `--accent`. This is every coral link, label, index number and small mark in the theme. Foundry ships `#a8412c` (worst case 5.13:1). |
| `--background` | The paper. Foundry uses a warm off-white (`#f4faff`), never pure white. |
| `--card` | One step lighter than `--background` — pure white in light mode. |
| `--foreground` / `--card-foreground` | Near-black carrying a trace of the brand hue. Same value for both. |
| `--muted` | A slightly deeper tint of `--background`; the alternating section band. |
| `--muted-foreground` | Mid-tone text. Must hit 4.5:1 on `--background`, `--card`, `--muted`, `--secondary` **and** `--accent`. |
| `--secondary` | A warmer/greyer sibling of `--muted` for monogram plates, chips and ledger metadata. |
| `--secondary-foreground` | Darker than `--muted-foreground`; used for client wordmarks and phase outputs. |
| `--accent` | A *tinted surface*, not a colour — roughly 6% of the brand hue over the background. It is the CTA panel and the highlighted ledger row. |
| `--border` | A hairline: 1.25–1.5:1 against `--background`. Foundry rules a lot of lines; they must be structure, not noise. |
| `--ring` | **Same as `--accent-foreground`, not `--primary`.** The focus ring has to clear 3:1 on every surface including `--accent`; a bright `--primary` will not. |
| `--radius` | `0.25rem` by default — near-square, editorial. `0.125rem` is sharper, `0.5rem` softer. Change once; every component follows. Foundry has no pills, so nothing breaks at any value. |

Then do the dark block. **Warm dark, not inverted grey**: keep the hue of the
light palette in the darks, lift `--primary` far enough that it clears 4.5:1 on
every dark surface (Foundry's `#f2917a` reaches 6.89:1 at worst, which is why the
light-mode display-only restriction lifts in dark mode), and make
`--primary-foreground` a very dark tint rather than black.

## 3. Edit `themes/foundry/src/theme.css`

Two blocks, both required:

- `:root, .tt-foundry { … }` — light
- `.dark, .tt-foundry.dark { … }` — dark

**Every token that appears in one must appear in the other** — all 48 of them,
including `--radius`, the four `--font-*` roles, the whole type ladder and the
motion pair. That is not tidiness: the marketplace loads every theme's stylesheet
on one origin, so a sibling theme's bare `.dark { --text-d4: … }` matches
Foundry's wrapper too, and only the two-class `.tt-foundry.dark` selector
outranks it. Leave the comments in place — especially **THE CORAL RULE** and the
**UNDERTONE** block at the top — and update the numbers in them to your values.

**Swapping fonts is not a token edit.** The `--font-*` tokens point at
`var(--font-fraunces)` / `var(--font-archivo)` / `var(--font-plex-mono)`, which
are defined by `src/fonts.ts`. To change a family you replace the woff2 **and**
its `OFL-*.txt` in `src/fonts/`, update `src/fonts.ts`, and keep the
`fontClassName` export name — `bun run check` fails the theme if the token names
a family that does not ship, and `bun run screenshots` fails the capture if the
browser does not actually have it. Licences: OFL or Apache-2.0 only; a commercial
foundry face is an owner escalation, never an agent call.

**Do not touch the class layer below the token blocks** while rebranding. Those
rules read the tokens; the tokens are the thing you are changing. If a rebrand
wants a different ratio, change `--text-d1…d4` (and the matching `--tracking-d*`
per `composition-pass`: ≥40px −0.02/−0.03em, 24–40px −0.01em, body 0) — never the
class bodies, and never a `text-*` utility in a component.

## 4. Verify contrast — compute, do not eyeball

Run this from the repo root with your new values substituted:

```bash
node --input-type=module -e '
const hx=h=>{h=h.replace("#","");return [0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255)};
const ln=c=>c<=0.03928?c/12.92:Math.pow((c+0.055)/1.055,2.4);
const L=h=>{const[r,g,b]=hx(h).map(ln);return 0.2126*r+0.7152*g+0.0722*b};
const R=(a,b)=>{const x=L(a),y=L(b);const[h,l]=x>y?[x,y]:[y,x];return (h+0.05)/(l+0.05)};
// [label, foreground, background, minimum]
const pairs=[
 ["fg / background","#13181d","#f4faff",4.5],
 ["fg / card","#13181d","#ffffff",4.5],
 ["fg / muted","#13181d","#e8f0f7",4.5],
 ["fg / secondary","#13181d","#e1ecf4",4.5],
 ["fg / accent","#13181d","#fbeae4",4.5],
 ["muted-fg / background","#4e5a63","#f4faff",4.5],
 ["muted-fg / card","#4e5a63","#ffffff",4.5],
 ["muted-fg / muted","#4e5a63","#e8f0f7",4.5],
 ["muted-fg / secondary","#4e5a63","#e1ecf4",4.5],
 ["muted-fg / accent","#4e5a63","#fbeae4",4.5],
 ["secondary-fg / secondary","#2e3841","#e1ecf4",4.5],
 ["primary-fg / primary","#2b120c","#e26d5a",4.5],
 ["accent-fg / background","#a8412c","#f4faff",4.5],
 ["accent-fg / card","#a8412c","#ffffff",4.5],
 ["accent-fg / muted","#a8412c","#e8f0f7",4.5],
 ["accent-fg / secondary","#a8412c","#e1ecf4",4.5],
 ["accent-fg / accent","#a8412c","#fbeae4",4.5],
 ["ring / accent (worst focus case)","#a8412c","#fbeae4",3],
 ["primary display / background","#e26d5a","#f4faff",3],
 ["primary display / card","#e26d5a","#ffffff",3],
];
let bad=0;
for(const [l,f,b,min] of pairs){const r=R(f,b);const ok=r>=min;if(!ok)bad++;
console.log(`${ok?"PASS":"FAIL"}  ${l.padEnd(34)} ${r.toFixed(2)}:1 (min ${min})`)}
process.exit(bad?1:0)'
```

Repeat with the dark values, raising the two `primary display` minimums to 4.5
(dark-mode primary is expected to carry text at any size). The complete pass/fail
table Foundry shipped with is in `.claude/skills/check-quality/SKILL.md` — match
or beat it.

**If `accent-fg` lands below 4.5:1 anywhere, darken it further — do not lower the
bar and do not start using `--primary` for small text.** That substitution is the
single most likely way to break this theme, because it will look fine to the eye
and fail every audit. If the brand refuses to darken (a yellow, a lime), keep the
bright value in `--primary` for display and fills, and derive `--accent-foreground`
from a deeper neighbouring hue — a brand's *text* colour is allowed to be a
darker relative of its *brand* colour. That is exactly what Foundry does.

## 5. Mirror the values into `theme.json`

Three places, all of which must match `theme.css` exactly:

- `tokens` — the light block
- `tokensDark` — the dark block
- `palette` — `{ bg: --background, surface: --card, accent: --primary,
  text: --foreground, line: --border }`

Bump `version` (patch is fine for a recolour). **Do not touch `priceCents` or
`license`** — Foundry is the free flagship; changing its price is a product
decision, not part of a rebrand.

## 6. Rebuild the HTML edition

`html/src/css/theme.css` imports `../../../src/theme.css`, so the token edit is
the whole colour change for both editions — but `html/dist/` ships **compiled**
CSS, so the rebrand does not reach the static pages until you rebuild:

```bash
bun run build-html foundry
```

In a downloaded theme that command is `bun run build:html`.

A name change is a second edit there: the HTML wordmarks read `site.name` from
`html/src/data/site.json` (through `data-brand-name` in
`html/src/components/header.html` and `footer.html`), not from the two React
files. Change it, then rebuild.

## 7. Confirm nothing else changed

```bash
git -C . diff --stat -- themes/foundry
```

Only `src/theme.css`, `theme.json` and the rebuilt `html/dist/` should appear
(plus the two wordmark files and `html/src/data/site.json` if the name changed
too). If a component changed, a raw colour was introduced — revert it and add a
token instead.

Finish with the token-leakage lint, `bunx tsc --noEmit` and `bun run check` from
`.claude/skills/check-quality/SKILL.md`.
