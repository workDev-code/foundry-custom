/* Foundry's disclosure. This file is Foundry's — edit it, rename its exports,
 * delete it. Behaviour and structure come from ./_tt/accordion-disclosure
 * (tt-ui 1.3.0, re-synced by `bun run ui sync foundry`, never touched by hand);
 * everything visible is decided here.
 *
 * ── WHAT THE LIBRARY BOUGHT ───────────────────────────────────────────────
 * One row, and it is the row this theme was failing. A native `<details>` gives
 * a real control, Enter and Space, a correct implicit `aria-expanded`, and the
 * answer in the page a crawler reads. What it does not give is **Escape**, and
 * `grep -rn "Escape" themes/foundry/src` returned nothing before 2.10.0 —
 * ops/design/components/foundry.md §7 partial 5 names both surfaces. The part
 * adds Escape-from-inside, `stopPropagation` so a nested disclosure closes only
 * itself, and a focus return to the summary guarded on `isConnected`.
 *
 * The element stays `<details>`. Ten of the fourteen HTML editions use one, it
 * works with the script switched off, and the button rendering would trade all
 * of that for an APG heading structure this theme does not need.
 *
 * ── TWO RECIPES, ONE PART ─────────────────────────────────────────────────
 * The FAQ row and the header's menu are the same behaviour and are not remotely
 * the same object: one is a full-bleed ruled row, one is a 40px square that puts
 * a floating panel under itself. `recipe` is the ruled row — it is the part's
 * appearance in this theme, and it is the one `gate:recipe-distance` reads.
 * `navRecipe` spreads it and replaces the five slots that differ, which states
 * the relationship instead of restating the four that do not.
 *
 * Rejected: a theme-only axis on this wrapper (CONTRACT § Adding a theme's own
 * variants, move 4). An axis is for values of one appearance; these are two
 * appearances, and a `register: "ruled" | "panel"` prop would have made every
 * call site declare which of two objects it wanted, which is what two exports
 * already do with no vocabulary to learn.
 *
 * ── WHY THE MARKER IS `order-last` ────────────────────────────────────────
 * The skeleton renders marker → label → meta, so a `justify-between` row puts
 * the glyph on the left. Foundry has printed the index on the right since
 * 2.0.0, next to nothing else, and moving it would be the one thing a buyer
 * upgrading would see change. `order-last` is a layout utility in a recipe,
 * which is exactly where a layout decision belongs.
 */
"use client";

import { Menu, Minus, Plus, X } from "lucide-react";
import type { ComponentProps } from "react";
import {
  AccordionDisclosureRoot,
  AccordionDisclosureSpecimen,
} from "./_tt/accordion-disclosure";
import type { AccordionDisclosureRecipe } from "./_tt/accordion-disclosure.axes";
import { ui } from "./ui.config";

/* The ruled row. Byte-for-byte the surface the FAQ shipped at 2.9.2, because
   nothing about it was wrong — what was missing was underneath it. */
const recipe = {
  root: "group border-b border-border",
  /* Structure only: the type is on `label`, which is the node both renderings
     draw. `min-w-0` is what lets a long question wrap instead of pushing the
     marker off the row; `flex-1` is what makes it take the slack. The summary
     is `justify-between` over three children, so without it the free space was
     split TWICE and a supplied `meta` was parked in the middle of the rule
     rather than beside the marker — 110px adrift in the photographed open pane.
     The heading takes the slack, and the qualifier and the index group at the
     right edge on the row's own `gap-6`. */
  heading: "min-w-0 flex-1",
  /* The whole row is the target, so the whole row answers. `ramp-quiet` is the
     theme's one feedback class — 150ms of colour, zeroed under reduced motion —
     and the row is where the ring goes inside the box: at `offset-2` it would
     be clipped by the hairline above it. */
  summary: `ramp-quiet flex cursor-pointer list-none items-start justify-between gap-6 rounded-themed py-6 marker:content-none ${ui.focusRow} [&::-webkit-details-marker]:hidden`,
  marker: "order-last mt-1 shrink-0 text-muted-foreground",
  label: "type-lead font-medium text-foreground",
  /* No shipped question needs one; the `/components` open pane shows the slot
     doing its job. It is set as a slug because every qualifier in this theme is
     one, and it is **not** `order-last`: the marker is what anchors the right
     edge of the row in both states, and a qualifier printed outside it made the
     open row's `−` float in the middle of the rule. */
  meta: "mt-1.5 shrink-0 font-mono type-label text-muted-foreground",
  region: "max-w-2xl pb-7 type-body text-muted-foreground",
} satisfies AccordionDisclosureRecipe;

/* The header's menu: a 40px square control with a plate under it. It spreads
   the row above rather than restating it — `heading` and `meta` are the same
   two structural strings, and neither is rendered here. */
const navRecipe = {
  ...recipe,
  root: "group relative",
  summary: `ramp-quiet flex size-10 cursor-pointer list-none items-center justify-center rounded-themed border border-border text-foreground marker:content-none ${ui.focus} [&::-webkit-details-marker]:hidden`,
  marker: "flex shrink-0",
  /* The control is the glyph; the word is the accessible name. */
  label: "sr-only",
  /* The theme's one shadow, and still its only user — `ui/dialog` tried it and
     the veil ate it (that file's header has the measurement). A menu panel over
     live content is the one thing in Foundry that is genuinely off the paper;
     everything else gets a hairline. */
  region: "shadow-sheet absolute right-0 top-12 w-64 rounded-themed border border-border bg-card p-3",
} satisfies AccordionDisclosureRecipe;

type RootProps = ComponentProps<typeof AccordionDisclosureRoot>;

export type DisclosureProps = Omit<RootProps, "recipe" | "marker">;

/**
 * A printed index, not a rotating chevron: `+` becomes `−`. The swap is a shape
 * change, so the open state is never carried by colour or by motion alone —
 * which matters more here than anywhere, because this theme has no motion to
 * carry it with.
 */
export function Disclosure(props: DisclosureProps) {
  return (
    <AccordionDisclosureRoot
      {...props}
      recipe={recipe}
      marker={
        <>
          <Plus className="size-5 group-open:hidden" strokeWidth={1.5} aria-hidden="true" />
          <Minus className="hidden size-5 group-open:block" strokeWidth={1.5} aria-hidden="true" />
        </>
      }
    />
  );
}

/** The same part, the header's surface. The glyph pair is the menu's own. */
export function NavDisclosure(props: DisclosureProps) {
  return (
    <AccordionDisclosureRoot
      {...props}
      recipe={navRecipe}
      marker={
        <>
          <Menu className="size-5 group-open:hidden" strokeWidth={1.5} aria-hidden="true" />
          <X className="hidden size-5 group-open:block" strokeWidth={1.5} aria-hidden="true" />
        </>
      }
    />
  );
}

export type DisclosureSpecimenProps = Omit<
  ComponentProps<typeof AccordionDisclosureSpecimen>,
  "recipe" | "marker"
>;

/** The part with its state pinned — what `/components` photographs, twice. */
export function DisclosureSpecimen(props: DisclosureSpecimenProps) {
  return (
    <AccordionDisclosureSpecimen
      {...props}
      recipe={recipe}
      marker={
        <>
          <Plus className="size-5 group-open:hidden" strokeWidth={1.5} aria-hidden="true" />
          <Minus className="hidden size-5 group-open:block" strokeWidth={1.5} aria-hidden="true" />
        </>
      }
    />
  );
}
