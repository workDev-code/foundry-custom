---
name: add-section
description: Add a new self-contained section component to the Foundry theme following its existing file, token and rhythm patterns, then wire it into a page and the manifest. Use when asked to add a block to a Foundry page — an awards list, a stats band, a client roster, a journal teaser, an office section, and so on.
---

# Add a section to Foundry

A section in Foundry is **one file in `themes/foundry/src/components/`**,
importing shared presentation from `./ui/*` and repeated studio facts from
`../fixtures/foundry`, then exporting one named component in PascalCase. A
section never imports another section.

## 1. Pick the pattern it should follow

Foundry has five section shapes. Copy the closest one rather than inventing a
sixth — the theme's coherence is almost entirely in these five.

| You need | Copy | What it gives you |
|---|---|---|
| An ordered list that reads like a contents page | `services-ledger.tsx` | Ruled `<ol>`: `border-t border-border` on the list, `border-b border-border` per item, a mono index, a display-size name, metadata flush right at `lg:` |
| Editorial rows that link somewhere | `selected-work.tsx` | The same ruled `<ol>`, but each row is one `<a>` with `focus-visible:-outline-offset-2` and a `group` hover |
| A set of equal things | `capabilities.tsx` | Hairline grid: `grid gap-px border border-border bg-border` with `bg-card` children |
| A numbered process | `process.tsx` | Hairline grid whose cards carry a mono index, a week window and a bottom-ruled output line |
| Copy beside a sticky heading | `manifesto.tsx` / `faq.tsx` | `lg:grid-cols-[1fr_1.1fr]` with `lg:sticky lg:top-28` on the heading column |
| A disclosure list | `faq.tsx` | Native `<details>` with a `group-open` `Plus`/`Minus` swap and `[&::-webkit-details-marker]:hidden` |
| People or attributed quotes | `team-grid.tsx` / `testimonial.tsx` | `ui/plate.tsx` portraits for the team; `ui/monogram.tsx` for compact attributions |

## 2. Write the file

```tsx
// themes/foundry/src/components/<kebab-name>.tsx
import { Container } from "./ui/container";
import { SectionHeading } from "./ui/section-heading";

export function YourSection() {
  return (
    <section id="your-anchor" className="border-b border-border bg-background">
      <Container className="py-20 sm:py-28 lg:py-32">
        <SectionHeading
          eyebrow="Section slug"
          title="A sentence, not a noun phrase."
          lead="One paragraph of real copy about the real studio."
          className="mb-14"
        />

        {/* content */}
      </Container>
    </section>
  );
}
```

Hard rules while writing it (full list in `AGENTS.md`):

- **Only semantic utilities.** `bg-background` `bg-card` `bg-muted`
  `bg-secondary` `bg-accent` `bg-primary` `text-foreground`
  `text-muted-foreground` `text-secondary-foreground` `text-accent-foreground`
  `text-primary-foreground` `border-border` `outline-ring` `rounded-themed`
  `font-mono`. No hex, no `bg-[…]`, no `text-white`, no `bg-orange-*`.
- **THE CORAL RULE.** `text-primary` is for **display-size text (`type-d1`+, ≥24px) on
  `bg-background`/`bg-card` only**, plus fills and decorative marks. Coral text
  at label or body size — and *any* coral text on `bg-muted`, `bg-secondary` or
  `bg-accent` — is `text-accent-foreground`. Mono indices (`01`, `02`) are
  `text-accent-foreground`. This is the one rule reviewers will check first.
- **Use the type ladder, and never a bare `text-*` utility.** Sizes route
  through the classes `theme.css` ships, exactly like colours route through
  tokens: `font-display type-d1…d4` for display type, `type-lead/body/small/
  caption` for copy, `font-mono type-label` for every tracked uppercase slug.
  Each step owns its own leading and tracking — **never set `letter-spacing`,
  `font-size` or a display `font-weight` in a component.** `<SectionHeading>`
  already carries `font-display type-d3`; prefer it to a hand-rolled `<h2>`
  unless the section needs a sticky heading column.
- **Always use `<Container>`.** Never a bespoke `max-w-* px-*` pair. A section
  that wants to break the container puts the `<Container>` *inside* the element
  that bleeds (see `services-ledger`, where each `<li>` is full-width and its
  `<Container>` holds the rules on the type area) — never a negative viewport
  margin.
- **Hover and press states come from `ramp-primary` / `ramp-quiet`.** No
  `hover:bg-*/90`, no `hover:border-*/40`, no bare `shadow-*` — the one shadow
  in the theme is `shadow-sheet`.
- **Padding** is `py-20 sm:py-28 lg:py-32` for a major section,
  `py-16 sm:py-20 lg:py-24` for a standard one, `py-12 sm:py-14 lg:py-16` for a
  quiet one, `py-14 sm:py-16` for a band. Check the page you are inserting into
  still holds ≥2 registers at ≥1.75:1 — the gate is measured, not assumed.
