---
name: add-page
description: Compose a new page for the Foundry theme out of its existing sections, matching the shell, background rhythm and manifest entries of home/services/team. Use when asked to add a route to Foundry — a journal, a contact page, an about page, or a second landing page. Project case depth stays in the anchored /work ledger.
---

# Add a page to Foundry

A page in Foundry is **one file in `themes/foundry/src/app/`** that imports
sections and stacks them. No data fetching, no Next-specific APIs, no `next/link`
or `next/image` — pages must render standalone *and* inside the marketplace
preview route. Default-export the component.

## 1. Choose sections before writing anything

Reuse first. Foundry's twenty-one sections already cover most agency pages, and
three of them take props so they read differently in a new context:

| Section | Props | Use it for |
|---|---|---|
| `page-header` | `eyebrow`, `title`, `lead`, `facts?`, `headingLevel?: 1 \| 2` | The masthead — the opener of **last resort**, for a page with no better device. `/legal` is its one route (see below); route use keeps the default heading level `1` |
| `hero`, `journal-entry` | `headingLevel?: 1 \| 2` | Route openers that default to `1`; level `2` exists only for their nested `/components` specimens, and `journal-entry` moves its subheads to `h3` with it |
| `services-ledger`, `work-index`, `team-grid`, `contact-desk` | `heading: "section" \| "page"` | `"page"` makes the section open a route: it carries the page's `<h1>`, drops the section `h2`, and moves its own inner headings up one level |
| `legal-notice` | `showHeading` | `false` when a `page-header` already introduces the page |
| `faq` | `variant: "engagement" \| "working"` | `"working"` is the practical set (invoicing, ownership, location) and now runs on `/contact`; `"engagement"` runs on `/services`. Both are spoken for, so a third page reusing one is a repeat, not a discovery |
| `selected-work`, `client-band`, `manifesto`, `testimonial`, `capabilities`, `process`, `team-grid`, `open-roles`, `contact-desk`, `enquiry-form`, `journal-notes`, `legal-notice`, `cta` | — | Drop in as-is |

Three of those are single-page sections by intent, not by accident:
`enquiry-form` belongs on `/contact` (a second one splits the enquiry), and
`journal-entry` carries an `<h1>`, so a page using it must not also use
`page-header`.

**A case-study route is not a missing page.** Foundry's four projects are
complete anchored entries at `/work#halcyon-rail`, `/work#marlow-and-kite`,
`/work#verity-health` and `/work#northbank-press`. Their plates, durations,
credited people, constraints and outcomes come from `src/fixtures/foundry.ts`.
Add case depth to that spine and `work-index`; do not create a second case
system or a generic `/case-study` route.

**Pick the opener before you pick anything else, and do not reach for the
masthead.** As of 2.2.1 no two Foundry routes open with the same block — the rule
and the route/device table are in `AGENTS.md` § Opening devices, and the survey
that forced it is `ops/design/page-variety-2026-08-13.md`. A new page opens with
the strongest section it contains, in `heading="page"` form. `page-header` is
correct only when the page genuinely has no better instrument (an imprint), and
a *sixth* page opening with it would recreate the exact defect 2.2.1 fixed.

Only write a new section if nothing fits — then use
`.claude/skills/add-section/SKILL.md` first and come back.

## 2. Copy the page shell exactly

Every Foundry page uses the same wrapper, skip link, `<main id="main">` and
footer placement. Copy it verbatim from `src/app/services.tsx`:

```tsx
// themes/foundry/src/app/<name>.tsx
import { Cta } from "../components/cta";
import { PageHeader } from "../components/page-header";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";

/** Foundry — <name>. One line about the page's job. */
export default function NamePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-foreground antialiased">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-themed focus:bg-primary focus:px-4 type-small focus:py-2 focus:font-medium focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        <PageHeader
          eyebrow="Section slug"
          title="A sentence that says what this page is."
          lead="One paragraph of real copy. Specific, not aspirational — Foundry publishes numbers."
          facts={[{ label: "Short label", value: "Short value" }]}
        />
        {/* sections in order */}
        <Cta />
      </main>
      <SiteFooter />
    </div>
  );
}
```

Rules for the composition itself:

- **Exactly one `<h1>` per page**, and it belongs to whichever section opens the
  route — a `heading="page"` section, `hero` on the home page, `journal-entry` on
  `/journal`, or `page-header` where nothing better exists. Never stack two of
  them: a `page-header` above a `heading="page"` section is two `h1`s, and a
  `page-header` above a section that still shows its own `h2` is the doubled
  display heading the polish pass removed.
- **Do not pass `headingLevel={2}` on a real route.** That additive prop exists
  only because `/components` nests the three route-opener specimens beneath its
  own h1. Their default `1` is the route contract.
- **No two display headings in the first screen.** If the page opens with a
  masthead, the section under it suppresses its heading (`legal-notice` takes
  `showHeading={false}` for exactly this) or leads with something that is not a
  heading.
