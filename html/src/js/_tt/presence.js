/* @tt-ui ui/core/vanilla/presence.js library=1.5.1 sha256=39946d9570894b615b5ae73864bc2e7958698128e822085aef2b6197ba4707bb
 * Vendored verbatim; do not edit. `bun run ui sync <slug>` re-vendors it;
 * `bun run ui eject <part> --theme <slug>` makes it yours. */
/**
 * Keeps a closing layer in the document for exactly as long as its exit takes,
 * and collapses that to nothing under reduced motion — the twin of
 * `ui/core/react/presence.ts`.
 *
 * The React module holds a node React would otherwise **unmount**. This edition
 * has no reconciler and nothing unmounts: the surface is in the server HTML and
 * the theme's CSS decides what `[data-state]` looks like. So the same rule
 * lands on the same three attributes and one of them is different in kind:
 *
 *   - `data-state="open"` while the layer is up,
 *   - `data-state="closing"` while it leaves, held for `closeMs`,
 *   - `data-state="closed"` and `hidden` when the hold is up.
 *
 * The third word is a word and not an absence. § Data-attribute conventions
 * names all three (`open | closing | closed`, with `rest` as the spelling that
 * is gone), and the first version of this module removed the attribute instead
 * — so a theme keying `[data-state="closed"]` off a dialog got nothing in the
 * HTML edition while the React skeleton, which unmounts, never raised the
 * question and `accordion-disclosure.js` wrote the word for the same contract
 * line. Driving the foundry contact dialog through Escape read back "(none)".
 *
 * That is atrium's `closeAfter` (`themes/atrium/html/src/js/main.js:102-118`)
 * generalised. Atrium's is the only edition in the catalog that holds an exit
 * at all — appetite's dialog flips `data-open` and lets a CSS
 * `transition-behavior: allow-discrete` rule do it, which works for appetite's
 * one dialog and does not generalise (its own React header says why the
 * always-mounted form was rejected).
 *
 * ── THE REDUCED-MOTION RULE IS NOT A CSS RULE ─────────────────────────────
 * A theme's motion fence already disables the exit *animation* under
 * `prefers-reduced-motion`. The **inert hold is not CSS**: leave it in and a
 * reduced-motion reader gets a dead, un-dismissable layer for 150–250ms on
 * every close, with the focus return delayed by the same amount. So `closeMs`
 * resolves to 0 here and the node is hidden on the same tick (B5.2). Atrium's
 * edition reads the preference itself and gets this right; nothing else does.
 *
 * `closeMs: 0` from a theme takes the same path. A theme is entitled to no exit
 * at all (foundry's dialog: "print does not move, it is placed").
 *
 * ── `inert` WHILE IT LEAVES ───────────────────────────────────────────────
 * B5.4: a closing layer is decoration for the duration of its exit. `inert`
 * takes it out of the tab order and out of the accessibility tree in one
 * attribute, so a Tab during the close cannot land in something on its way out
 * and a screen reader does not read a card that is already gone.
 *
 * ── `parts` ───────────────────────────────────────────────────────────────
 * A dialog is two animated boxes, not one: the scrim fades and the panel moves,
 * and only the container is what `hidden` toggles. Atrium marks both
 * (`main.js:96-99` — `PARTS`) and had to, or the exit went unplayed. The
 * selector is the theme's and arrives as an option; the module holds no class
 * name and no duration of its own.
 *
 * ── `mirror` ──────────────────────────────────────────────────────────────
 * An anchored part is two nodes with one lifecycle: `presence` holds the
 * *surface*, and the wrapper the trigger sits in carries the same word so a
 * theme can key the trigger's own open treatment off one attribute. `popover`,
 * `tooltip` and `dropdown-menu` each wrote those three attributes by hand at
 * three moments, with an ordering rule — `closing` **before** `exit()`, so that
 * reduced motion's synchronous `finish()` wins — that each copy had to get
 * right independently. That is the core's own second-caller rule pointing here:
 * the node is an option, the order is this module's, and the three copies are
 * gone.
 *
 * Zero durations. `closeMs` is the recipe's number, handed in by the theme's
 * `main.js` or read off a `data-close-ms` attribute the template wrote.
 */

import { prefersReducedMotion } from "./reduced-motion.js";

