/* @tt-ui ui/parts/dialog/react/dialog.tsx library=1.5.1 sha256=6e53a965ac2ddabdd5591f8263cba514cee3f6f8bc1b7758172c41f74aa4bf62
 * Vendored verbatim; do not edit. `bun run ui sync <slug>` re-vendors it;
 * `bun run ui eject <part> --theme <slug>` makes it yours. */
"use client";

/**
 * `dialog` — the modal layer's DOM and ARIA graph, and nothing a buyer sees.
 *
 * Every `className` in this file comes from `recipe`. There is no fallback
 * string anywhere in it, and there is no visual utility outside the ~20-entry
 * structural allow-list (library.md §1.2). A theme that has not designed its
 * dialog renders unstyled DOM, which is loud; a library that shipped a default
 * skin would render generic DOM, which is invisible, and invisible is how P-6
 * and P-7 happened.
 *
 * ── FOUR EXPORTS, TWO PAIRS (PATTERNS.md P12) ─────────────────────────────
 * `DialogFrame` / `DialogFrameSpecimen` are the **layer**: veil, scrim, and the
 * measure box that carries the width and holds the ARIA. Their children are
 * arbitrary. `DialogRoot` / `DialogSpecimen` are the **anatomy**: the frame with
 * the standard header / description / body / footer panel inside it.
 *
 * The split is what the catalog's four dashboards proved necessary. cutroom's
 * modal is a bare container with a command palette inside it
 * (`ui/overlay.tsx:150` and `ui/command-palette.tsx:262` — an `sr-only` `<h2>`
 * and a panel that is not a dialog's header/body/footer at all); atrium,
 * switchyard and appetite each mount a titled panel. One skeleton with an
 * `everything is optional` prop list serves neither well: the bare modal would
 * still render a header node it does not want, and the standard dialog would
 * lose the anatomy the type currently guarantees. Two components, one geometry.
 *
 * ── THREE NODES, NOT TWO ──────────────────────────────────────────────────
 * `root` (the fixed veil) → `surface` (the measure box: width, entrance,
 * `role`, the focus ref) → `panel` (the card: ground, edge, elevation). Every
 * one of the four references ships exactly this and the library shipped two:
 * atrium `ui/dialog.tsx:151-166` (`atrium-modal … max-w-md` around
 * `DialogSurface`), switchyard `ui/dialog.tsx:88-98` (`switchyard-overlay-panel
 * … max-w-xl` around `DialogPanel`), cutroom `ui/overlay.tsx:170-181` (the
 * measure box carrying `max-w-md` and the rise keyframe around its card),
 * appetite `ui/dialog.tsx:56-70` (a scroll positioner around the panel).
 *
 * Collapsing the two onto one node is what blocked cutroom's adoption: `size`
 * landed on the card, so `DialogSpecimen` — the card with no layer around it —
 * inherited `max-w-md` and photographed ~26px narrower than the theme's own
 * specimen (`themes/cutroom/AGENTS.md § Component library`). **`size` is the
 * measure box's**, and a specimen renders the measure box without it.
 *
 * ── THE HOOK ORDER IS THE PATTERN (PATTERNS.md P8) ────────────────────────
 * presence (how long it stays) → layer (what it does) → host (where it goes),
 * all three above the `if (!present) return null`, because hooks are
 * unconditional and `present` is what gates the markup.
 *
 * ── A MODAL'S VEIL PRESS IS THE SCRIM'S OWN CLICK ─────────────────────────
 * `useLayer` defaults `closeOnOutside` to `!modal` (B4.1) and the scrim is a
 * real `<button>` with `onClick={onClose}`, so a modal built on this frame
 * dismisses on a veil press *through the scrim* and not through the outside-
 * press path. A theme whose own veil was `role="presentation"` with the
 * dismissal wired to an outside-press handler (cutroom `ui/overlay.tsx:158`)
 * therefore keeps the behaviour on the swap without passing `closeOnOutside`,
 * which is the one thing that would have changed silently.
 *
 * ── WHAT THIS FILE DELIBERATELY DOES NOT OWN ──────────────────────────────
 * The close control. §1.6 passes it in as `actions` and renders it bare, with
 * no slot and no wrapper: it is the theme's own `Button`, carrying the theme's
 * icon and the theme's word, and a skeleton that drew its own X would be
 * shipping an icon choice to fourteen themes. The scrim *is* drawn here,
 * because a scrim is a dismissal target rather than a control the theme
 * composes — a `<button>` so a pointer dismissal has a real name, `tabIndex={-1}`
 * because a keyboard user has Escape and a second tab stop that means "close"
 * is noise (atrium `ui/dialog.tsx:143-147`; switchyard draws it `aria-hidden`
 * and puts dismissal on the outside-press handler, which is the same behaviour
 * with a worse pointer target).
 *
 * ── THE HEADER HAS THREE CHILDREN, AND THE FIRST IS NEW AT 1.2.0 ─────────
 * `{leading}` `titleGroup` `{actions}`. `leading` is the node a theme draws in
 * front of the title — cutroom's tone-coloured circular badge
 * (`ui/overlay.tsx:110`, a `size-10 rounded-full` span whose ground comes from
 * the dialog's own axis). It is rendered **bare**, exactly like `actions`: no
 * slot and no wrapper, because it is the theme's own composed node carrying the
 * theme's icon and the theme's colour, and a wrapper here would be a box the
 * recipe then has to un-draw.
 *
 * Until 1.2.0 the answer was to pass the badge *inside* `actions` with
 * `order-first` on it, and that is two things wrong. The DOM order stops
 * agreeing with the reading order, so the badge is announced after the title it
 * introduces; and every reference's header is `justify-between`
 * (atrium `ui/dialog.tsx:70`, appetite `ui/dialog.tsx:115`, switchyard
 * `ui/dialog.tsx:35`), which with the badge and the close control sharing one
 * insertion point can no longer put the title column between them. Structure
 * expressed as an appearance utility is a slot that has not been named yet.
 *
 * A theme with no badge passes nothing and no node is drawn — which is three of
 * the four references, and the header is then the two children it has always
 * had.
 *
 * ── WHERE `description` SITS, AND WHY IT IS IN THE TITLE COLUMN ───────────
 * Inside `titleGroup`, after `meta`. For one build it was a sibling between the
 * header and the body, which is a shape none of the four references ships:
 * appetite puts it in the title column under the `<h2>`
 * (`ui/dialog.tsx:122-131`), cutroom does the same beside its icon badge
 * (`ui/overlay.tsx:123-125`), switchyard puts it at the top of the body
 * container (`ui/dialog.tsx:47-49`), atrium has no description at all. Two of
 * the three that have one put it in the title column, and the sibling position
 * is reachable from no recipe: on appetite's dialog the sentence fell below the
 * header's bottom border and ran under the close control, which is the one
 * visible change a straight swap made. A parent is structure, not appearance,
 * so it is decided here rather than made an option. A theme that wants it in
 * the body passes the sentence as the first child and names it with
 * `describedBy`, which **`DialogRoot` takes as of 1.2.1**. Until then only
 * `DialogFrame` did, and the paragraph above described an escape hatch that a
 * theme composing the standard anatomy could not reach without dropping to the
 * frame and re-writing the panel: switchyard's description moved from the top of
 * its body into the title column on the swap, which was the one buyer-visible
 * change the adoption made and the one this file had claimed was optional.
 *
 * ── THE BODY IS DRAWN ONLY WHEN THERE IS A BODY (1.2.0) ──────────────────
 * `meta`, `description` and `footer` have always been conditional on their own
 * prop; `body` was the one node in this panel rendered whether or not it had
 * anything in it, and a theme with no children got `recipe.body`'s padding as a
 * band of dead space between the header and the footer. The recorded answer was
 * `body: "… empty:hidden"` — a class the theme writes to un-draw a node the
 * skeleton drew, which every theme has to remember and no gate can check.
 *
 * Two of the four references already condition it (appetite
 * `ui/dialog.tsx:133`, cutroom `ui/overlay.tsx:129`) and the other two always
 * pass children, so nothing in the catalog wants the empty node. `PATTERNS.md`
 * P1 shipped the other way at 1.1.0 and is corrected there rather than left to
 * disagree with the file it describes.
 *
 * ── data-state ON THE SPECIMEN ────────────────────────────────────────────
 * The live surface carries `data-state="open" | "closing"`; the specimen
 * carries none. A specimen is not in a lifecycle, and the attribute is what a
 * theme keys its entrance keyframe off — atrium's `atrium-modal` class animates
 * on mount, which on `/components` would mean the styleguide's dialog animating
 * itself in on every page load and every re-capture. `[data-state="open"]` is
 * the selector that makes the same recipe string safe in both panes.
 */

