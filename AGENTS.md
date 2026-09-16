# Foundry — rules for agents

Foundry is a **free**, fully open agency theme (Tailwind v4 / Next.js 15 /
React 19). The demo content belongs to a fictional studio that shares the theme's
name — **Foundry**, a twelve-person brand and digital studio in a railway arch in
Bermondsey, London.

Read this before changing anything. The four workflows in `.claude/skills/`
(`rebrand`, `add-section`, `add-page`, `check-quality`) are the sanctioned way to
extend Foundry; they are written against the real file names and token names
below.

---

**Typefaces**: Fraunces, Archivo and IBM Plex Mono ship under the SIL Open Font License 1.1; the license files in `src/fonts/` travel with every redistribution.

## File map

```
themes/foundry/
  theme.json                     manifest — must stay truthful (see "Manifest" below)
  README.md                      human quick start
  AGENTS.md                      this file
  .claude/skills/                rebrand · add-section · add-page · check-quality
  html/                          independent framework-free edition
    html.json                    route, data, and asset build declaration
    src/layouts/                 Nunjucks layouts written as .html
    src/pages/                   eight independently authored page templates
    src/components/              reusable HTML includes
    src/data/site.json           HTML edition's canonical display facts
    src/css/theme.css            Tailwind entry; imports the shared token table
    src/js/main.js               vanilla mode and enquiry enhancement — the
                                 edition's only JS idiom, plain DOM, no build
    dist/                        BUILD OUTPUT — static HTML, CSS, JS, fonts and
                                 imagery; regenerate it, never hand-edit it
  src/
    theme.css                    EVERY design decision — tokens, light + dark,
                                 plus the class layer (font-display, type-*,
                                 ramp-*, shadow-sheet) that carries the scale
    fonts.ts                     next/font/local → the three CSS font variables
    fonts/                       the shipped faces + their verbatim OFL licences
      Fraunces-Variable.woff2      display · wght 100–900, opsz 9–144, SOFT, WONK
      Archivo-Variable.woff2       text · wght 100–900, wdth 62–125
      IBMPlexMono-Regular.woff2    mono 400
      IBMPlexMono-Medium.woff2     mono 500
    assets/
      laid-paper.jpg             a MASK, never painted — grayscale luminance over a token layer (invariant 9)
      case-*.jpg  (4)            case-study cover plates — /work entries + home teasers (invariant 9b)
      journal-bindery.jpg        the mid-article plate on /journal
      studio-arch.jpg            the arch, full-bleed band on /studio
      README.md                  every prompt, the shoot sheet, budgets, how to judge a replacement
    fixtures/
      foundry.ts                THE WORK SPINE — six people, four projects, plates,
                                 durations, team credits, constraints and outcomes
    app/                         EVERY page opens with a DIFFERENT section — see
                                 "Opening devices" below; it is a rule, not an accident
      home.tsx                   / — hero → clients → work → ledger → manifesto → quotes → cta
      work.tsx                   /work — case ledger (carries the h1) → clients → cta
      services.tsx               /services — services ledger (carries the h1) → capabilities → process → faq → cta
      team.tsx                   /team — plate grid (carries the h1) → manifesto → open roles → cta
      contact.tsx                /contact — desks + the arch (carries the h1) → working FAQ → form → cta
      journal.tsx                /journal — the article (carries the h1) → shorter notes → cta
      legal.tsx                  /legal — page header → the imprint → cta (the ONE page-header route)
      components.tsx             /components — the living styleguide (invariant 15)
    components/                  ONE FILE PER SECTION, no cross-section imports
      site-header.tsx            sticky nav; mobile menu is a <details> disclosure
      hero.tsx                   display headline + four-cell facts rail (prop: headingLevel 1 | 2)
      client-band.tsx            client wordmark band
      selected-work.tsx          #work — four case-study teaser rows, each linking to /work#<slug>
      work-index.tsx             #cases — the same four cases in full, one anchored ledger entry each:
                                 one plate, provenance, The brief, What we made and outcomes,
                                 closed by the totals row (prop: heading)
      services-ledger.tsx        #ledger — THE signature section (prop: heading)
      manifesto.tsx              #studio — sticky display heading + numbers strip
      testimonial.tsx            one lead quote; two other proofs sit beside their claims
      capabilities.tsx           #capabilities — six capability cards
      process.tsx                #process — four numbered engagement phases
      faq.tsx                    #faq — <details> list (prop: variant "engagement" | "working")
      team-grid.tsx              #people — six 4:3 portraits, then the studio photograph (prop: heading)
      open-roles.tsx             #roles — two open roles
      contact-desk.tsx           #desks — three enquiry desks; #arch is the address entry and the drawn
                                 map (prop: heading)
      enquiry-form.tsx           #enquiry — CLIENT ISLAND: the validated project enquiry form
      journal-entry.tsx          #note — the article layout; carries the h1 on /journal
                                 (prop: headingLevel 1 | 2; subheads follow)
      journal-notes.tsx          #notes — four shorter notes, finished in place
      legal-notice.tsx           #terms — the imprint: six clauses + the company number
                                 (prop: showHeading)
      page-header.tsx            the /legal masthead, and the sheet's one shipping surface
                                 (props: facts, headingLevel 1 | 2) — see "Opening devices"
      cta.tsx                    #contact — closing accent panel
      site-footer.tsx            brand block + footer nav + legal bar
      ui/                        shared primitives — the ONLY cross-section imports
        button.tsx               Button, ButtonLink, buttonClasses
        arrow-link.tsx           ArrowLink — the standing text link
        badge.tsx                Badge, Eyebrow
        container.tsx            Container (prose | default | wide)
        field.tsx                Field, Input, Textarea, Select — the form family
        icons.tsx                FoundryMark — the one hand-drawn SVG (UI icons come from lucide-react)
        mode-toggle.tsx          ModeToggle — CLIENT ISLAND: the navbar light/dark control
        monogram.tsx             Monogram (sm | md | block), initialsOf
        section-heading.tsx      SectionHeading (eyebrow + display h2 + lead + action)
```

## HTML edition boundary

The HTML edition is first-class source, not a React export. Never import React,
Next.js, JSX, or compiled React markup into `html/`. Nunjucks processes the
`.html` files at build time and leaves no runtime behind.

The two editions share token values, fonts, generated imagery, and stable
project facts. They do not share markup or interaction code. When a shared fact
changes, update both fixture projections and run `bun run build-html foundry`.
The generated pages must retain one h1, valid local links, visible focus, both
modes, and readable content without JavaScript.

Routes are declared in `html/html.json`, whose `routes` list must project
`theme.json`'s `pages` exactly. `bun run check` fails the theme when a manifest
route has no compiled `html/dist/<path>/index.html`, when a page carries other
than one `h1`, when unresolved `{{ … }}` or `{% … %}` survives in the output, or
when a React or Next.js marker appears. That parity gate is why an html/ change
is never optional: adding a route to `theme.json` without its template and
rebuild breaks the gate for everyone.

HTML UI icons are inline paths from the declared `lucide-react` set. Keep them
in `html/src/components/icons.html`, at `stroke-width="1.5"` and
`stroke="currentColor"`. Do not add an icon CDN, runtime, font, or external SVG
sprite. Preview through `bun run preview-html foundry`; `file://` is not a font
or storage verification path.

### The ports ledger

What the HTML edition carries of the marketing floor and of the overlay
behaviour contract (`themes/CONTRACT.md § Required HTML edition`,
`ops/design/component-programme-2026-08-21.md` §3–4). Three columns, one row per
floor component and per behaviour. A **dropped** row is a declared reduction of
the buyer's product and owes its reason in the row. Written by hand; the fourth
column of `## Component library` says which vendored module satisfies a row.