/**
 * @param {Element} element  the node that is hidden — the layer's outermost box.
 * @param {object} [options]
 * @param {number} [options.closeMs]   how long the exit takes. 0 = no exit.
 *        Omit it and the element's own `data-close-ms` is read; omit both and
 *        it is 0, because a library that guessed a duration would be making a
 *        motion decision for fourteen themes.
 * @param {string} [options.parts]     selector for descendants that also carry
 *        `data-state` (a scrim and a panel animate separately).
 * @param {Element} [options.mirror]   a node **outside** the element that
 *        carries the same `open`/`closing`/`closed` word — an anchored part's
 *        wrapper, where the trigger lives. Written in the same call order, so a
 *        reduced-motion close reads `closed` and never rests on `closing`.
 * @param {(present: boolean) => void} [options.onChange]  fired when the node
 *        becomes present and when it has finished leaving.
 * @returns {{ enter: () => void, exit: () => void, isPresent: () => boolean,
 *             isClosing: () => boolean, destroy: () => void }}
 */
export function mountPresence(element, options = {}) {
  if (!element) throw new Error("mountPresence: an element is required");
  /* `Number(null)` is 0 and so is `Number("")`, so the attribute is read as a
     string first: "absent" and "written as zero" are the same answer here, but
     a garbled value must not silently become an instant close. */
  const declared = element.getAttribute("data-close-ms");
  const parsed = declared === null ? 0 : Number(declared);
  const closeMs = options.closeMs ?? (Number.isFinite(parsed) ? parsed : 0);
  const { parts, mirror, onChange } = options;

  let timer = 0;
  let present = !element.hidden;
  let closing = false;

  const marks = () => [
    element,
    ...(parts ? element.querySelectorAll(parts) : []),
    ...(mirror ? [mirror] : []),
  ];

  function state(value) {
    for (const node of marks()) {
      if (value === null) node.removeAttribute("data-state");
      else node.setAttribute("data-state", value);
    }
  }

  function finish() {
    element.hidden = true;
    element.inert = false;
    closing = false;
    present = false;
    /* The word, not the absence — see the header. `hidden` is what takes the
       node off the page; `closed` is what a theme's CSS can select. */
    state("closed");
    onChange?.(false);
  }

  /* Every mark starts carrying the word the served markup implies.
     `hidden` is the template's statement about what is on screen before any
     script runs (B9.1), so it is read rather than forced: a surface a template
     forgot to mark `hidden` is a layer that is visibly always open, and that
     should read `open` here rather than be quietly contradicted.

     Seeded because `closed` is a **word**, not an absence: a dialog sitting at
     rest with no `data-state` at all is a node a theme's `[data-state="closed"]`
     rule cannot select, which is the same gap `finish()` used to leave and is
     how it was found — the foundry contact dialog read "(none)" until the first
     time it had been opened. */
  state(present ? "open" : "closed");

  return {
    /**
     * Show it. A node caught mid-exit comes **back**: the timer is cleared, the
     * `closing` state is removed and then `open` is set, in that order — an
     * entrance keyframe needs the node to arrive without the finished state on
     * it, and `@starting-style` gets nothing to animate from otherwise.
     */
    enter() {
      window.clearTimeout(timer);
      closing = false;
      state(null);
      element.inert = false;
      element.hidden = false;
      present = true;
      state("open");
      onChange?.(true);
    },

    /**
     * Start the exit. Idempotent: a second call while the node is already
     * leaving is a no-op rather than a second timer racing the first — which is
     * what a dismiss control pressed twice, and an auto-dismiss timer firing
     * during a hand dismissal, both are.
     */
    exit() {
      if (!present || closing) return;
      /* B5.2: the theme's CSS drops the animation under reduce; the inert wait
         is not CSS and has to be dropped here. Same path for `closeMs: 0`.
         `finish()` writes `closed` over every mark, which is why the three
         parts that used to own a `mirror` had to write `closing` *before*
         calling this and why that order is now inside the module. */
      if (closeMs <= 0 || prefersReducedMotion()) {
        finish();
        return;
      }
      closing = true;
      state("closing");
      element.inert = true;
      timer = window.setTimeout(finish, closeMs);
    },

    isPresent: () => present,
    isClosing: () => closing,
    destroy() {
      window.clearTimeout(timer);
    },
  };
}