import { Children, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";

import { useLayerIds } from "./ids";
import { useLayer } from "./layer";
import { useLayerHost, type LayerHost } from "./host";
import { useLayerPresence } from "./presence";
import { cx } from "./recipe";
import type { DialogRecipe, DialogSize, DialogTone } from "./dialog.axes";

/** The library ships no copy. Every word a reader meets arrives here. */
export interface DialogLabels {
  /** The scrim's accessible name — what pressing it does. */
  dismiss: string;
}

/**
 * What `DialogFrame` alone needs, which is the subset every layer-owning
 * recipe already carries. It is written out rather than derived from a second
 * `axes` object because `ui/cli`'s inventory reads *the* axes object out of a
 * part's `axes.ts` and a file exporting two would hand it the wrong one.
 * `DialogRecipe` and `CommandPaletteRecipe` both satisfy it structurally, which
 * is the whole of what the frame asks of a composing part.
 */
export interface DialogFrameRecipe {
  /** The fixed veil: where the surface sits in the viewport. */
  root: string;
  /** The ink over the page. */
  scrim: string;
  /** The measure box: the width the composing part's `size` axis modifies. */
  surface: string;
  /** How long the closing node stays mounted for its exit. 0 = no exit. */
  closeMs: number;
}

/** The naming a surface owes, whichever composition it is in. */
interface SurfaceNaming {
  /** `alertdialog` for a confirmation (B6.3). `dialog` otherwise. */
  role?: "dialog" | "alertdialog";
  /** The id of the node that names the surface — a visible title. */
  labelledBy?: string;
  /** A name where there is no visible title (a command palette has none). */
  label?: string;
  /** The id of the sentence a screen reader hears on arrival. */
  describedBy?: string;
  /**
   * The `data-part` prefix, so a composing part keeps its own graph:
   * `command-palette` renders `command-palette` / `-scrim` / `-surface`, not a
   * dialog's. Named rather than inferred because `gate:ui-contract` and the
   * vanilla twin both bind to these strings.
   */
  part?: string;
}

export interface DialogFrameProps extends SurfaceNaming {
  open: boolean;
  onClose: () => void;
  /** Focus returns here, and a press on it is not an outside press. */
  triggerRef?: RefObject<HTMLElement | null>;
  /** Focus this on open instead of the first focusable inside the surface. */
  initialFocus?: RefObject<HTMLElement | null>;
  /** A layer that does not own the viewport passes `false`. Every modal in the
   *  canon that uses this frame is one, so it defaults to true. */
  modal?: boolean;
  /** B4.1's default is `!modal`; a frame passes the caller's answer through. */
  closeOnOutside?: boolean;
  /** The theme's portal policy, from its `ui.config.ts`. */
  host: LayerHost;
  /** The theme's token scope, e.g. `.tt-foundry`. */
  scope: string;
  labels: DialogLabels;
  recipe: DialogFrameRecipe;
  /**
   * The composing part's own `size` axis, resolved — the class that makes this
   * box a measure. The frame declares no axis of its own: `dialog` has three
   * widths and `command-palette` has one, and an axis here would oblige both.
   */
  measure?: string;
  /** The `data-size` value, for a theme keying anything off the width. */
  size?: string;
  /** The surface's own id — B6.1's `aria-controls` target. */
  id?: string;
  children: ReactNode;
}

/**
 * Veil, scrim, measure box. What is inside it is the caller's.
 *
 * This is the whole of the layer: `useLayer` owns the surface ref and returns
 * it (P8 — a ref passed *in* is a ref a call site can pass wrongly), so the
 * node that traps focus, returns it and answers an outside press is the one
 * this component renders, and a composing part cannot accidentally put it
 * somewhere else.
 */
export function DialogFrame({
  open,
  onClose,
  triggerRef,
  initialFocus,
  modal = true,
  closeOnOutside,
  host,
  scope,
  labels,
  recipe,
  measure,
  size,
  id,
  role = "dialog",
  labelledBy,
  label,
  describedBy,
  part = "dialog",
  children,
}: DialogFrameProps) {
  const { present, closing } = useLayerPresence(open, recipe.closeMs);
  const surfaceRef = useLayer({ open, onClose, modal, closeOnOutside, triggerRef, initialFocus });
  const target = useLayerHost(host, triggerRef, scope, open);

  if (!present) return null;

  const state = closing ? "closing" : "open";
  const tree = (
    <div
      data-part={part}
      data-state={state}
      data-size={size}
      role="presentation"
      /* A layer on its way out is decoration: focus has already left it, and a
         Tab during the exit must not land in something that is leaving. */
      inert={closing || undefined}
      className={recipe.root}
    >
      <button
        type="button"
        tabIndex={-1}
        data-part={`${part}-scrim`}
        data-state={state}
        aria-label={labels.dismiss}
        onClick={onClose}
        className={recipe.scrim}
      />
      <div
        ref={surfaceRef}
        id={id}
        role={role}
        aria-modal={modal ? "true" : undefined}
        aria-labelledby={labelledBy}
        aria-label={labelledBy ? undefined : label}
        aria-describedby={describedBy}
        /* Every surface is a focus parking space: a trapped layer with nothing
           focusable inside it must not leak Tab to the page behind (B2.1, B2.6). */
        tabIndex={-1}
        data-part={`${part}-surface`}
        data-state={state}
        data-size={size}
        className={cx(recipe.surface, measure)}
      >
        {children}
      </div>
    </div>
  );

  /* `null` from `useLayerHost` means render in place — which is why the core
     returns an element and this file, not the core, imports `react-dom`. */
  return target ? createPortal(tree, target) : tree;
}

export interface DialogFrameSpecimenProps extends SurfaceNaming {
  /** Only the measure box's own classes: a specimen has no layer and no width. */
  recipe: Pick<DialogFrameRecipe, "surface">;
  id?: string;
  /**
   * The width this specimen stands for. It is written to `data-size` and the
   * class is **not** applied: the pane states which size it is a picture of,
   * and the frame around it on `/components` decides how wide the picture is.
   */
  size?: string;
  children: ReactNode;
}

/**
 * The measure box with no layer around it, and **no `measure` class** — which
 * is the fix for the one thing that blocked adoption: a specimen photographed
 * at `max-w-md` is a specimen of the layer, not of the surface.
 *
 * It drops `aria-modal` deliberately. The page behind a specimen is not inert
 * and saying otherwise would be a lie told to assistive technology on every
 * styleguide load (appetite `ui/dialog.tsx:106` reached the same conclusion
 * with its `modal` prop).
 */
export function DialogFrameSpecimen({
  recipe,
  id,
  size,
  role = "dialog",
  labelledBy,
  label,
  describedBy,
  part = "dialog",
  children,
}: DialogFrameSpecimenProps) {
  return (
    <div
      id={id}
      role={role}
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : label}
      aria-describedby={describedBy}
      data-part={`${part}-surface`}
      data-size={size}
      className={recipe.surface}
    >
      {children}
    </div>
  );
}