| Row | Preserved | Deliberately changed | Dropped |
|---|---|---|---|
| button, all states | the three variants, all three heights, hover and press on the shared ramps | composed as class strings on `<button>`, because this edition has no component layer | pending — the desk's one submit is native and the round trip is the browser's |
| form field + validation + error | `required`, `type="email"`, `minlength`, and the browser's own message on submit | the message is `reportValidity()`'s bubble rather than the React edition's drawn line | the drawn error line, the success ground and the invalid border |
| form success | the receipt panel, revealed and focused | it is a `hidden` sibling rather than a state swap | — |
| discard, and when it is drawn | the rest/filled rule: no control until a field is non-empty, and it goes again after the plate empties the desk | the served markup carries `hidden` and `main.js` reveals it on `input`, where the React edition never renders the node — so with the script off the trigger is absent rather than dead. It is also why `gate:ui-contract` reports *no trigger to drive* on `/contact/`: the route's only overlay control is not in the document at load, and the same plate, the same macro and the same mount are driven on `/components/` | — |
| form submitting | — | — | **dropped.** The demo stops before the POST, so there is no round trip to be in the middle of; a fake one would be a state the buyer has to delete |
| nav + mobile nav | five links, the availability line, the CTA | the menu is `ui/accordion-disclosure` over `<details>` (2.10.0) rather than a bare element | — |
| accordion | the ruled `<details>` list, open with no script | it is `ui/accordion-disclosure` over the same element (2.10.0) | — |
| testimonial | the quote and its attribution | set inside the services ledger rather than as its own band | — |
| newsletter / contact | the enquiry desk and the three desks | three fields rather than five | the newsletter half, which this theme has in neither edition |
| pricing toggle | — | — | **dropped, in both editions.** An agency has no billing period; the ledger prints one from-price per service. Declared here rather than left absent |
| Enter/Space opens | native, both parts: a `<summary>` and a real `<button>` trigger | — | — |
| Escape closes | `_tt/dialog.js` on the plate, `_tt/accordion-disclosure.js` on both disclosures (2.10.0) | — | — |
| focus trapped and returned | `_tt/layer.js` under the plate: trapped while open, returned to the trigger on close and guarded on `isConnected` | the disclosures return focus but trap nothing, which is right for a non-modal panel | — |
| scroll lock under a modal only | `_tt/layer.js`, counted, with the scrollbar gutter added back | — | — |
| `aria-expanded` on a non-native trigger | `_tt/layer.js` writes it on every control whose `aria-controls` names the surface | the disclosures use `<summary>`, whose expanded state is implicit and needs no attribute | — |
| reduced-motion variant | the shared ramps zero themselves in `src/theme.css`, which this edition imports | — | nothing else to remove: the edition has no entrance, no exit and no keyframe |
| outside-press dismissal | the plate's scrim press, which is the scrim's own click | — | **dropped on the menu.** `ui/accordion-disclosure` holds no layer, and giving a marketing header one is a decision this theme has not made. Escape and the control itself are the two ways out |


---

## Opening devices — one per page, and no two the same

Until 2.2.1 five of the seven routes opened with the same block: `page-header`'s
eyebrow, display h1, lede and three-cell facts strip, ~520px of it, so a buyer
flipping work → services → team → contact → legal saw one screen five times and
`services-ledger` — the theme's *declared signature* — opened nothing, including
the page named after it. The survey that found it is
`ops/design/page-variety-2026-08-13.md`; the fix is
`ops/design/foundry-page-variety-2026-08-13.md`.

**The rule now:** a route opens with the strongest instrument it owns, and that
instrument carries the route's `<h1>`. A masthead is the right opener only for a
page that has no better device.

| Route | Opens with | The h1 lives in |
|---|---|---|
| `/` | `hero` — d4 headline, coral half-line, colophon strip | `hero` |
| `/work` | `work-index` — entry 01's oversized coral numeral | `work-index heading="page"` |
| `/services` | `services-ledger` — rule 01, `from £8k`, `4–6 weeks` | `services-ledger heading="page"` |
| `/team` | `team-grid` — six 4:3 portraits followed by the studio photograph, masthead as the sheet's first cell | `team-grid heading="page"` |
| `/contact` | `contact-desk` — three addressed desks, then the arch and the map | `contact-desk heading="page"` |
| `/journal` | `journal-entry` — the article masthead | `journal-entry` |
| `/legal` | `page-header` — an imprint has no better device | `page-header` |

Consequences that are load-bearing, not incidental:

- **The `heading` prop is the mechanism, and it is a content selector, not a
  style switch.** `"section"` renders the shared `SectionHeading` (h2);
  `"page"` renders eyebrow + h1 + lede at the quiet padding step. Never two h1s
  on a route, and never a `page-header` above a component in `"page"` mode.
- **No page carries two display headings in its first screen.** That was the
  other half of the same defect — `page-header`'s h1 followed 80px later by a
  section h2 saying something similar. `legal-notice` takes `showHeading={false}`
  on `/legal` for exactly this reason, and `enquiry-form`'s head is a d1 legend
  inside the form's own column rather than a d3 masthead.
- **A stat rail that the next section restates is filler, and it is deleted, not
  moved** — with one exception, which is the shape the exception has to take:
  `/work`'s `31 / 7 wks / 94%` became `work-index`'s **totals row**, at the foot
  of the ledger it summarises. A figure earns a place by being a conclusion, not
  a preview.
- **`/contact`'s order is forced by the background alternation, not chosen.**
  `contact-desk` (muted), `faq` (background) and `enquiry-form` (muted) before
  `cta` admit exactly one sequence, and it is desks → objections → form. Do not
  "fix" it by putting the form second; that is two `bg-muted` bands running
  together for 2,800px, which is the rule the alternation table exists to stop.

---

## Invariants

**1. All design lives in `src/theme.css`.**
No other file may introduce a colour, a radius, a font family, a type size or a
tracking value. If a change needs a new visual value, it becomes a token in
`theme.css` first — in **both** the light block (`:root, .tt-foundry`) and the
dark block (`.dark, .tt-foundry.dark`) — and the matching entry is added to
`tokens` and `tokensDark` in `theme.json`.

*Both blocks, even for values that do not change between modes.* The marketplace
loads every theme's stylesheet on one origin, and a sibling theme's bare
`.dark { --text-d4: … }` block matches Foundry's wrapper too. Only the
two-class `.tt-foundry.dark` selector outranks it. This is measured, not
theoretical: during the 2.0.0 pass Foundry's H1 briefly rendered at another
theme's step because the scale tokens were declared in the light block only.

**1a. `theme.css` also carries a small CLASS LAYER, and that is deliberate.**
`font-display` · `type-d1…d4` · `type-lead/body/small/caption/label` ·
`type-slug` · `hang-quote` · `ramp-primary` · `ramp-quiet` · `ramp-card` ·
`shadow-sheet`. The layer lives in `@layer components`, so a Tailwind utility
on the same element always wins — put resting values in the class and states in
the utility, never the reverse (`ramp-card` is why: `bg-card ramp-quiet` had it
backwards and the hover tint never painted).

The marketplace's `@theme inline` bridge belongs to the marketplace and maps
colour, radius and two font families — nothing else. A theme therefore has no
way to emit `text-d4` or `hover:bg-primary-hover` as Tailwind utilities, and the
alternatives (`text-5xl`, `hover:bg-primary/90`) are the two things
`themes/CONTRACT.md` bans outright. So the scale and the state ramp ship as
classes in the same file as the tokens they read.

Rules for that layer, all load-bearing:

- Every rule is emitted twice — bare, and again under `.tt-foundry` — because
  other themes define the same class names on the same origin. The scoped copy
  (0,2,0) wins in the preview; the bare copy is what a standalone buyer gets.
- The classes set **scale, tracking, weight or a state colour, and nothing
  else**. The moment one grows a margin or a border it has become component
  styling and belongs in a component.
- No component sets `font-size`, `letter-spacing` or a display `font-weight`.
  Those are properties of the *step*, and the step owns them.

