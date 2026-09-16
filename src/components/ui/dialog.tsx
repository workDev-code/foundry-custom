/* Foundry's dialog. This file is Foundry's — edit it, rename its exports, delete it.
 * Behaviour and structure come from ./_tt/dialog (tt-ui 1.3.0, re-synced by
 * `bun run ui sync foundry`, never touched by hand); everything visible is
 * decided here, and this file is the whole of it.
 *
 * ── WHAT A FOUNDRY DIALOG IS ──────────────────────────────────────────────
 * A plate that left the page. It is drawn with three of the four things this
 * theme draws everything with — a 0.25rem near-square corner, one hairline, and
 * type doing the work. The fourth is the one shadow, and this plate does not
 * take it; the second section below is why. It arrives with no entrance at all:
 * `closeMs` is 0 because `ui.motion.close` is 0, and the theme's position since
 * 2.0.0 is that print is placed, not moved (AGENTS.md § Motion personality).
 * The 2026-08-22 transitions.dev audit walked twenty-seven recipes against
 * this theme and adopted none. A dialog that fades in is a dialog that ARRIVES,
 * and nothing in Foundry arrives.
 *
 * What that costs is worth naming: there is no motion cue for the layer opening,
 * so the cue has to be structural. It is — the veil takes the page down behind
 * a 78% ink wash, 88% of one in dark, the plate is the only thing left at full
 * contrast, and focus moves into it on the same tick. That is more legible than
 * a 150ms fade and it is identical for a reduced-motion reader, which is the
 * second reason for the zero.
 *
 * ── THE PLATE HAS NO SHADOW, AND THAT IS NOT AN OVERSIGHT ─────────────────
 * The first draft of this recipe put `shadow-sheet` on the panel — the theme's
 * one elevation, and a modal is the obvious second place for it after the
 * mobile menu. Driven and photographed, it does nothing at all: the shadow is a
 * dark ink at 8% and 14% and it is drawn **onto a 78% dark veil**, where it is
 * invisible at every opacity the theme would accept. A shadow nobody can see is
 * a class string that has to be maintained and a claim in a doc that is false.
 *
 * So the veil is the elevation. That is also the more Foundry answer — hairline,
 * not shadow (AGENTS.md § Border/elevation) — and it keeps the theme's own
 * sentence true: `shadow-sheet` has exactly one user, the mobile menu's panel,
 * and `ui/accordion-disclosure`'s nav recipe is where that user now lives.
 *
 * ── WHERE THE EDGE COLOUR LIVES ───────────────────────────────────────────
 * `panel` writes `border` and no colour; the colour is the `tone` axis's, both
 * values. Two border-colour utilities on one node would leave the winner to
 * Tailwind's own ordering rather than to us — appetite hit this and answered it
 * by giving up on the axis (`tone: { critical: "" }`). Splitting the width from
 * the colour keeps the axis doing real work: a destructive question is bounded
 * in the darker coral, the same edge `ui/field` puts on an invalid control, so
 * the two "this one is wrong" surfaces in the theme are drawn the same way.
 */
"use client";

import { X } from "lucide-react";
import { useRef, useState, type ComponentProps } from "react";
import { DialogRoot, DialogSpecimen as DialogSurface } from "./_tt/dialog";
import type { DialogRecipe } from "./_tt/dialog.axes";
import { Button, buttonClasses } from "./button";
import { ui } from "./ui.config";

const recipe = {
  /* The veil. Two registers, the same two the enquiry desk uses: at 375 the
     plate meets the two side edges and the bottom, because at 375 the plate is
     the page; from 640 it is centred with a 24px surround. */
  root: "fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6",
  scrim: "absolute inset-0 bg-[var(--scrim)]",
  /* The measure box: the width lands here, and so does the height ceiling. The
     column and `max-h-full` are what let `body` scroll inside the plate instead
     of the page scrolling behind a locked scrollbar. */
  surface: "relative flex max-h-full w-full flex-col",
  /* The card. `border` with no colour — see the header. */
  panel: "flex min-h-0 flex-col overflow-hidden rounded-themed border bg-card",
  /* A ruled band, like every other head in this theme. */
  header: "flex items-start justify-between gap-5 border-b border-border px-6 py-6 sm:px-8",
  titleGroup: "flex min-w-0 flex-col gap-2",
  title: "font-display type-d1 text-balance text-foreground",
  /* The printer's slug: what the reader is looking at, in twelve tracked mono
     capitals, exactly as it is set on every other head in the theme. */
  meta: "font-mono type-label text-muted-foreground",
  /* The sentence a screen reader hears on arrival, and the one a sighted reader
     reads first. It is the consequence, so it is set at reading size rather
     than as a caption. */
  description: "max-w-md type-body text-muted-foreground",
  body: "min-h-0 flex-1 overflow-y-auto px-6 py-6 type-body text-muted-foreground sm:px-8",
  /* The answer row sits on `--muted`, the same ground the enquiry desk stands
     on, so the plate's foot reads as a separate register rather than as more
     body. */
  footer: "flex flex-wrap items-center justify-end gap-3 border-t border-border bg-muted px-6 py-5 sm:px-8",
  /* The theme's own three measures rather than a ladder of round numbers.
     `max-w-md`, `max-w-xl` and `max-w-2xl` are the widths Foundry already sets
     most often across `src/` — 8, 11 and 20 uses — so a plate is never wider
     than something the reader has already read on the page it left. `md` is
     also the arithmetic: 36rem less the 32px gutters is 512px, where
     `type-body` at 16px lands the 65-character line the rest of the theme sets.

     The top step was `max-w-3xl` until this pass, which made three of fifteen
     slots byte-identical with appetite's and with switchyard's. That is legal —
     `gate:recipe-distance` fails identity, and three slots is not it — and it
     was still a width nobody here had chosen: 48rem is the *container's* prose
     width, and a plate as wide as the page it left is not a plate. */
  size: { sm: "max-w-md", md: "max-w-xl", lg: "max-w-2xl" },
  tone: { neutral: "border-border", critical: "border-accent-foreground" },
  closeMs: ui.motion.close,
} satisfies DialogRecipe;