/**
 * Whether `children` is anything at all — which neither obvious test answers.
 *
 * `children ? …` is what shipped at 1.2.0 with the conditional body, and it is
 * wrong for the shape most likely to have an empty body: a run of conditionals,
 * `{a && <X/>}{b && <Y/>}`, arrives as an **array**, and an array of two
 * `false`s is truthy. The band the change set out to remove came back for
 * exactly those call sites.
 *
 * `Children.toArray(children).length > 0` fixes that half — it drops `null`,
 * `undefined` and booleans — and breaks the other one, because it *keeps* `""`
 * and `0` as text nodes. `0` is right (a body reading "0" is a body); `""` is a
 * theme passing nothing and getting a padded band for it. So: both, with the
 * empty string filtered out, which is the only value the two tests disagree
 * about in a direction nobody wants.
 *
 * Exported because `confirm-dialog` composes this part and asks the same
 * question about the same node.
 */
export function hasContent(children: ReactNode): boolean {
  return Children.toArray(children).some((child) => child !== "");
}

/* ── the standard anatomy ──────────────────────────────────────────────── */

export interface DialogSurfaceProps {
  title: ReactNode;
  /** The quiet line under the title: a record id, a count, a status. */
  meta?: ReactNode;
  /**
   * One sentence, and the `aria-describedby` target. A confirmation's
   * consequence goes here rather than in `children`, so it is part of the
   * accessible description instead of a band only a sighted reader meets.
   */
  description?: ReactNode;
  /**
   * The node in front of the title — a tone-coloured badge, a status glyph.
   * Rendered bare as the header's first child, like `actions` and for the same
   * reason: it is the theme's own node, with the theme's icon and the theme's
   * colour. Nothing is drawn when it is absent.
   */
  leading?: ReactNode;
  /** The header's own controls — the theme's close button lives here. */
  actions?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
  size?: DialogSize;
  tone?: DialogTone;
  /** `alertdialog` for a confirmation (B6.3). `dialog` otherwise. */
  role?: "dialog" | "alertdialog";
  /**
   * The id of the sentence the surface is described by, when it is a node the
   * theme drew in the body rather than the `description` above. It overrides
   * the derived id, and it is on the **surface** props rather than only on the
   * root's so that a specimen names the same node its live twin does.
   *
   * This paragraph is the one the file's header promised for three minors and
   * only `DialogFrame` could keep: a theme wanting the sentence at the top of
   * its body had to drop to the frame and re-write the panel, so switchyard's
   * description moved into the title column on the swap instead.
   */
  describedBy?: string;
  recipe: DialogRecipe;
}

