# Foundry — image assets

Thirteen files. Every one is **AI-generated** and ships with the theme under the
same licence: nothing bought, nothing hotlinked, nothing to attribute. They are
build artifacts and the prompts below are their source. None is a photograph of
a real place, product, studio, team or customer.

| File | Used by | Size | Weight |
|---|---|---|---|
| `laid-paper.jpg` | `page-header` — the opener of `/work`, `/services`, `/team` | 1100×629 | 182 KB |
| `case-halcyon.jpg` | `work-index` 01 · `selected-work` 01 | 1200×800 | 153 KB |
| `case-marlow.jpg` | `work-index` 02 · `selected-work` 02 | 1200×800 | 148 KB |
| `case-verity.jpg` | `work-index` 03 · `selected-work` 03 | 1200×800 | 123 KB |
| `case-northbank.jpg` | `work-index` 04 · `selected-work` 04 | 1200×800 | 193 KB |
| `journal-bindery.jpg` | `journal-entry` — mid-article plate | 1200×800 | 189 KB |
| `studio-arch.jpg` | `team-grid` — full-bleed band | 1600×900 | 314 KB |
| `team-nadia-okonkwo.jpg` | `team-grid` — Nadia portrait | 1200×900 | 105 KB |
| `team-ines-ferreira.jpg` | `team-grid` — Ines portrait | 1200×900 | 99 KB |
| `team-milo-vance.jpg` | `team-grid` — Milo portrait | 1200×900 | 124 KB |
| `team-priya-raman.jpg` | `team-grid` — Priya portrait | 1200×900 | 114 KB |
| `team-callum-reid.jpg` | `team-grid` — Callum portrait | 1200×900 | 130 KB |
| `team-sofia-brandt.jpg` | `team-grid` — Sofia portrait | 1200×900 | 104 KB |

## Two kinds of image, and they must not be confused

**`laid-paper.jpg` is a MASK, not a picture.** It is never painted to the
screen: `page-header.tsx` uses it as a `mask-mode: luminance` mask over a
`bg-foreground/10` layer, so the file supplies shape and `--foreground` supplies
every pixel of colour. Three consequences, and they are the whole reason Foundry
was allowed to ship an image at all before it shipped photography:

- **It rebrands.** No colour is baked into the layer. Change `--foreground` in
  `theme.css` and the sheet follows, so `.claude/skills/rebrand/` stays the
  one-file edit AGENTS.md promises.
- **One asset serves both modes.** Light paints ink down into the paper's tooth;
  dark paints light across the same tooth. Same file, same opacity, no `dark:`
  variant and no second asset.
- **It is grayscale on purpose.** A colour texture would be a second palette.
  Regenerate it grayscale or do not regenerate it.

**The other twelve are PLATES, and they are evidence.** Six arrived in 2.4.0 for
one reason, which is also the rule for adding any plate: *a studio is bought on
the work it can show, and a plate may only appear where the copy has already
made a claim it supports.* `/work` claims a livery system, a packaging range, a
token set and a forty-thousand-piece archive; `/studio` says "twelve people, one
railway arch". Those claims earn a picture. The hero does not, ever — it is the
A6 type-only editorial slab, and an image in it retires the archetype.

Six portraits joined them in 2.6.0 because the team page names six people and
their roles. They show those fictional people doing that work in the same arch,
not posing against a generic headshot wall. All twelve reach the page through
`components/ui/plate.tsx`, and **no type sits over any of them**. That keeps
every contrast pair computed against a token instead of pixels.

## The shoot sheet — regenerate against this, not from scratch

The original six plates read as one commissioned set because a verbatim stem held
constant across every prompt. If you regenerate one, regenerate it with the same
stem or the set stops agreeing.

    Register:     photographic — printed matter and studio material on a surface
    Light:        one soft overcast source high and to the LEFT of frame; every
                  object casts its shadow toward the LOWER RIGHT
    Colour story: ground #f4faff / #e8f0f7 (the steel paper) · objects #e26d5a
                  (rust) and #13181d (graphite) · no green, no gold, no cyan
    Crop:         3:2 plates · 16:9 band
    Treatment:    fine grain, shallow DOF, low contrast

**The stem, verbatim:**

> medium-format photograph, 80mm, shallow depth of field, fine film grain,
> low-contrast muted palette of cool greys in the #e8f0f7 to #f4faff family with
> warm rust terracotta accents around #e26d5a, nothing saturated, no green, no
> gold. THE LIGHT IS CRITICAL: one single soft overcast light source high and to
> the LEFT of the frame, so every object casts its own soft shadow toward the
> LOWER RIGHT of the frame. No light from the right.

Plates additionally prepend *"shot flat overhead on a pale cool-grey studio
surface"*. The band replaces `80mm` with `35mm` and appends *"ABSOLUTELY NO
computers, no monitors, no laptops, no phones, no screens, no electronics of any
kind, no brand marks or logos on any object, no text, no lettering, no numbers
anywhere in frame."*

**That last clause is not boilerplate — it is a fix.** The first arch take came
back with a recognisable computer manufacturer's logo on a monitor, which is a
hard fail (the skill bars real brands outright). Anything with a screen in it
needs the electronics banned by name, not merely the text.