- **Radius**: `rounded-themed`. `rounded-none` only on full-bleed portrait
  plates; `rounded-full` only on status dots. **No pills** — chips are
  `<Badge>`, which is square-cornered.
- **Photography is evidence, never decoration.** Reuse a project plate through
  `<Plate>` only when the copy makes the claim it proves. Team portraits use
  `<PortraitPlate>` and the canonical `TEAM_MEMBERS` fixture; compact quote
  attributions use `<Monogram name="…" />`. A new photograph requires the
  shoot-sheet and plate rules in `AGENTS.md` invariant 9b.
- **Icons come from `lucide-react`**, imported by name in the section file:
  `<ArrowRight className="size-4" strokeWidth={1.5} aria-hidden="true" />`.
  Always `strokeWidth={1.5}`, always a `size-*` class (`size-4` inline, `size-5`
  for controls), never a `size`/`width`/`height` prop, never a `stroke`/`fill`
  attribute. Coral icons follow THE CORAL RULE: `text-primary` only for the
  display-size mark on `bg-background`, `text-accent-foreground` everywhere
  else. `FoundryMark` is the one hand-drawn SVG — do not add others to
  `ui/icons.tsx`. **And prefer no icon**: Foundry's whole set is arrows, a
  disclosure toggle and a menu toggle. Lists are set as type, not ticked.
- **Semantic HTML**: `<ol>` for anything numbered, `<ul>` for sets, `<dl>` for
  label/value pairs (wrap each pair in a `<div>` so the content model stays
  valid), `<figure>`/`<figcaption>` for quotes, one `<h2>` per section and `<h3>`
  inside rows or cards.
- **Focus**: every link and button carries
  `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`;
  full-row links use `focus-visible:-outline-offset-2` so the ring is not
  clipped, and inline text links in prose use `focus-visible:outline-offset-4`
  so the ring clears the glyphs. Those three offsets are the whole system
  (AGENTS.md §10) — do not invent a fourth.
- **No `'use client'`** unless the section genuinely cannot work without state.
  Reach for `<details>` first — the header menu and the FAQ both do. Foundry has
  exactly two islands, both named in AGENTS.md invariant 7 (`ui/mode-toggle` and
  `enquiry-form`); a third joins that table with its reason or it does not ship.
  Forms are not automatically islands: `ui/field.tsx` is plain markup, so a
  server-rendered form is available whenever validation state is not the point.
- **Real copy** about the studio (or whatever brand the theme has been rebranded
  to). Prices, weeks, headcounts and outcomes should be specific and plausible.
  Foundry's whole pitch is that it publishes real numbers.

Local data (rows, roles, quotes) goes in a `const` array at the top of the file
with an inline type, as `services-ledger.tsx` holds `services`. A fact that
already appears in `src/fixtures/foundry.ts`, or will render in two sections,
comes from that fixture instead. Never copy a project name, plate, duration,
team credit, role, constraint or outcome into a second component.

## 3. Wire it into a page

Open the page in `themes/foundry/src/app/` and insert the import + the element.
Then check the background rhythm: sections alternate `bg-background` → `bg-muted`
→ `bg-background`. The current assignment is in `AGENTS.md`; read the neighbours
in the page file and flip your section's background if two of the same colour
would end up adjacent.

```tsx
import { YourSection } from "../components/your-section";
…
<SelectedWork />
<YourSection />
<ServicesLedger />
```

**The HTML edition does not mirror sections, so a new section owes it nothing.**
`html/src/` is an independently authored scaffold: each of its eight page
templates carries its own markup, alongside a header, footer, icon set and five
block includes in `html/src/components/`. Add an include there only when you
also want the block on an HTML route — then rebuild with
`bun run build-html foundry` (`bun run build:html` in a downloaded theme).

If the section should be reachable from the nav, add it to the `nav` array in
`src/components/site-header.tsx` or a `columns` entry in
`src/components/site-footer.tsx` — both are plain `{ label, href }` arrays, and
your section already has an `id`.

## 4. Update `themes/foundry/theme.json`

Both arrays, in the same change:

```jsonc
"pages": [ { "path": "/", "sections": [ …, "your-section", … ] } ],
"components": [
  { "name": "your-section",
    "file": "src/components/your-section.tsx",
    "renders": "One line: what it actually renders" }
]
```

Bump `version` (minor for a new section).

## 5. Verify

```bash
bunx tsc --noEmit
bun run check
```

Then run `.claude/skills/check-quality/SKILL.md` — at minimum the token-leakage
lint, the `text-primary` audit, and the 375 / 768 / 1280 / 1920 pass in both
light and dark.