export interface DialogRootProps extends DialogSurfaceProps {
  open: boolean;
  onClose: () => void;
  /** Focus returns here, and a press on it is not an outside press. */
  triggerRef?: RefObject<HTMLElement | null>;
  /** Focus this on open instead of the first focusable inside the surface. */
  initialFocus?: RefObject<HTMLElement | null>;
  /**
   * The three props below are `DialogFrame`'s, forwarded. For three minors this
   * component took *less* than the frame it renders, and each gap was reported
   * by a different theme before anyone noticed they were the same gap:
   * `DialogRootProps` is what a theme's wrapper `Omit`s from, and a prop nobody
   * can see is a prop nobody passes.
   */
  /** A layer that does not own the viewport passes `false`. */
  modal?: boolean;
  /** B4.1's default is `!modal`. */
  closeOnOutside?: boolean;
  /**
   * The surface's own id — B6.1's `aria-controls` target. A trigger can carry
   * `aria-expanded` on its own; it cannot invent the id of a node it does not
   * render, and the one minted here was reachable by nobody. Absent, the
   * internal id is used and the surface is still named.
   */
  id?: string;
  /** The theme's portal policy, from its `ui.config.ts`. */
  host: LayerHost;
  /** The theme's token scope, e.g. `.tt-foundry`. */
  scope: string;
  labels: DialogLabels;
}