export type DialogProps = Omit<
  ComponentProps<typeof DialogRoot>,
  "recipe" | "host" | "scope" | "labels" | "actions"
>;

/**
 * The close control is passed in rather than drawn by the skeleton, because it
 * is this theme's button with this theme's word in it — and the word is set the
 * way Foundry sets every other one, as a mono slug beside its glyph. The site
 * header's menu control is the same pair, and that is the point: a reader who
 * has met one has met the other.
 */
export function Dialog(props: DialogProps) {
  return (
    <DialogRoot
      {...props}
      recipe={recipe}
      host={ui.layerHost}
      scope={ui.scope}
      labels={{ dismiss: "Close without answering" }}
      actions={
        <Button
          variant="ghost"
          size="sm"
          className="-mr-2 -mt-1 shrink-0"
          onClick={props.onClose}
        >
          <X className="size-4" strokeWidth={1.5} aria-hidden="true" />
          <span className="font-mono type-label">Close</span>
        </Button>
      }
    />
  );
}

export type DialogSpecimenProps = Omit<
  ComponentProps<typeof DialogSurface>,
  "recipe" | "actions"
>;

/**
 * The same plate with no layer around it — what the camera photographs.
 *
 * It draws the close control, and until this pass it did not. The argument for
 * leaving it out was that a control which does nothing when it is pressed is
 * the inert affordance this theme has none of. The argument against is stronger:
 * a specimen is a photograph, this one is what the marketplace, the buyer and
 * `gate:frame-distance` read as "Foundry's dialog", and a photograph missing a
 * node of the anatomy is a photograph of a component we do not ship.
 *
 * So it is DRAWN rather than mounted: a span carrying the live control's own
 * classes through `buttonClasses`, `aria-hidden`, and no pointer events. The
 * pane is a picture of the affordance instead of an affordance that fails —
 * which is the same answer the disclosure's pinned specimen gives, one frame
 * down the page.
 */
export function DialogSpecimen(props: DialogSpecimenProps) {
  return (
    <DialogSurface
      {...props}
      recipe={recipe}
      actions={
        <span
          aria-hidden="true"
          className={buttonClasses(
            "ghost",
            "sm",
            "pointer-events-none -mr-2 -mt-1 shrink-0",
          )}
        >
          <X className="size-4" strokeWidth={1.5} />
          <span className="font-mono type-label">Close</span>
        </span>
      }
    />
  );
}

/**
 * The `live` pane on `/components`: a real trigger and the real layer, because
 * a specimen surface has nothing to open and `gate:ui-contract` has nothing to
 * click. It lives in this file rather than on the page because the page is a
 * server component and this one is already the client boundary.
 *
 * `data-part="dialog-trigger"` is written here rather than by the skeleton: a
 * dialog's trigger belongs to its call site, which is why the gate looks for
 * the suffix rather than for a component. `aria-controls` can be pointed at a
 * real id since tt-ui 1.2.1 gave `DialogRoot` an `id` prop; before that the
 * surface's id was minted inside the part and reachable by nobody, and
 * appetite's live pane records the gap at `src/app/components.tsx:334`.
 *
 * The question is the studio's, not the enquiry desk's. A styleguide that
 * photographs the same sentence the product does teaches a buyer that the part
 * has one use.
 */
const LIVE_SURFACE = "foundry-dialog-live";

export function DialogLive() {
  const trigger = useRef<HTMLButtonElement>(null);
  const keep = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        ref={trigger}
        variant="secondary"
        data-part="dialog-trigger"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={LIVE_SURFACE}
        onClick={() => setOpen(true)}
      >
        Release the November slot
      </Button>
      <Dialog
        id={LIVE_SURFACE}
        open={open}
        onClose={() => setOpen(false)}
        triggerRef={trigger}
        initialFocus={keep}
        role="alertdialog"
        tone="critical"
        size="sm"
        title="Release the November slot?"
        meta="Two slots held"
        description="It goes back on the board tonight, and the studio holding it is told by email."
        footer={
          <>
            <Button
              variant="ghost"
              className="text-accent-foreground"
              onClick={() => setOpen(false)}
            >
              Release it
            </Button>
            <Button ref={keep} onClick={() => setOpen(false)}>
              Keep it held
            </Button>
          </>
        }
      />
    </>
  );
}
