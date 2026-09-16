/* @tt-ui ui/core/vanilla/focusables.js library=1.5.1 sha256=72636bfa8403fffaa5442343628cdb0fdd62756059546033615257793b2404fc
 * Vendored verbatim; do not edit. `bun run ui sync <slug>` re-vendors it;
 * `bun run ui eject <part> --theme <slug>` makes it yours. */
/**
 * What counts as focusable — the vanilla twin of `ui/core/react/focusables.ts`.
 *
 * A **transliteration, not a port**. The React module has no React in it (its
 * own header says so), so the selector, the visibility test and `focusInto`
 * arrive here as the same three exports with the same bodies. That is the point
 * of the pure tier: `ui/CONTRACT.md § B2.7` is one sentence and two editions
 * cannot disagree about it if the code is the same code.
 *
 * The two settled disagreements the React header records are settled the same
 * way here, and both of them were paid for by *this* edition first:
 *
 *   1. `summary` is in the list. Ten of the catalog's fourteen HTML editions
 *      build their mobile nav on `<details><summary>` (grove's
 *      `html/src/js/grove-menu.js` is the reference), so a trap built on a
 *      selector without it treats the one control in the panel as if it were
 *      not there.
 *   2. Visibility is `getClientRects().length > 0`, not `offsetParent !== null`.
 *      `themes/appetite/html/src/js/main.js:107` and
 *      `themes/atrium/html/src/js/main.js:75` both filter on `offsetParent`,
 *      and `offsetParent` is **null for a `position: fixed` element** — which
 *      every dialog surface in both editions is. A sticky footer action inside
 *      a sheet drops out of the trap and Tab leaves the modal.
 *
 * And one that is only visible from here: **the `tabindex="-1"` exclusion is on
 * every clause.** Both hand-written editions carry it on the bare `[tabindex]`
 * clause alone, so `button:not([disabled])` counts thirty roving day cells as
 * tab stops and the trap's ends become nodes Tab can never reach (B7.1 builds
 * every composite that way). The React edition shipped that bug to four themes
 * before 1.2.1 found it; the HTML editions still have it, one file each.
 *
 * No classes, no words, no durations. A theme's `main.js` never calls these
 * directly — `layer.js` and `roving.js` do — but they are exported because a
 * theme's own module for a graph the library has no part for needs the same
 * definition of "focusable" rather than a fifteenth selector.
 */

/**
 * Tab-order candidates. Disabled controls and `tabindex="-1"` are excluded in
 * the selector rather than filtered later, so the selector is the whole of the
 * definition and there is one place to read it.
 */
export const FOCUSABLE_SELECTOR = [
  "a[href]:not([tabindex='-1'])",
  "button:not([disabled]):not([tabindex='-1'])",
  "input:not([disabled]):not([type='hidden']):not([tabindex='-1'])",
  "select:not([disabled]):not([tabindex='-1'])",
  "textarea:not([disabled]):not([tabindex='-1'])",
  "summary:not([tabindex='-1'])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

/**
 * True when the element can actually receive focus right now.
 *
 * The `=== activeElement` clause is not belt and braces: an element mid-exit
 * can measure zero while genuinely holding focus, and dropping the active
 * element from the list makes the trap's "am I on the last stop" comparison
 * always false.
 *
 * @param {Element} element
 * @returns {boolean}
 */
export function isFocusable(element) {
  return (
    element.getClientRects().length > 0 || element === element.ownerDocument.activeElement
  );
}

/**
 * Every focusable inside `container`, in document order — which is tab order
 * for everything the catalog ships, because no part and no edition sets a
 * positive tabindex.
 *
 * @param {Element|null} container
 * @returns {HTMLElement[]}
 */
export function focusablesWithin(container) {
  if (!container) return [];
  return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(isFocusable);
}

/**
 * Move focus into a layer: the caller's chosen element, else the first
 * focusable, else the surface itself — which is why every surface a theme hands
 * `mountLayer` must carry `tabindex="-1"`.
 *
 * A `preferred` node **outside** the container means "leave focus where it is":
 * a combobox's entry is its own textbox, which is not in the listbox the layer
 * owns. `preventScroll` throughout — focusing the first control of a tall
 * dialog must not scroll the page behind it.
 *
 * @param {Element|null} container
 * @param {Element|null} [preferred]
 */
export function focusInto(container, preferred) {
  if (preferred && container && !container.contains(preferred)) return;
  const target = preferred ?? focusablesWithin(container)[0] ?? container;
  target?.focus({ preventScroll: true });
}