**2. Semantic utilities only. Zero raw colour.**
Allowed: `bg-background` `text-foreground` `bg-card` `text-card-foreground`
`bg-primary` `text-primary-foreground` `bg-secondary` `text-secondary-foreground`
`bg-muted` `text-muted-foreground` `bg-accent` `text-accent-foreground`
`border-border` `border-(--field-border)` `outline-ring` `rounded-themed`
`font-sans` `font-mono`, plus
the class layer from invariant 1a (`font-display`, `type-*`, `ramp-*`,
`shadow-sheet`) and the one class in the motion fence at the foot of
`theme.css` (`foundry-ink` — the enumerated colour ramp for text links, which
exists because Tailwind's `transition-colors` also transitions `outline-color`
and so faded the focus ring).
One token appears in a second property, and it is deliberate:
**`border-accent-foreground`** is the invalid field's edge in `ui/field.tsx` —
the darker coral, 6.07:1 on `bg-card`, well past the 3:1 a meaningful non-text
graphic needs, and never the only signal (an icon and a sentence carry the
error). `text-border` and the other stroke uses in the map are the same idea:
the token doing its own job in `stroke`/`fill` rather than a new value.
**Alpha-modified colour states are banned** — `hover:bg-primary/90` and
`hover:border-muted-foreground/40` shipped until 1.4.0 and are gone: alpha moves
L, C and H at once, and on Foundry's coral it also moved the deep-brown button
label's contrast. Colour states come from `--primary-hover` / `--primary-active`
/ `--surface-tint` through `ramp-primary` and `ramp-quiet`.
Alpha survives in exactly two places, both genuine translucency rather than a
colour state: the header's `bg-background/85` scrim under `backdrop-blur`, and
`page-header`'s `bg-foreground/10` texture layer (invariant 9).
**Bare `shadow-*` is banned** — the one shadow in the theme is `shadow-sheet`,
which carries `--shadow-color` (the ink's hue, never neutral black).
Forbidden anywhere in `src/components` and `src/app`: hex values, `bg-[…]`,
`text-white`, `text-black`, and every palette class (`bg-orange-500`,
`text-stone-400`, …). The publish gate lints for this.

**3. THE CORAL RULE — the contrast rule that comes out of Foundry's palette.**
Foundry's coral is bright on purpose, and bright coral on a near-white ground is
a contrast trap. 2.3.0 cooled that ground from cream to steel, which cost the
deviation 0.05 of its headroom and makes the rule below tighter, not looser.
The measured numbers:

- `text-primary` (`#e26d5a`) is **3.04:1** on `bg-background` and **3.20:1** on
  `bg-card`. That clears WCAG AA for **large text only** (≥24px, or ≥18.66px
  bold) — so `text-primary` is for **display type, decorative marks and fills**,
  never for body copy, labels, links or anything under `text-2xl`.
- On `bg-muted` (2.78:1), `bg-secondary` (2.67:1) and `bg-accent` (2.74:1) the
  bright coral fails **even the large-text minimum**. Use
  **`text-accent-foreground`** (`#a8412c`, ≥5.06:1 on every light surface) there
  — for coral text of any size, on any tinted surface.
- Never put anything but `text-primary-foreground` on `bg-primary`, and never at
  reduced opacity. `--primary-foreground` is a deep warm brown, not white: white
  on Foundry's coral is only 3.20:1.
- `--ring` is deliberately **not** `--primary` (which would be 2.67:1 on
  `bg-secondary`). It is the darker coral, so a focus ring is visible on every
  surface in the theme. Do not "simplify" it back to `--primary`.
- **In dark mode the restriction lifts**: the lifted coral is ≥6.85:1 on every
  dark surface, so `text-primary` is safe at any size there. The components are
  written to the stricter light-mode rule so one class works in both.

Quick audit — every hit must be display-size text on `bg-background`/`bg-card`,
a fill, or a decorative mark:

```bash
grep -rn 'text-primary' themes/foundry/src | grep -v 'text-primary-foreground'
```

**4. `border-border` is a hairline, not a text colour, and not a control
boundary.** It measures 1.33:1 (light) / 1.46:1 (dark) against the page.
Foundry rules a lot of lines — every structure a reader must perceive also
changes background (`bg-card` on a `bg-border` grid), never border alone.

**`--field-border` is the other half of that rule (2.9.0).** WCAG 1.4.11 asks
3:1 of the boundary of a control the buyer can operate, and until 2.9.0 every
input in `ui/field.tsx` was bounded by `--border` at 1.16–1.40:1 — the field's
edge was decoration pretending to be an affordance. The fix is a second token,
not a darker hairline: the ruled ledger *is* the signature, and darkening
`--border` to satisfy the fields would have cost the theme its face.

`--field-border` is the same steel — hue 243.8/243.2, chroma 0.0224/0.0220,
identical to `--border` — with only lightness moved (L 0.5740 light, 0.5440
dark). Measured on every ground a field ships on:

| ground | light | dark |
|---|---|---|
| `--card` | 4.39 | 3.55 |
| `--background` | 4.17 | 3.82 |
| `--muted` (read-only) | 3.81 | 3.37 |
| `--secondary` (disabled) | 3.66 | 3.20 |

The disabled row is measured rather than waived: 1.4.11 exempts inactive
controls, and foundry passes there anyway.

**5. Sections are independent; repeated fiction comes from the fixture spine.**
A file in `src/components/` may import from `./ui/*`, from
`../fixtures/foundry`, from `lucide-react` and from `../assets/*`, and nothing
else. No section imports another section. Project and team facts that render on
more than one surface live in `src/fixtures/foundry.ts`; section-local rows stay
local. This keeps the registry boundary intact without copying facts between
sections.

**6. Pages are pure composition.**
`src/app/*.tsx` import sections, stack them, and pass content/outline props
(`heading` on `services-ledger`, `work-index`, `team-grid` and `contact-desk`;
`showHeading` on `legal-notice`; `variant` on `faq`; `eyebrow`/`title`/`lead`/
`facts` on `page-header`; `headingLevel` on `hero`, `page-header` and
`journal-entry`, with `2` reserved for nested styleguide specimens). No data
fetching, no Next-specific APIs, no
`next/link`, no `next/image` — pages must render standalone *and* inside the
marketplace preview route. Links are plain `<a href>`.

The one exception is `app/components.tsx`, which defines four page-local chrome
helpers (`Slug`, `Frame`, `TokenGroup`, `Caption`). They are styleguide furniture, not
theme parts: keeping them in the page is what stops them from landing in
`src/components/` and inflating the component inventory. Do not export them, do
not reuse them from another page.

**7. Server components, and exactly four islands.**
Everything in Foundry renders on the server except four files, and all four are
named here because the list is the rule:

| Island | Why it cannot be a server component |
|---|---|
| `ui/mode-toggle.tsx` | It writes a class onto the document (or the `.tt-foundry` wrapper) and reads a stored choice. Both are browser facts. |
| `enquiry-form.tsx` | Validation state, focus movement and the success panel are all state. The alternative — `:user-invalid` alone — cannot move focus to the first bad field or say what to fix. |
| `ui/dialog.tsx` (2.10.0) | A layer's open state, its focus trap, its focus return and the page's scroll lock are all browser facts. There is no server rendering of "Escape closes this". |
| `ui/accordion-disclosure.tsx` (2.10.0) | Escape from inside a panel, and the focus move back to the row that opened it. |

The mobile menu and the FAQ are **still native `<details>` elements** and stay
that way — the two new islands do not replace the element, they add the one row
it does not give. The panel is in the served HTML, the answers are in the page a
crawler reads, and everything except the Escape works with the script switched
off. What is bought with the island is exactly that: `grep -rn "Escape" src/`
returned nothing at 2.9.2, on two surfaces that a keyboard reader could open and
not close.

A fifth island needs an argument in a `/design-pass` file, not a `'use client'`
line.

`ui/field.tsx` is deliberately **not** an island — the field family is plain
markup, so a server-rendered form (a search box, a newsletter row) can use it
without dragging state into the page.

**8. One radius language, and it is nearly square.**
`--radius` is `0.25rem`. `rounded-themed` everywhere; `rounded-none` on the
full-bleed portrait plate; `rounded-full` is reserved for **status dots only**.
Foundry has no pills — `Badge` is a square-cornered chip on purpose. Do not
introduce `rounded-lg`, `rounded-xl` or a second radius.

**8a. Icons come from `lucide-react`; the mark and the monograms do not.**
Import named icons in the file that uses them
(`import { ArrowRight } from "lucide-react"`). House rules, no exceptions:

- **`strokeWidth={1.5}` everywhere**, including `FoundryMark`. Foundry's line is
  a hairline — lucide's default 2 is heavier than any rule on the page. One
  value, no second weight.
- **Size via `className` only** — `size-4` inline (link and button arrows),
  `size-5` for controls (menu toggle, FAQ +/−), `size-6` for the mark. Never
  `size`/`width`/`height` props; lucide defaults to 24px, so an icon with no
  size class is a bug.
- **Colour is `currentColor`** through a token class or inheritance. Never set
  `stroke`/`fill`. **THE CORAL RULE applies to icons**: `text-primary` is only
  for the `size-6` header mark on `bg-background` (3.04:1 — a decorative
  non-text graphic, the 3:1 floor); small icons use `text-foreground`,
  `text-muted-foreground`, `text-accent-foreground` or the inherited
  `text-primary-foreground` inside a coral button. The footer mark is
  `text-accent-foreground` because it sits on `bg-muted`, where the bright coral
  falls to 2.78:1.
- **`aria-hidden="true"` always, with one named exception.** Every icon in
  Foundry is decorative; no icon is the sole carrier of meaning, and the FAQ's
  `+`/`−` and the menu's hamburger/`X` are shape changes so no state is
  signalled by colour alone. The exception is `ui/mode-toggle.tsx`, where the
  Sun/Moon **is** the control's label: it is carried by `aria-label` plus
  `aria-pressed`, and the two states are different shapes, so the rule the
  `aria-hidden` habit protects — never colour alone, never icon alone — still
  holds. The icon inside stays `aria-hidden`; the button carries the name.
- **The set as shipped**: `ArrowRight` (links), `Menu`/`X` (the menu),
  `Plus`/`Minus` (the FAQ), `Sun`/`Moon` (the toggle), `AlertCircle` (a field
  error), `ChevronDown` (the select), `Check` (the sent panel). Nine icons for
  twenty-one sections is the restraint working; adding a tenth is a decision.
- **Restraint is the design.** Foundry is editorial print: arrows on links, a
  disclosure toggle, a menu toggle, and that is the whole set. Deliverable
  lists are mono type, not tick lists; process phases are numbered, not
  iconed. When in doubt, no icon.
- **`FoundryMark` in `ui/icons.tsx` stays hand-drawn**, and `ui/monogram.tsx`
  stays type. Identity is bespoke, UI iconography is not — do not add other
  SVGs to `icons.tsx`, and do not re-export lucide through it.
- Any package an icon set drags in is declared in `theme.json` `dependencies`.

**9. Imagery has one job: evidence.** `src/assets/laid-paper.jpg` remains a
grayscale mask, never a painted picture. The photographic set supports claims
the page already makes: work artefacts, the railway arch, and the six named
people who lead the studio. No decorative *structure* layer is allowed in CSS
or raster, and no image is added merely to fill space.

**9a. Drawing is allowed when it carries information. 2.2.0 drew the map.**
The boundary this invariant has always policed is what a device *claims*, not
what medium it is made of — decoration that imitates composition is banned, and
that is the whole of it. `contact-desk`'s area sketch of the streets around
Arch 41 is the other thing: content, in a `<figure>`, with a caption, an
`aria-label` that says what it shows, and the same facts in prose beside it. It
is authored SVG, every stroke `currentColor` over a token class, so it redraws
itself in dark mode and a rebrand carries it. No tiles, no map service, no
raster, ever — an external tile breaks the offline zip and bakes somebody
else's colours into Foundry's page.

Weight carries its hierarchy exactly as it does on the page: the viaduct in
`--secondary-foreground`, named streets in `--muted-foreground`, an unnamed
side street as a `--border` hairline, and coral on the arch and the walk to the
station only.

**Wire Diagram was considered and rejected here**, which is worth writing down
because `themes/CONTRACT.md` makes it the standard for diagrams: it is the
standard for *architecture, flow and topology*, where the JSON is the content
and a renderer can place the nodes. A street map is cartography — the positions
**are** the information, so every node would be hand-placed anyway and the JSON
would buy nothing a buyer's agent could meaningfully edit. Authored SVG is the
honest answer for this one class, and only this one.

A second drawing needs the same test: does it carry information a reader would
otherwise have to be told in words? If not, it is decoration and invariant 9
still says no.

**9b. Photography is allowed where it is EVIDENCE. 2.4.0 shipped six plates;
2.6.0 added six team portraits.**
Foundry spent four versions arguing that a typographic studio should not paste
stock into itself, and that argument was right about *decoration* and wrong
about one thing: **a studio is bought on the work it can show.** `/work` claimed
a livery system, a packaging range, a token set and a forty-thousand-piece
archive, and showed a numeral. `/studio` said "twelve people, one railway arch"
and never showed the arch. Type cannot show what a livery looks like.

So the boundary moved by exactly one clause, and not an inch further:

> A photograph may appear **only where the copy has already made a claim it
> supports.** It is the same job the outcome figures do, in the register a
> design buyer actually evaluates.

What that licenses: a cover plate per case entry (`work-index`, and the same
four re-used at a quarter size on the home teasers), the bindery bench inside
the journal note that is *about* that bench, the arch as a full-bleed band on
`/studio`, and one candid environmental portrait per named `TEAM_MEMBERS`
fixture. What it does not license — these are refusals, not omissions:

- **The hero stays type-only.** A6 (type-only editorial slab) is Foundry's
  declared hero archetype. An image in it retires the archetype.
- **No corporate headshot grid.** `/studio` uses candid environmental portraits
  from one commissioned visual system: people working in the arch, never posed
  against a generic wall. The 4:3 contact sheet remains the oversized moment
  and container break. `Monogram` remains the compact quote-attribution and
  no-photo fallback primitive.
- **No decorative imagery anywhere.** No mood shots, no texture-as-filler, no
  photograph in a section that is not making a claim.

**Three mechanical rules carry it**, all three checked by `check-quality` §2:

1. **Every `<img>` in the theme lives in `components/ui/plate.tsx`.** One
   primitive owns the frame, the loading strategy and the intrinsic dimensions,
   so a second file with an `<img>` in it means the rules below just became
   unenforceable.
2. **No type ever sits over a photograph.** This is why Foundry has no scrim
   token, and why every pair in the contrast table is still computed against a
   *token* rather than against pixels. Captions are mono slugs under the frame,
   on the section's own ground.
3. **A plate is framed as an inserted sheet** (`--card` plus a `border-border`
   hairline), which is the theme's existing idea about `--card` and is what lets
   one asset serve both modes: on the steel paper the plate is a sheet laid
   down; on the dark ground it is a lit plate on a dark bench. No `dark:`
   variant, no second shoot.

The six read as one commissioned set because a verbatim prompt stem held across
every generation — light from the upper left, shadows to the lower right, the
palette anchored to `#f4faff` / `#e8f0f7` with `#e26d5a` as the only warm
object. The stem, the per-plate subjects and the three ways a take fails are in
`src/assets/README.md`. Regenerate against that sheet or the set stops agreeing:
the first pass came back five lit from the right and one from the left, and it
was thrown away.

**What ships.** `page-header.tsx` — since 2.2.1 the opener of `/legal` and of
the styleguide, and nothing else — carries one `aria-hidden` layer:
`bg-foreground/10` masked by `laid-paper.jpg` with `mask-mode: luminance`,
`mask-size: cover`, `inset-0`. The file is grayscale and is never painted; it
supplies shape only, and `--foreground` supplies every pixel of colour. Measured
at 1280 on the shipped captures, that puts a 20-level (of 255) relief across the
band in light and 19 in dark, with the token itself as the mean. Prompt, budget
and how to judge a replacement: `src/assets/README.md`.

**One surface is fewer than three, and that was priced before it shipped.** The
page-variety pass took the masthead off four routes, so the sheet went with it.
Moving the layer onto whichever section now opens each page was considered and
rejected: it would put a material claim behind four different devices, and the
hero still cannot have it (the arithmetic below is unchanged). `/legal` keeps
the masthead partly because an imprint has no better opening device and partly
because the theme's one material claim needs a shipping page to make it on.

**2.2.1 added a second mask layer, and it is this invariant enforced rather than
bent.** Full-bleed on the section meant the sheet stopped dead on the section's
bottom edge — lawful as a boundary, but the band underneath is `bg-muted`, a
different warm tint, so a reader saw two edges in one place: the texture running
out and the ground changing. That doubled line is the false edge finding 5 bans.
The layer now composites the luminance mask with a `to bottom` alpha ramp
(`mask-composite: intersect`), zero from 64% down, so the relief is gone before
the boundary arrives. `intersect` means the ramp can only *remove* relief, so
every contrast pair measured against the full-strength composite still stands as
the worst case. The gradient's stops are `currentColor`, not black — an alpha
mask reads only the alpha channel, and invariant 2 has no exemption for a mask.

**The hero does not get it, and the reason is arithmetic, not taste.** THE CORAL
RULE (invariant 3) leaves `text-primary` at **3.04:1** on `bg-background` —
1.3% of headroom over the 3:1 large-text floor, down from 3% before 2.3.0 cooled
the canvas. The hero's "carry weight." span is `text-primary` sitting directly on
the section ground, so any layer that darkens that ground breaks it: the same 10%
sheet takes the coral to **2.91:1** at the mask's mean and **2.73:1** over its
brightest patch. Every opacity quiet enough to keep 3:1 is too quiet to see.
`page-header` carries no coral — eyebrow is `text-accent-foreground` (5.19:1 at
worst under the sheet), h1 is `text-foreground` (15.27:1), lead is
`text-muted-foreground` (6.05:1) —
which is why it is the surface and the hero is not. Do not "finish the job" by
adding the layer to `hero.tsx`.

---

This is a **standing decision**, revised three times under `/design-pass` on
2026-08-13. Read the trail before reopening it; most of the arguments you would
make have already been made and measured.

1. `ops/design/foundry-imagery-2026-08-13.md` — killed **coloured raster
   imagery** on four findings.
2. `ops/design/foundry-backgrounds-2026-08-13.md` — tested **print structure
   drawn in CSS from `var()`** (ruled sheet, registration marks, type-area
   rules, ghosted numeral). Eight devices, all rejected. It retired findings 1,
   3 and 4 for anything drawn in CSS, and added finding 5.
3. `ops/design/foundry-hero-texture-2026-08-13.md` — this one. A **grayscale
   raster used as a luminance mask** over a token layer, on the owner's
   directive that generated background imagery be visible in heroes across the
   catalog. Shipped.

The mechanism is what changed, so be precise about what it retires:

- **Finding 1 (a raster breaks rebrand) is dead for this class.** Nothing is
  baked, because nothing in the file is coloured. `--foreground` paints the
  layer; a rebrand carries the sheet.
- **Finding 2 (the tokens already are the paper) is dead for this class, and it
  is the interesting one.** It was measured against a *coloured* grain that
  resolved to `#f6f1e8` — byte-identical to the `--muted` of the day — so the
  image restated a claim the tokens already made. A mask does not restate the
  token, it **modulates** it: the token stays the mean and the texture is the
  ±10 levels of relief around it. Tokens claim paper; the mask shows it.
- **Finding 3 (dark mode needs a second asset) is dead.** One file, one opacity,
  two modes: light paints ink down into the tooth, dark paints light across it.
  No `dark:` layer, no image URL in `theme.css`, no untruthful token table.
- **Finding 4 (there is no usable opacity) is dead — measured.** At 10% the
  band's quietest gutter sits 2.4 levels off the flat token and its deepest 11;
  `--background` remains the surface the band reads as, and the
  `bg-background` → `bg-muted` alternation is intact because `page-header` is a
  `bg-background` section and stays one.
- **Finding 5 (no lawful offset, no false edges) survives untouched — and it is
  now the boundary.** It killed lines and marks, and it still does. A full-bleed
  texture has no edge to place and no offset to invent, which is exactly why
  this class clears it and the rules class did not.

**The new boundary — texture is in, structure is out.** The line is not
"raster vs CSS", it is *does the device draw a thing a reader could mistake for
composition*:

- Banned, still and in any medium: ruled sheets, laid lines rendered as rules,
  registration or crop marks, type-area rules, ghosted numerals, grids, borders,
  vignettes, anything with a visible edge. One generation in the shipping pass
  came back with three bright chain lines across the frame and was thrown away
  for exactly this — a structure device wearing a texture's clothes is still a
  structure device.
- Full-bleed only. `inset-0` + `mask-size: cover` on a section that already owns
  its band. A texture that stops somewhere is a false edge.
- Decorative only. `aria-hidden`, no information, no state, no motion.
- One asset. A second texture is a second material claim, and Foundry makes one.
- Grayscale only. A coloured file tints the layer and finding 1 comes back.

Foundry's "print" reference stays **structural** — ledgers, ruled rows, indices,
mono slugs, tabular figures. The sheet the type is printed on is now material as
well; the apparatus around the type is not, and never will be.

**10. Focus is always visible, at one of three documented offsets.**
Every interactive element carries `focus-visible:outline-2` +
`focus-visible:outline-ring`. The offset is not a free choice — it is the
element's type:

| Offset | Used by |
|---|---|
| `focus-visible:outline-offset-2` | controls: buttons, `ButtonLink`, header nav chips, `<summary>` toggles |
| `focus-visible:-outline-offset-2` | full-bleed row links (`selected-work` rows, FAQ summaries) so the ring is not clipped by the row |
| `focus-visible:outline-offset-4` | inline text links in prose (`ArrowLink`, footer links, the jobs mailto, both wordmarks) so the ring clears the glyphs |

Never remove it, and do not invent a fourth offset. Outlines follow
`border-radius`, so with `--radius: 0.25rem` every ring is the same near-square
shape as the chips — give focusable elements `rounded-themed` rather than
overriding the ring geometry.

**11. Real content only, from one spine when it repeats.**
Foundry ships the studio's own copy: real prices, real durations, six named
people, four case studies with teams, constraints and outcomes. The six people
and four projects are canonical in `src/fixtures/foundry.ts`; `team-grid`,
`selected-work`, `work-index`, `client-band` and the Marlow journal note project
from that file. Replacing the fiction is fine; replacing it with lorem ipsum,
`Service One`, or grey placeholder boxes is not.

**12. `data-brand-name` belongs to the two wordmarks and nowhere else.**
The header wordmark (`site-header.tsx`) and the footer wordmark
(`site-footer.tsx`) each wrap the studio name in `<span data-brand-name>`. The
marketplace's rebrand-before-buy injects the buyer's name there. Every other
mention of "Foundry" in the copy is ordinary demo text — do not add the attribute
to it, and do not remove it from the two wordmarks.

**13. Manifest stays truthful.**
Adding, renaming or deleting a section or page means updating `theme.json`
(`pages`, `components`, and `tokens`/`tokensDark` if tokens moved) in the same
change. Bump `version` for anything a buyer would notice. A documentation-only
change (this file, `README.md`) does not earn a version of its own — it rides the
next real bump and the pass file says so. **1.3.0 carried the imagery verdict's
invariant 9 rewrite**, which is the tension `ops/design/foundry-imagery-2026-08-13.md`
left open. **1.4.0 ships the sheet** (`page-header`'s luminance layer,
`src/assets/laid-paper.jpg`) **and settles the carried debt**: the backgrounds
verdict's unbilled doc bump rides here, so nothing is outstanding.
**2.0.0 is the catalog's typeface retrofit pilot** and is major for three
reasons a buyer sees on the first screen: three real shipped faces where there
were none, a 1.500 type scale replacing 216 bare Tailwind steps, and the hero
taken from the retired A2 archetype to A6. It also carries the colour floors and
state ramp, the signature and deviation declarations, the ledger row's container
break, the team plates at slug scale, and the proof redistribution that removed
the testimonial section from `/work` and `/services`. Trail:
`ops/design/critique-foundry-2026-08-13.md` (the critique) and
`ops/design/foundry-retrofit-2026-08-13.md` (the execution, with every
recomputed contrast pair).
**2.1.0 ships `/contact`** — one page, one section (`contact-desk`) and the
seven links the audit above retargeted. No token moves, so the whole verified
contrast table stands unchanged. Trail:
`ops/design/foundry-contact-2026-08-13.md`.
**2.2.0 is the one-shot pass**: the theme is bought as a studio's whole site, so
it now carries the three surfaces every studio site needs and the two controls a
visitor expects to work — the enquiry form (with the field family under it), the
drawn arch map, `/journal`, `/legal`, and the navbar mode toggle. Two invariants
were amended deliberately rather than quietly: 7 (two named islands, not zero)
and 9 (drawing that carries information). No token moves again, so the verified
contrast table stands for the third version running. Trail:
`ops/design/foundry-1shot-2026-08-13.md`.
**2.2.1 is the page-variety and polish pass.** Five routes opened with the same
masthead; four now open with the section they are about, the fifth (`/legal`)
keeps it because an imprint has no better device, and the four duplicate stat
rails are gone — one of them promoted to `work-index`'s totals row. It carries
four owner-commissioned polish items with it: `/contact`'s doubled display
heading (the form's head is a d1 legend now), the sheet's hard bottom edge (an
alpha ramp, invariant 9), the journal's empty right third (three margin notes,
and two blocks that break the measure), and 56px off the hero's top padding.
Minor rather than major, and the test is the stylesheet: no token moved, no
scale step moved, no route was added or removed. Five first screens moved.
Trail: `ops/design/page-variety-2026-08-13.md` (the survey across all seven
themes) and `ops/design/foundry-page-variety-2026-08-13.md` (this pass).
**2.5.0 is the project-provenance pass.** The four existing `/work` anchors stay
the complete case system; each now names its duration, credited Foundry team and
roles, and one governing constraint beside the one existing plate. Project,
team, plate and outcome facts moved into `src/fixtures/foundry.ts`, so home,
work, studio and the Marlow journal note cannot silently disagree. A full
verifier run then found four `h1` elements on `/components`; `Hero`,
`PageHeader` and `JournalEntry` gained the additive optional
`headingLevel?: 1 | 2` prop, defaulting to `1`, so only their nested specimens
are demoted while every route keeps its existing outline and type classes. No
existing prop behavior, tokens, routes, dependencies, islands or interactive
states moved. The rejected `/case-study` recommendation is superseded in
`ops/reports/theme-enhancements/foundry.md`; the execution record is
`ops/design/foundry-project-provenance-2026-08-16.md`.
**2.6.0 is the team-portrait pass.** Six generated 4:3 environmental portraits
replace the team grid's typographic stand-ins. The same contact-sheet structure,
names, roles, facts, arch band, tokens and copy remain. Portrait assets and alt
text live on `TEAM_MEMBERS`, while `ui/plate.tsx` remains the only `<img>` owner.
Trail: `ops/design/foundry-team-portraits-2026-08-17.md`.
Foundry is free:
`priceCents` is `0` and `license` is `"free"` — those two must always agree, and
changing either is a pricing decision, not a code change.

**14. Every internal link resolves — routes *and* anchors.**
Foundry has eight routes (`/`, `/work`, `/services`, `/team`, `/contact`,
`/journal`, `/legal`, `/components`) and ten linked anchors (`#main`,
`#contact`, `#work`, `#cases`, `#ledger`, `#roles`, `#arch`, plus the four case
slugs `#halcyon-rail` `#marlow-and-kite` `#verity-health` `#northbank-press` on
`/work`). Five more ids exist as landmarks the sections open on rather than link
targets: `#desks`, `#enquiry`, `#note`, `#notes`, `#terms`. A link to anything
else is a bug — v1.1 shipped five dead destinations because four of them were
`href` *fields inside a data array*, which the obvious grep misses. Audit both
forms:

```bash
grep -rnE 'href[=:]' themes/foundry/src
```

There are deliberately **no per-case routes**: a case entry is complete in place
on `/work`, and the home teaser rows link to its anchor. Do not "add the missing
case pages" — the four teasers and the four ledger entries are the same four
cases, and duplicating them into stub routes is how a catalogue starts lying.
The 2.5.0 enhancement tested that proposal and rejected it again: depth belongs
inside the anchored ledger. Duration, credited people with their existing team
roles, and the governing constraint now sit between each plate and brief, all
derived from the same fixture as the teaser and studio roster.

**`/journal` is the same doctrine, and 2.2.0 applied it deliberately.** One
note is opened out in full (`journal-entry`, which carries the page's h1 and is
the article layout a buyer copies), and the four shorter notes below it are
finished at their own length in a hairline grid. Nothing on that page links to a
post that does not exist. When the fiction grows past eight notes, per-post
routes become the right answer and the index becomes a real index — that is the
`plan` row in `lib/stats.ts`, not a gap to fill today.

**The article doubles as case depth, and that is why a case-study route remains
rejected.** It is the Marlow & Kite wordmark written long, and it links to
`/work#marlow-and-kite` instead of restating it. A second case system would put
the same four projects in three places.

**`/contact` is the opposite call, and 2.1.0 made it.** Until then the header's
`Contact` nav item, both `Start a project` buttons, the hero's primary button
and two footer links — one of them labelled `Arch 41, Bermondsey` — all pointed
at `/#contact`, the closing panel on the *home* page. Nothing 404'd, so the
link audit stayed green while seven of the theme's highest-intent controls sent
a reader off the page they were on to a panel holding one mailto and no address.
A case entry is complete inside a ledger; an enquiry is not complete inside a
CTA. Those seven now point at `/contact` (the footer's address link at
`/contact#arch`). `#contact` survives as the landmark `cta` carries on all six
pages, and the styleguide's primitives frame still demonstrates it — do not
delete the id.

**There IS a contact form now, and 2.2.0 retired the argument against it.**
Until then this file said a form here would be a control that does nothing,
resting on three legs: no field primitives, no client JavaScript, no backend.
Two of those were *our* constraints and both were paid off in the same pass
(`ui/field.tsx`, invariant 7's island table). The third is answered the way this
theme answers everything — by publishing it: the `<form>` carries a real
`action="/api/enquiries"` and `method="post"`, the demo stops before the POST,
and the mono line under the button says so in as many words. A studio that
publishes its prices can publish its endpoint.

What that costs a buyer is one line: replace the `send()` timer in
`enquiry-form.tsx` with `event.currentTarget.submit()` or a `fetch` to their own
route, and delete the demo note. Everything around it — validation on submit and
on leaving a field, focus moved to the first bad field, the designed error,
submitting and success states — is already what they want.

**The state layer, added in 2.8.0.** The form family used to draw exactly two
states, rest and invalid, which meant a disabled control fell back to raw
browser chrome and discarded the tokens the buyer bought. Four states now, and
each is a *surface* rather than an opacity wash, because opacity moves L, C and
H at once (invariant 2):

| State | Treatment | Contrast |
|---|---|---|
| rest | `ramp-card` on `--border` | as shipped |
| invalid | `border-accent-foreground`, `AlertCircle`, a sentence | 6.07:1 on card |
| **read-only** | `--muted` ground, `--secondary-foreground` ink, default cursor — the value still matters and stays selectable | 10.37 light · 12.40 dark |
| **disabled** | `--secondary` ground (the token that already carries inactive pills), `--muted-foreground` ink, `cursor-not-allowed` | 5.90 light · 6.03 dark |

Two mechanical notes that are easy to get wrong and are the reason this table
exists. **A disabled input matches `:read-only`**, so the read-only rules carry
`enabled:` or the quieter state races the louder one. And **`<select>` cannot be
read-only at all**, so the read-only rules live on a second class string applied
only to `Input` and `Textarea` — put them on the shared `control` string and
every select in the theme paints itself read-only.

**Submitting is the fourth button state and the form's third.** `Button` takes
`pending`: it keeps its label (Foundry is near-static — nothing spins), swaps
its variant colour for the inactive slate, sets `aria-busy`, takes
`cursor-progress` and refuses a second press. The pending look is composed
*instead of* the variant, not after it, because two background utilities of
equal specificity leave the winner to Tailwind's ordering. In the form, one
`disabled` on a `<fieldset disabled={sending}>` takes every control out of reach
at once — the browser's own mechanism, so it stops a keyboard user tabbing into
a field whose value is already in flight. The fieldset needs `min-w-0` back:
preflight strips its border and padding but not `min-width: min-content`, which
would stop the grid inside it shrinking at 375.

The three desks stayed. A form is one way in, and a studio that answers its own
phone should not hide the number behind a text box.

`process` left `/contact` in the same change: the page alternates
background → muted → background, a sixth section cannot alternate between two
`bg-background` bookends, and the phases already run on `/services`.

**15. `/components` is part of the anatomy, and `data-component` is its contract.**
`src/app/components.tsx` is Foundry's living styleguide: the tokens panel, every
section rendered once with its shipped content, the ten hand-written primitives
in one frame, and one frame each for the two library parts, whose panes are the
`data-state` values their `capture.ts` requires. It ships in the download, so
the buyer inherits it.

- Every frame carries `data-component="<the name in theme.json>"`. The
  screenshots pipeline takes one element shot per frame at 1280 in both modes;
  the visible mono label and the attribute come from the same string in `Frame`,
  so they cannot drift. Never nest one frame inside another — the capture
  selector is flat and would shoot the same pixels twice.
- Adding, renaming or removing a section means adding, renaming or removing its
  frame in the same change. Check 9 in `.claude/skills/check-quality/` is the
  coverage gate; it blocks publishing, it is not advice.
- The `ui/*` primitives share one frame, `data-component="ui"`.
- `site-header` and `site-footer` are captured in place at the top and bottom of
  the page instead of inside specimen boxes. A wrapper is the sticky containing
  block, so the header does not stick on this page — accepted, not a bug.
- **The bed is `bg-secondary`, and this is the one page exempt from the
  background alternation table below.** The frames hold sections that are
  themselves `bg-background` or `bg-muted`; the sand is the only surface no
  section band uses, so it is the only bed that keeps every frame's edge in both
  modes.
- **Exactly one `<h1>` lives here**: the page's opening `PageHeader`. `Hero`,
  the framed `PageHeader` and `JournalEntry` are nested specimens, so this page
  alone passes their additive `headingLevel={2}` prop; `JournalEntry` also moves
  its subheads to `h3`. The visual classes do not change. A full verifier run
  found the former four-`h1` exception and retired it as an accessibility bug.
- The page has no mode toggle of its own — the preview stage flips light and
  dark around it — but the `ui` frame's `ModeToggle` specimen is the real
  control and does flip this page when pressed. A specimen that did nothing
  would not be the component.
- The site nav does not link to it: the fiction does not know it is a theme. The
  manifest, the README and this file are where it is documented.

---

## Typefaces — three shipped roles

Foundry is sold on its type, so Foundry ships its type. Until 2.0.0 it rendered
in the buyer's OS UI font and said so in its own footer; the colophon now reads
`Set in Fraunces, Archivo and IBM Plex Mono` and is true.

| Role | Family | Why this one |
|---|---|---|
| `--font-display` | **Fraunces** (OFL 1.1, variable) | A display serif with a real `opsz` axis is the only kind of type that looks *set* at 81px rather than scaled up; `WONK` gives a letterpress irregularity at display sizes only. |
| `--font-text` | **Archivo** (OFL 1.1, variable) | A grotesque descended from mid-century American signage — industrial ancestry for the arch, neutral enough not to fight the serif, solid at 14–18px on steel paper. |
| `--font-mono` | **IBM Plex Mono** (OFL 1.1, 400/500) | Mono is Foundry's second voice, not a code font: it carries every eyebrow, every tracked label, every deliverables list and every spec cell. Plex's humanist forms are the printer's-slug register. |

- Self-hosted in `src/fonts/`, loaded by `src/fonts.ts` with `next/font/local`.
  **`next/font/google` is forbidden** — build-time fetching breaks the offline
  zip. Each family ships its verbatim `OFL-*.txt` beside the woff2.
- `src/fonts.ts` exports **`fontClassName`**, and that name is load-bearing: the
  generated standalone layout puts it on `<html>`, and
  `lib/preview-registry.tsx`'s `PREVIEW_FONTS` appends it to the `.tt-foundry`
  wrapper. Removing either makes `bun run check` and `bun run screenshots` fail,
  which is the point.
- Each token keeps the metric-adjusted system stack as its tail
  (`adjustFontFallback`), so nothing reflows while the woff2 arrives.
- **Never body copy in the display face.** Fraunces is h1/h2/h3, display
  figures, optional monogram fallbacks and the two wordmarks. Nothing else.

---

## Type scale — ratio 1.500, and tracking belongs to the step

Editorial/brand is 1.500 in `themes/CONTRACT.md`, and Foundry is the catalog's
primary editorial case. Display ladder anchored at 1.5rem; UI ladder fixed,
because readability is not a personality.

| Class | Size | Leading | Tracking | Used by |
|---|---|---|---|---|
| `font-display type-d4` | `clamp(2.75rem, 1.75rem + 5vw, 5.0625rem)` | 1.05 | −0.03em | hero h1 · the case-ledger cover numerals · the arch's `41` · the journal headline · the company number |
| `font-display type-d3` | `clamp(2.25rem, 1.5rem + 3.75vw, 3.375rem)` | 1.1 | −0.02em | page h1 · every section h2 · the pull quote |
| `font-display type-d2` | 2.25rem | 1.2 | −0.01em | ledger/work/role h3 · outcome and price figures |
| `font-display type-d1` | 1.5rem | 1.25 | −0.01em | card h3 · person name · fact figures · both wordmarks · client roster |
| `type-lead` | 1.125rem | 1.6 | 0 | hero deck · section ledes · FAQ questions · ledger indices |
| `type-body` | 1rem | 1.55 | 0 | section body copy |
| `type-small` | 0.875rem | 1.45 | 0 | card body · captions · footer copy |
| `type-caption` | 0.75rem | 1.4 | 0 | mono chrome that is not a tracked label |
| `font-mono type-label` | 0.75rem | 1.4 | **+0.08em**, uppercase, weight 500 | every eyebrow, slug, deliverable, spec label |

**Tracking is a property of the step, and this overturns a documented
decision.** Up to 1.4.0 this file said *"`tracking-tighter` on every display
size… Nothing in between"*, and that single −0.05em served a 96px headline and a
20px wordmark alike — a constant, not optical correction. `composition-pass`
requires the opposite, the contract wins, and the correction is now impossible
to get wrong because no component may set `letter-spacing` at all. **There are
no `tracking-*` utilities anywhere in `src/`, and no bare `text-*` utilities
either.** Both are gone; putting one back is a bug.

Dark mode drops the display weight one step (`--display-weight` 600 → 500) and
the label weight with it (500 → 400): light-on-dark always reads heavier.

| Use | Classes |
|---|---|
| Major section padding | `py-20 sm:py-28 lg:py-32` |
| Standard section padding | `py-16 sm:py-20 lg:py-24` (`manifesto`, `capabilities`) |
| Quiet section padding | `py-12 sm:py-14 lg:py-16` (`process`, `open-roles`, `enquiry-form`, `journal-notes`, `legal-notice`) |
| Minor section padding | `py-14 sm:py-16` (`client-band`) or `py-16 sm:py-20` (`site-footer`) |
| **Page-opening top step** | `pt-12 sm:pt-16 lg:pt-20` — the section that opens a route, and only its top edge; the bottom keeps its own register |
| Card padding | `p-6` / `p-7` / `p-8 lg:p-9` |
| Gutter | always `<Container>` — never a bespoke `max-w-*` + `px-*` pair |

**The opening top step is asymmetric on purpose.** A sticky bar already supplies
64–80px of air above the first word, so a section that opens a route and matches
its own bottom padding on top puts ~208px of nothing before the eyebrow — which
is what the hero shipped until 2.2.1 and what the owner called dead air. Two
rungs down on the top edge only; `hero`, `work-index`, `services-ledger`,
`contact-desk` and `team-grid` all take it in their page-opening form. A section
that does *not* open a route keeps its symmetric register.

Every page carries **at least two density registers at ≥1.75:1** and at least
two container widths. Do not flatten `process` or `open-roles` back to `py-32`:
that is what took `/services` and `/team` to a 1.14 spread and made both pages
read as one long grid.

---

## Signature, deviation, register, motion — the four declarations

**Signature — the ruled ledger row.** *A hairline-ruled list where each row is a
mono index, a display-size name and a right-aligned figure, with one row tinted
and bled to the band edge.* It recurs on `/` (services + selected work),
`/services` and `/work` — three routes, structural, describable from memory.

The instances must keep differing in what the **right column** carries — price
(`services-ledger`) · outcome (`selected-work`) · index and year in the left rail
(`work-index`). One device carrying three sections becomes monotony the moment
they converge — which is why `contact-desk` is a hairline grid and not a fourth
ledger. Three desks are a set of equal things; the ruled `<ol>` stays reserved
for ordered, contents-page lists.

**It is still three.** Everything 2.2.0 added that is a set of equal things went
into the hairline grid instead: four journal notes, six legal clauses, the
enquiry form's fields. The one new ruled list is the form's three-row
what-happens-next rail, which carries no index, no display-size name and no
right-hand figure — it is the FAQ's ruled disclosure shape, not the ledger's.

**Sanctioned deviation (exactly one).** *Coral display type at 3.04:1 — below the
4.5 body floor — kept as a large-text-only colour.* It is bought with a strict
size rule and a second derived coral (`--accent-foreground`, ≥5.06:1) that
carries every link, label and ring. That is THE CORAL RULE (invariant 3), and it
is the only house rule Foundry breaks on purpose. Do not add a second.

**Content register — Editorial.** 2–4 display words in the H1; the deck carries
the idea; long sentences and semicolons allowed in body copy. Section ledes are
**one sentence, ≤20 words** — the second sentence is always explanation the
section itself should carry. Eyebrows ≤3 words. No em dash as a colon substitute
in a label, a cell or a heading; `·` is the separator Foundry uses instead. The
em dash stays legal in display and body contexts, one per paragraph.

Three uses of the banned word *actually* survive on purpose, each contradicting
a stated industry norm and each carrying real contrastive stress:
"documentation your engineers will **actually** open on a Tuesday" · "who
**actually** does the work" · "the people who will **actually** be in your
meetings". The two filler uses were cut in 2.0.0. Do not remove the other three
mechanically.

**Motion personality — near-static.** Print does not move, it is *placed*.
One class only: micro feedback, `--duration-feedback` 150ms with
`--ease-feedback`, on hover and press of the two ramps, plus the 4px arrow nudge
on `ArrowLink` and `selected-work`. **No entrances, no ambient moment, no scroll
effects, ever** — Foundry is the catalog's near-static model and both
`motion-pass` and `CONTRACT.md` cite it as such. The FAQ's animation-free
`+`/`−` swap is the canon. Reduced motion is authored in, not retrofitted:
`motion-safe:` on both transforms, and a `prefers-reduced-motion` block that
zeroes the ramps.

**2.2.0 added two working controls and no motion.** The mode toggle swaps a
glyph with no transition (the FAQ's canon, applied to a second control), the
form's error and success states appear rather than animate, and both sit on
ramps that already existed. A theme whose personality is *placed, not moved*
does not get to make an exception for its newest thing.

**2.9.2 audited every recipe in the transitions.dev crosswalk and adopted
none of them.** `ops/design/foundry-motion-2026-08-22.md` is the record; the
short version is that the disclosure height tween, the icon-swap cross-fade and
the learn-more arm spread each replace a *placed* state with an *arriving* one,
which is the whole of what this personality refuses. What the audit did find is
the other half of the checklist: **pressed is not hovered**, and one control
answered neither. `ramp-quiet` is the theme's single feedback class — 150ms
colour, hover and press, zeroed under reduced motion — and it is the answer for
every control, row and summary that is a target. The FAQ summary now carries it,
as `selected-work`'s structurally identical ruled row always has; so do the HTML
edition's menu rows, which had a hover tint, no press step and
`-webkit-tap-highlight-color: transparent`, i.e. nothing at all on the touch
device most likely to open that menu. The HTML edition also gained the `+`/`−`
swap it was missing — its FAQ chevron pointed down open and closed — and lost
the blanket `* { transition-duration: 0.01ms !important }` reduced-motion guard,
which the contract rules out in favour of the authored block the shared
`src/theme.css` already ships.

---

**Background rhythm.** Sections alternate `bg-background` → `bg-muted` →
`bg-background` down every page, and every section ends with
`border-b border-border`. The fixed assignment is:

| `bg-background` | `bg-muted` |
|---|---|
| `hero`, `selected-work`, `work-index`, `manifesto`, `capabilities`, `faq`, `page-header`, `journal-entry`, `cta` | `client-band`, `services-ledger`, `process`, `testimonial`, `team-grid`, `open-roles`, `contact-desk`, `enquiry-form`, `journal-notes`, `legal-notice`, `site-footer` |

When inserting a section, check its neighbours in the page file first. The
styleguide page is the documented exception: its specimen groups share one
`bg-secondary` bed, ruled apart by hairlines (invariant 15).

**Hairline grids** (`grid gap-px … border border-border bg-border` with `bg-card`
children) are Foundry's signature for sets of equal things. **Ruled `<ol>` rows**
(`border-t border-border` on the list, `border-b border-border` on each item) are
the signature for ordered, table-of-contents-style lists — the services ledger
and selected work. Prefer both to free-floating cards with shadows.

---

## What never to touch

- **`app/`, `lib/`, `package.json`, `tsconfig.json` at the repo root** — that is
  the marketplace, not the theme. Foundry owns `themes/foundry/` and nothing
  else. (`lib/preview-registry.tsx` and `lib/stats.ts` carry Foundry's two
  integration rows; those are the marketplace's files, edited only when a page is
  added or removed.)
- **The `@theme inline` bridge** in the marketplace's `app/globals.css`. Foundry
  defines variables; the bridge maps them to utilities exactly once. Do not
  duplicate it in `theme.css` (the commented copy at the top of that file is
  documentation for standalone use only).
- **`.tt-foundry` / `.dark` selectors** in `theme.css`. Both scopes are required:
  `:root` for standalone, `.tt-foundry` for the embedded marketplace preview.
- **`screenshots/`** — generated by the publish pipeline.
- **`src/fonts/`** — the shipped woff2 files and their OFL licences. Replacing a
  family is a design decision that goes through `/design-pass`, not an edit; the
  licence file always travels with the font.
- Token *names*. Rebranding changes values, never the semantic names, or every
  component and both skills break.

---

## Imagery

Every file in `src/assets/` is **AI-generated** and is licensed to you with the
theme. They are regenerable: prompts and shoot sheets live in
`src/assets/README.md`. None is a photograph of a real place, product, studio,
team or customer; every visible person is fictional.

Two kinds of file, and invariant 9 governs both. `laid-paper.jpg` is a
**mask** — never painted, grayscale by contract, colour supplied entirely by
`--foreground`, so a rebrand carries it. The six `case-*` / `journal-*` /
`studio-*` files and six `team-*` portraits are **plates**: generated
photographs shipped only where the copy makes a claim they support (invariant
9b), always rendered by `components/ui/plate.tsx`, and never under type.

## Component library

Parts vendored from the repository's `ui/` library (tt-ui 1.3.0).
`src/components/ui/_tt/` and `html/src/js/_tt/` are **library-owned**: never edit
them. `bun run ui sync foundry` re-vendors them; `bun run ui eject <part> --theme
foundry` makes one this theme's own, moves it out of `_tt/` and flips its `state`
cell. Everything a buyer sees is decided in the sibling recipe file, which is this
theme's entirely. A dropped HTML-edition cell owes its sentence in
`## HTML edition boundary`.

| part | recipe | state | HTML edition | part version |
|---|---|---|---|---|
| `ui/dialog` | `src/components/ui/dialog.tsx` | vendored 1.3.0 | `_tt/dialog.js`, mounted in `html/src/js/main.js` | 1.4.0 |
| `ui/accordion-disclosure` | `src/components/ui/accordion-disclosure.tsx` | vendored 1.3.0 | `_tt/accordion-disclosure.js`, mounted in `html/src/js/main.js` | 1.4.0 |

**Where each one is mounted.** `ui/dialog` is the enquiry desk's discard
question (`src/components/enquiry-form.tsx`, `html/src/pages/contact.html`) and
the `live` pane on `/components`. `ui/accordion-disclosure` is the FAQ
(`src/components/faq.tsx`, `html/src/components/faq.html`) and the header's
mobile menu (`src/components/site-header.tsx`,
`html/src/components/header.html`). Neither part is styleguide-only.

**`ui/confirm-dialog` was considered and not adopted (2.10.0).** It is
`ui/dialog` at `role="alertdialog"` plus a typed gate, and it is the right part
for a destructive act whose object has a name a person can type — an invoice, a
record, an account. Foundry has one destructive act and its object is "the five
fields you just filled in", which has no name, so the gate would have been three
empty recipe slots and a control nobody can satisfy. What the part would have
given for free is two props here: `role="alertdialog"` and `initialFocus` on the
safe answer, both of which `ui/dialog` takes. Revisit it the day this theme
grows something a buyer can delete.

**What the library did not close.** The menu still has no outside-press
dismissal: `ui/accordion-disclosure` holds no layer by design, and `ui/popover`
would be a third overlay part on a portfolio. The row is in the ports ledger as
*dropped* with the reason, not implied.