- **Never attach a facts strip that the next section restates.** Four of the five
  `page-header` strips in the theme did, and all four were deleted in 2.2.1. A
  figure earns a place by being a conclusion — `work-index`'s totals row is where
  `/work`'s three went, at the foot of the ledger they summarise.
- **Alternate backgrounds** down the page: `bg-background` → `bg-muted` →
  `bg-background`. Each section's background is fixed (the table is in
  `AGENTS.md`, and it is on the `<section>` element, first line of the
  component) — reorder rather than override; pages never restyle sections.
  `page-header` and `cta` are both `bg-background`, so a page that is only those
  two needs a `bg-muted` section between them.
- **Close with `<Cta />`.** It carries `id="contact"`, which the header and
  footer link to, so every page needs it for those links to resolve.
- **Keep `SiteHeader` and `SiteFooter`** on every page.
- **`facts` on `page-header` takes exactly three entries** — the strip is
  `sm:grid-cols-3`. Two or four will look broken at 768.

## 3. Add the route link

If the page should be reachable, add it to the `nav` array at the top of
`src/components/site-header.tsx` and/or a `columns` entry in
`src/components/site-footer.tsx`. Both are plain arrays of `{ label, href }` —
no other change is needed. The header nav is **five** items wide as of 2.2.0
(Work · Services · Studio · Journal · Contact, each pointing at a route), and
that is why the desktop nav appears at `lg` rather than `md`: five items plus
the mode toggle and the button do not fit the 704px a 768 viewport leaves. A
sixth item needs the same arithmetic done again at 1024, not a guess. A page
that belongs in the legal bar (`/legal` is the model) goes in the footer's
bottom row instead and stays out of the nav.

## 4. Register it in `themes/foundry/theme.json`

```jsonc
"pages": [
  …,
  { "path": "/your-path",
    "title": "Your Title",
    "sections": ["site-header", "page-header", …, "cta", "site-footer"] }
]
```

The `sections` array must list the sections **in the order they render**,
including `site-header` and `site-footer`. Bump `version` (minor for a new page).

## 5. Register it with the marketplace preview

Foundry is in the marketplace catalog, so a new page must also be added to
`lib/preview-registry.tsx` — the page map is keyed by the manifest path
(`/your-path` → `"your-path"`, `/` → `"home"`), and `bun run check` fails if a
manifest page has no component:

```tsx
import FoundryYourPage from "@/themes/foundry/src/app/your-path";
…
foundry: pagesFromManifest(foundryManifest as ThemeManifest, {
  home: FoundryHomePage,
  services: FoundryServicesPage,
  team: FoundryTeamPage,
  contact: FoundryContactPage,
  "your-path": FoundryYourPage,
}),
```

This is the **only** marketplace file a Foundry page change may touch, alongside
`lib/stats.ts` if the activity list should mention it.

## 6. Add the route to the HTML edition

A manifest page with no compiled counterpart fails `bun run check`: the gate
requires `html/dist/<your-path>/index.html` for every entry in `theme.json`
`pages`, with exactly one `h1`, no unresolved Nunjucks syntax and no React or
Next.js marker. Three edits, in this order:

1. Register the route in `themes/foundry/html/html.json`:

   ```jsonc
   { "template": "pages/your-path.html", "output": "your-path/index.html", "title": "Your Title" }
   ```

2. Write `html/src/pages/your-path.html` the way `pages/legal.html` does:
   extend the base layout, fill its one content block, open with the single
   `<h1>`, close with the shared CTA include.

   ```html
   {% extends "layouts/base.html" %}
   {% block content %}
   <section class="border-b border-border bg-background">…<h1 class="font-display type-d3">…</h1>…</section>
   {% include "components/cta.html" %}
   {% endblock %}
   ```

   The layout already supplies `<head>`, the mode script, the skip link,
   `components/header.html`, `<main id="main">` and `components/footer.html` —
   never restate them in a page. Reuse the blocks in `html/src/components/`
   (`work-list`, `services`, `team`, `faq`, `cta`) rather than re-authoring their
   markup, loop repeated facts out of `html/src/data/site.json`, and prefix every
   asset and internal URL with `{{ root }}` so a nested route resolves. If the
   page belongs in the header and mobile menus, add it to `navigation` in
   `site.json` — that array is both menus.

3. Rebuild, then look at it over HTTP:

   ```bash
   bun run build-html foundry
   bun run preview-html foundry
   ```

   In a downloaded theme those two are `bun run build:html` and
   `bun run preview:html`. `html/dist/` is build output — commit what the build
   wrote, never hand-edit it.

## 7. Mount it in a host app (buyer-side note)

Foundry pages are plain components, so a Next.js app mounts one with a
re-export:

```tsx
// app/your-path/page.tsx
export { default } from "@/src/app/your-path";
```

Do not add `metadata`, `generateStaticParams` or any other Next API inside the
theme file — that belongs to the host app.

## 8. Verify

```bash
bunx tsc --noEmit
bun run check
```

Then run `.claude/skills/check-quality/SKILL.md`, paying particular attention to
the heading outline (one `h1`, no skipped levels) and the background rhythm at
1280 and 1920.
