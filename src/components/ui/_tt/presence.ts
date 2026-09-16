/* @tt-ui ui/core/react/presence.ts library=1.5.1 sha256=2f6c35b4bd06bc76b4a415db1b120b69176cdd64d22f2dfe7a4322daa1533ca1
 * Vendored verbatim; do not edit. `bun run ui sync <slug>` re-vendors it;
 * `bun run ui eject <part> --theme <slug>` makes it yours. */
"use client";

/**
 * Keeps a closing layer mounted for exactly as long as its exit takes, and
 * collapses that to nothing under reduced motion.
 *
 * Two themes wrote this independently — atrium's `useLayerPresence`
 * (`ui/overlay.tsx:101-123`) and cutroom's `useExitTransition`
 * (`ui/overlay.tsx:191-215`) — with the same body and different names, which is
 * the clearest possible signal that it belongs in a core. Atrium's name is kept
 * because it says what the value *is* rather than what it is for; a menu uses
 * it for a 150ms scale and a toast for a slide, and neither is a transition of
 * the layer as such.
 *
 * WHY IT EXISTS AT ALL. Every layer in the catalog renders as
 * `{open ? <surface/> : null}`, so React removes the node the instant `open`
 * goes false and there is nothing left for an exit frame to play on.
 *
 * *Rejected*, in both themes independently: keeping every layer mounted and
 * hidden with `display: none` + `transition-behavior: allow-discrete`, which
 * needs no JavaScript. It costs more than it saves — a permanently mounted date
 * grid and menu put forty focusable buttons per route into the document — and
 * cutroom names the harder version of the problem: its call sites render the
 * *contents* conditionally too, so an always-mounted dialog plays its close over
 * an empty card. Appetite ships the `display`/`allow-discrete` form and it works
 * there because its menu owns its own items; it does not generalise.
 *
 * ── THE REDUCED-MOTION RULE IS NOT A CSS RULE ─────────────────────────────
 * A theme's motion fence already disables the exit *animation* under
 * `prefers-reduced-motion`. The **inert hold is not CSS**: leave it in and a
 * reduced-motion reader gets a dead, un-dismissable layer for 150–250ms on
 * every close, with the focus return delayed by the same amount — and
 * `capture.ts`'s reduced-motion pass photographs entrances, so it would never
 * see it. So `closeMs` resolves to 0 here, the node unmounts synchronously, and
 * `useLayer`'s cleanup returns focus on the same tick. That pairing is what
 * `ui/conformance/` asserts and what `gate:ui-contract` drives per theme.
 *
 * ── THE HOLD IS SYNCHRONOUS, AND THAT IS THE WHOLE MODULE ─────────────────
 * The first version derived `present` as `open || closing` with `closing` set
 * from an effect. It read cleanly and it did not hold: on the render where
 * `open` goes false, `closing` is still false, so `present` is false, React
 * unmounts the subtree, and the effect then mounts a *second* subtree carrying
 * `data-state="closing"`. Three independent probes measured the same trace
 * (`-2ms removed state=open · +2ms added state=closing · -204ms removed`), and
 * the conformance suite polled `querySelector` and never saw it.
 *
 * A remounted node is not a held node. A CSS `transition` exit cannot play on
 * it (there is no previous computed style), anything stateful inside the layer
 * — a cart's scroll position in a sheet, an uncontrolled input, a playing
 * media element — is destroyed at the instant the close *begins*, and every
 * gate that waits for detachment resolves at the start of the exit instead of
 * its end.
 *
 * So presence is state, and it is adjusted **during render**: `setPresent(true)`
 * when a closed layer opens, and `setPresent(false)` during the closing render
 * when there is no exit to wait for. React's documented "adjusting state while
 * rendering" path re-runs this component before it commits, so no wrong DOM is
 * produced and the instant close stays on the same tick — which is what B5.2
 * means by "the node unmounts and focus returns with no timer in between".
 * `closing` is then derived (`present && !open`) rather than stored, so the two
 * can never disagree.
 *
 * `closeMs: 0` from a theme takes the same path, which is how foundry's
 * near-static dialog ("print does not move, it is placed") gets an instant
 * close with no special case anywhere.
 *
 * Zero durations of its own: the number is the recipe's (`LayerMotion`).
 */

import { useEffect, useState } from "react";
import { prefersReducedMotion } from "./reduced-motion";

export function useLayerPresence(
  open: boolean,
  closeMs: number,
): { present: boolean; closing: boolean } {
  const [present, setPresent] = useState(open);

  /* Opening: hold the node before this render produces markup, so the surface
     the layer's effects will reach for exists on the commit that mounted it. */
  if (open && !present) setPresent(true);

  const closing = present && !open;
  /* No exit to wait for — a theme's `closeMs: 0` (foundry's dialog: "print does
     not move, it is placed") or a reader who asked for no motion. Dropping the
     node here rather than from an effect keeps the unmount and `useLayer`'s
     focus return in the same tick (B5.2). */
  const instant = closing && (closeMs <= 0 || prefersReducedMotion());
  if (instant) setPresent(false);

  useEffect(() => {
    if (!closing || instant) return;
    const timer = window.setTimeout(() => setPresent(false), closeMs);
    /* Re-opening mid-exit clears the timer, so the node that was on its way out
       is the node that comes back — there is nothing to remount. */
    return () => window.clearTimeout(timer);
  }, [closing, instant, closeMs]);

  return { present, closing };
}