export function DialogRoot({
  open,
  onClose,
  triggerRef,
  initialFocus,
  describedBy,
  modal,
  closeOnOutside,
  id,
  host,
  scope,
  labels,
  recipe,
  size = "md",
  tone = "neutral",
  role = "dialog",
  ...panel
}: DialogRootProps) {
  const ids = useLayerIds("dialog");

  return (
    <DialogFrame
      open={open}
      onClose={onClose}
      triggerRef={triggerRef}
      initialFocus={initialFocus}
      modal={modal}
      closeOnOutside={closeOnOutside}
      host={host}
      scope={scope}
      labels={labels}
      recipe={recipe}
      measure={recipe.size[size]}
      size={size}
      id={id ?? ids.surfaceId}
      role={role}
      labelledBy={ids.titleId}
      /* The caller's id wins: it names a sentence this component did not draw,
         and the derived one names the header's `description` node, which a
         theme passing `describedBy` has by definition not used. */
      describedBy={describedBy ?? (panel.description ? ids.descriptionId : undefined)}
    >
      <Panel
        {...panel}
        titleId={ids.titleId}
        descriptionId={ids.descriptionId}
        tone={tone}
        recipe={recipe}
      />
    </DialogFrame>
  );
}

/**
 * The panel with no layer around it: what the camera photographs, and the only
 * pane in a `/components` frame that has markup before anyone clicks.
 */
