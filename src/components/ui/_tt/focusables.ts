/* @tt-ui ui/core/react/focusables.ts library=1.5.1 sha256=5234687bcfa3f04fec1f803682b3d3a73a584a36ebf4dcf6f81ea036e2de2617
 * Vendored verbatim; do not edit. `bun run ui sync <slug>` re-vendors it;
 * `bun run ui eject <part> --theme <slug>` makes it yours. */
/**
 * What counts as focusable, and what a trap is allowed to move focus to.
 *
 * Four themes wrote four selectors and they disagreed in two places that
 * matter. This is the union, with each disagreement settled rather than
 * averaged:
 *
 *   1. `summary` is in the list. Cutroom's is the only selector that carries it
 *      (`themes/cutroom/src/components/ui/overlay.tsx:27`), and it is the fix:
 *      `<details><summary>` is the mobile-nav and accordion idiom in ten of the
 *      catalog's fourteen themes, and a trap or a roving list built on a
 *      selector without it treats the one control in the panel as if it were
 *      not there — Tab escapes the layer on the first press, which is the exact
 *      shape of the `mobile-nav` gap in §4.3 of the canon.
 *
 *   2. Visibility is `getClientRects().length > 0`, not `offsetParent !== null`.
 *      Atrium, cutroom and appetite all use `offsetParent`
 *      (`themes/atrium/src/components/ui/overlay.tsx:61`), and `offsetParent`
 *      is **null for a `position: fixed` element**. Every dialog surface in the
 *      catalog is fixed; the moment a focusable child is itself fixed — a
 *      sticky footer action inside a sheet — that engine drops it from its own
 *      trap and Tab leaves the modal. Switchyard's rect test
 *      (`themes/switchyard/src/components/ui/overlay.ts:20`) has neither
 *      failure and costs the same. The `|| element === document.activeElement`
 *      clause is kept from atrium: an element mid-transition can measure zero
 *      while genuinely holding focus, and dropping the active element from the
 *      list makes the trap's "am I on the last stop" comparison always false.
 *
 * Not included, deliberately: `[contenteditable]`. Nothing in the canon ships a
 * rich-text surface, and a selector entry with no caller is a claim the
 * conformance suite cannot check. It arrives with the part that needs it.
 *
 * Pure DOM. No React, no classes, no words — this module is imported by the
 * React core, will be imported by the vanilla twin's `focusables.js`, and is
 * read by `ui/conformance/`, so it holds nothing any one of the three cannot.
 */

/**
 * Tab-order candidates. Disabled controls and `tabindex="-1"` are excluded here
 * rather than filtered later, so the selector is the whole of the definition
 * and there is one place to read it.
 *
 * **`:not([tabindex='-1'])` is on every clause, and until 1.2.1 it was on the
 * last one only.** That reads as belt and braces and it was the difference
 * between a working trap and a broken one: `tabindex="-1"` removes an element
 * from the tab sequence *whatever its tag*, so a roving day cell
 * (`<button tabindex="-1">`, thirty of them in a month grid) matched
 * `button:not([disabled])` and was counted as a tab stop. Every composite in the
 * canon is built that way — B7.1 is "one tab stop per composite, the rest are
 * `-1`" — so a trapping layer containing a date grid, a tab strip, a
 * toggle-group, a menu or a palette list got a `last` that can never hold focus
 * via Tab, the wrap in `layer.ts` never fired, and Tab left the open surface
 * (B1.5). Driven on cutroom's date picker: focus was outside the surface with
 * the surface still open, and `gate:ui-contract` said so.
 *
 * The library's own conformance suite was green throughout, because no fixture
 * put a composite inside a trapping layer. `ui/conformance/fixtures.tsx` has one
 * now — that is the mitigation this bug was allowed to reach four themes past.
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

/** True when the element can actually receive focus right now. */
export function isFocusable(element: HTMLElement): boolean {
  return element.getClientRects().length > 0 || element === element.ownerDocument.activeElement;
}

/**
 * Every focusable inside `container`, in document order — which is tab order
 * for everything the catalog ships, because no part sets a positive tabindex.
 * (A positive tabindex would reorder the real tab sequence and this list would
 * lie about it; the canon has no part that uses one, and `check.ts`'s inverted
 * lint is not the place to catch it, so it is stated here.)
 */
export function focusablesWithin(container: HTMLElement | null): HTMLElement[] {
  if (!container) return [];
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(isFocusable);
}

/**
 * Move focus into a layer: the caller's chosen element, else the first
 * focusable, else the surface itself — which is why every skeleton's surface
 * carries `tabIndex={-1}`. `preventScroll` throughout: focusing the first
 * control of a tall dialog must not scroll the page behind it, and the page
 * behind a modal is locked anyway (`layer.ts`).
 */
export function focusInto(container: HTMLElement | null, preferred?: HTMLElement | null): void {
  /* A `preferred` node **outside** the container means "leave focus where it
     is". `combobox` is the case and it is not a corner one: the whole pattern
     is that DOM focus never leaves the textbox and the active option is named
     by `aria-activedescendant`, so its `initialFocus` points at the input,
     which is not in the listbox the layer owns. Reading that as an instruction
     to move focus back to a node that already holds it happens to be harmless;
     reading it as "this layer's entry is somewhere else" is what it means, and
     saying so here keeps every future part from re-deciding it. */
  if (preferred && container && !container.contains(preferred)) return;
  const target = preferred ?? focusablesWithin(container)[0] ?? container;
  target?.focus({ preventScroll: true });
}
