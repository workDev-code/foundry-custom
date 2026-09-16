/* @tt-ui ui/parts/dialog/axes.ts library=1.5.1 sha256=63109e7e3af61b5db90ea7bd62f25dc3420ba8690cfaf25fca7e9b48cc0cf7fe
 * Vendored verbatim; do not edit. `bun run ui sync <slug>` re-vendors it;
 * `bun run ui eject <part> --theme <slug>` makes it yours. */
/**
 * `dialog` — the slots a theme must fill and the two axes it must answer.
 *
 * The axes module is **data, not types**. `ui/cli`'s `add` reads it to write
 * every slot and every axis value into the theme's stub with a
 * `TODO(design-pass)` beside it, and `gate:recipe-distance` reads it to
 * tokenize a recipe per slot; both want an object at runtime, which is why the
 * literal comes first and the type is derived from it rather than the other way
 * round (`ui/core/react/recipe.ts` header).
 *
 * ── WHY `surface` AND `panel` ARE TWO SLOTS (1.1.0) ───────────────────────
 * `surface` is the measure box — the width, the entrance keyframe, the `role`
 * and the focus ref — and `panel` is the card inside it: ground, edge,
 * elevation, radius. Until 1.1.0 they were one node and `size` landed on it,
 * which is what stopped cutroom adopting the part: `DialogSpecimen` is that
 * node with no layer around it, so it inherited `max-w-md` and photographed
 * ~26px narrower than the theme's own specimen
 * (`themes/cutroom/AGENTS.md § Component library`).
 *
 * All four dashboards already ship the split — atrium `ui/dialog.tsx:151-166`,
 * switchyard `ui/dialog.tsx:88-98`, cutroom `ui/overlay.tsx:170-181`, appetite
 * `ui/dialog.tsx:56-70` — because the two nodes do two jobs: a width the layer
 * decides, and a card that clips its own corners. A theme that genuinely wants
 * one node writes `panel: ""`, which is a legal recipe value.
 *
 * ── WHY `titleGroup` IS A SLOT ────────────────────────────────────────────
 * library.md §1.6 writes the node wrapping the title and the meta line as a
 * bare `<div>`. The three shipped references disagree about it in three
 * different ways — atrium `min-w-0 flex-1` (`ui/dialog.tsx:70`), appetite
 * `flex min-w-0 flex-col gap-1` (`ui/dialog.tsx:117`), switchyard `min-w-0`
 * (`ui/dialog.tsx:36`) — and one of those three carries a `gap`, which is a
 * spacing utility and therefore cannot live in the skeleton at all. A node the
 * catalog already styles three ways is a slot; a bare `<div>` here would have
 * forced appetite to eject the part over a gap. Reported as a slot added for
 * reference compatibility.
 *
 * ── WHY `tone` IS TWO VALUES AND NOT FIVE ─────────────────────────────────
 * `ui/CONTRACT.md` § Vocabulary declares `tone` a closed set of five. A part
 * declares which of them it *has*, and a dialog has two: it is either asking an
 * ordinary question or it is asking a destructive one. `info`, `positive` and
 * `warning` on a modal surface have no referent — there is no such thing as a
 * positive dialog — and a required axis value with no meaning is a class string
 * fourteen themes have to invent a use for. This is the part narrowing a closed
 * set, which § Vocabulary permits; it is never the part renaming one.
 *
 * `closeMs` arrives through `LayerMotion`, intersected rather than declared
 * here: it is a number, not a class string, and the CLI's stub writer must not
 * emit `closeMs: "TODO(design-pass)"`.
 */

import { axes, type AxisValue, type LayerMotion, type Recipe } from "./recipe";

export const dialogAxes = axes({
  slots: [
    "root",
    "scrim",
    /* The measure box: width, entrance, and the node the layer holds. */
    "surface",
    /* The card inside it: ground, edge, elevation, radius. */
    "panel",
    "header",
    "titleGroup",
    "title",
    "meta",
    "description",
    "body",
    "footer",
  ],
  size: ["sm", "md", "lg"],
  tone: ["neutral", "critical"],
});

export type DialogSize = AxisValue<typeof dialogAxes, "size">;
export type DialogTone = AxisValue<typeof dialogAxes, "tone">;

/** Every slot, every axis value, and the exit duration. No optional keys. */
export type DialogRecipe = Recipe<typeof dialogAxes> & LayerMotion;

/* `DialogFrameRecipe` — what `DialogFrame` alone asks of a composing part —
   lives in `react/dialog.tsx` beside the component that reads it, deliberately.
   It is not a second `axes` object: `ui/cli`'s inventory finds *the* axes object
   in this file by shape, and a file exporting two would hand every generated
   stub the wrong slot list. */