export function DialogSpecimen({
  role = "dialog",
  size = "md",
  tone = "neutral",
  describedBy,
  recipe,
  ...panel
}: DialogSurfaceProps) {
  const ids = useLayerIds("dialog-specimen");
  return (
    <DialogFrameSpecimen
      recipe={recipe}
      id={ids.surfaceId}
      size={size}
      role={role}
      labelledBy={ids.titleId}
      describedBy={describedBy ?? (panel.description ? ids.descriptionId : undefined)}
    >
      <Panel
        {...panel}
        titleId={ids.titleId}
        descriptionId={ids.descriptionId}
        tone={tone}
        recipe={recipe}
      />
    </DialogFrameSpecimen>
  );
}

/* ── the shared body ───────────────────────────────────────────────────── */

interface PanelProps extends Omit<DialogSurfaceProps, "size" | "role" | "tone" | "describedBy"> {
  titleId: string;
  descriptionId: string;
  tone: DialogTone;
}

/**
 * The card: ground, edge, elevation, and the anatomy. It is one node inside the
 * measure box rather than the measure box itself, because `overflow-hidden` on
 * a rounded card and a width the layer sets are two different jobs, and all
 * four references separate them.
 */
function Panel({
  titleId,
  descriptionId,
  tone,
  title,
  meta,
  description,
  leading,
  actions,
  footer,
  children,
  recipe,
}: PanelProps) {
  return (
    <div
      data-part="dialog-panel"
      data-tone={tone}
      className={cx(recipe.panel, recipe.tone[tone])}
    >
      <div data-part="dialog-header" className={recipe.header}>
        {/* Bare, like `actions`, and before the title column rather than after
            it — see the header. A theme with no badge passes nothing. */}
        {leading}
        <div data-part="dialog-title-group" className={recipe.titleGroup}>
          <h2 id={titleId} data-part="dialog-title" className={recipe.title}>
            {title}
          </h2>
          {meta ? (
            <p data-part="dialog-meta" className={recipe.meta}>
              {meta}
            </p>
          ) : null}
          {/* Inside the title column, under the title and the meta line — see
              the header. Its id is `aria-describedby`'s target either way; what
              moved is which box it is in. */}
          {description ? (
            <p id={descriptionId} data-part="dialog-description" className={recipe.description}>
              {description}
            </p>
          ) : null}
        </div>
        {actions}
      </div>
      {/* Conditional, like `meta`, `description` and `footer`: a dialog with no
          body draws no body, rather than drawing one the recipe has to hide.

          `hasContent`, not a truthiness test on `children` — see its own
          comment. */}
      {hasContent(children) ? (
        <div data-part="dialog-body" className={recipe.body}>
          {children}
        </div>
      ) : null}
      {footer ? (
        <div data-part="dialog-footer" className={recipe.footer}>
          {footer}
        </div>
      ) : null}
    </div>
  );
}