Per-plate subjects:

```
case-halcyon     three painted aluminium livery panels in rust and graphite in a
                 row, a folded technical elevation of a sleeper carriage, an open
                 enamel paint-chip fan
case-marlow      two graphite cloth-bound ledgers stacked slightly offset, a
                 folded rust paper wrap, a bone folder, a spool of linen thread;
                 every cover and label blank
case-verity      a stack of matte grey spec sheets showing only blank ruled grids
                 and empty component frames, a rust index tab, a mechanical
                 pencil laid diagonally; no writing, no numbers, no screens
case-northbank   five loose sepia prints of empty streets fanned in shallow
                 overlap, a grey archival box lid cornering the frame, cotton
                 handling gloves, one rust card slipped between two prints
journal-bindery  a shallow wooden tray of loose metal type slugs seen from
                 directly above so only the abstract metal bodies show and no
                 printing faces are legible, a stack of blank cream signatures
                 with graphite cloth spines, a rust ribbon marker trailing
studio-arch      a converted Victorian railway arch: pale-grey painted brick
                 vault, a long plywood trestle table weighted to the RIGHT third
                 with paper rolls and a pencil pot, two people seen from behind
                 pinning blank rust and grey sheets to the brick, calm empty wall
                 filling the LEFT third; no faces, nobody identifiable
```

### Team portrait shoot

The six 2.6.0 portraits were made with the built-in image generator, then
centre-cropped and encoded to 1200×900 JPEG at quality 82. Each prompt used this
shared direction:

> photorealistic medium-format editorial photography in the same converted
> Victorian railway arch in Bermondsey; pale cool-grey painted brick vault,
> plywood trestles, blank rust terracotta and graphite paper proofs; natural
> skin texture, fine film grain, low contrast, shallow depth of field; landscape
> 4:3, subject off-centre and working rather than posed; one soft overcast light
> high and to camera-left, shadows toward lower-right; cool steel grey,
> graphite, washed black and restrained rust; no readable text, letters,
> numbers, logos, brands, screens, computers, phones or watermark.

Per-person direction:

```text
team-nadia-okonkwo  Black British woman, early forties, reviewing large blank
                    identity proofs at a plywood trestle
team-ines-ferreira  Portuguese woman, late thirties, sorting interview cards
                    and tracing a strategy line across an unprinted sheet
team-milo-vance     white British man, mid thirties, checking abstract type
                    shapes with a loupe and metal ruler
team-priya-raman    British Indian woman, mid thirties, arranging printed
                    component sheets, material chips and blank index cards
team-callum-reid    mixed-race British man, early thirties, handling hand-cut
                    abstract letterform silhouettes and blank storyboard cards
team-sofia-brandt   German woman, early forties, moving a blank card on the
                    production wall while holding unprinted paper
```

## Judging a new take

Open the whole set side by side at 1280 before keeping anything. Three things
fail a take, and all three are things this shoot actually produced:

1. **The shadows disagree.** The first pass came back with five images lit from
   the right and one from the left. A prompt is not evidence; the render is.
2. **A real brand or any legible lettering is in frame.** See the arch note
   above. Generated type is always subtly wrong and it defeats rebranding.
3. **The tone fights the tokens.** These sit on `--background` `#f4faff` and
   inside a `--card` frame; a warm or high-contrast take reads as pasted on no
   matter how good the photograph is.

`laid-paper.jpg` has its own two tests, unchanged: **no straight lines** (a
"chain line every three centimetres" prompt returned three bright rules across
the frame, which invariant 9 bans outright), and **a low mean with a wide
spread** — the keeper measures mean luminance 0.226 across a 64px-patch range of
0.084 → 0.522. A bright flat texture (one take measured mean 0.627, spread
0.058) darkens the band instead of texturing it, and no opacity fixes that.

## Regenerating

```sh
bun run generate-image "Seamless full-frame macro of handmade laid paper, rendered as a pure neutral grayscale surface-relief map with absolutely no colour: near-black where the sheet is flat, brighter only where individual cotton fibres stand proud of the surface. Fine parallel laid lines run vertically roughly two millimetres apart with wider chain lines crossing them, cloudy uneven sheet formation, raking side light picking out the fibre tooth. Flat even exposure edge to edge, no vignette, no sheet edges, no objects, monochrome only." \
  --out themes/foundry/src/assets/laid-paper.jpg --size 1100x629

bun run generate-image "<per-plate subject>. shot flat overhead on a pale cool-grey studio surface, <the stem>" \
  --out themes/foundry/src/assets/case-<name>.jpg --size 1200x800 --variants 2
```

`laid-paper.jpg` generated at `--size 1400x800` and was re-encoded to 1100×629
to sit under the theme's asset budget; the CLI writes JPEG at quality 92, which
lands nearer 300 KB at the same pixel size. The plates were re-encoded at
quality 80 and the band was resized to 1600px wide, for the same reason.
Generation is stochastic — eight takes were made for the mask and one kept; the
plates took two to three takes each.
