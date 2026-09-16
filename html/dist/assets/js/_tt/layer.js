/* @tt-ui ui/core/vanilla/layer.js library=1.5.1 sha256=f5da04b532a2538044cf3d4d1d1d5ecb56af59ba49efaded0933a8b849cc6d5b
 * Vendored verbatim; do not edit. `bun run ui sync <slug>` re-vendors it;
 * `bun run ui eject <part> --theme <slug>` makes it yours. */
/**
 * The layer STACK for the HTML editions — the twin of `ui/core/react/layer.ts`,
 * and the module every other overlay behaviour is shaped around.
 *
 * Read the React header first: it carries the reconciliation of the catalog's
 * five React overlay engines and every decision below is that one's. What this
 * file adds is the reconciliation of the **hand-written HTML editions**, which
 * had the same bugs a second time, independently, in a language with no
 * lifecycle to hide them.
 *
 * ── WHAT THE SHIPPED EDITIONS GOT WRONG, AND IS ANSWERED HERE ─────────────
 *
 * 1. **A keydown listener per layer, so one Escape closes two.**
 *    `themes/atrium/html/src/js/main.js:169` binds `document` per dialog and
 *    `main.js:285` binds a *second* document listener for the toast queue: with
 *    a dialog open over a standing toast, one Escape closed the dialog **and**
 *    removed the toast. `themes/appetite/html/src/js/main.js:285` has the same
 *    pair. Here there is exactly one document-level capture listener for the
 *    whole page, the layers form a stack, and **Escape is handed to the top
 *    entry and stopped there** (B1.2). The toast queue registers at the bottom
 *    (`registerBaseLayer`, used by `toast-queue.js`), which is the whole
 *    mechanism behind B1.6.
 *
 * 2. **The focus return with no `isConnected` guard.**
 *    `themes/appetite/html/src/js/main.js:83` is a bare `opener?.focus()`.
 *    Confirming a removal unmounts the row that held the trigger, and focusing
 *    a detached node drops focus on `<body>` silently — which costs a keyboard
 *    reader the whole page. Atrium's edition has the guard (`main.js:173`);
 *    appetite's does not, and neither knows about the other.
 *
 * 3. **The scroll lock does not count.** Both editions write
 *    `document.body.style.overflow = ''` on close, so two layers open at once
 *    leave the page unlocked while the second is still up — and neither
 *    records the *previous* value, so a page that was already locked is
 *    unlocked by the first dialog that ever opens. A module-level depth counter
 *    makes both unrepresentable (B3.2).
 *
 * 4. **The gutter is compensated in one edition of two.** Atrium adds the
 *    scrollbar width back (`main.js:158-160`); appetite does not, so a dense
 *    table jumps 15px sideways when a dialog opens and reads as a re-layout
 *    rather than as a lock (B3.3).
 *
 * 5. **Tab-out is a keydown, so a menu with two links can never reach the
 *    second.** `themes/atrium/html/src/js/main.js:225` closes on *any* Tab
 *    inside the surface. Grove's module is the one that got it right
 *    (`grove-menu.js`: a `focusout` with an outside `relatedTarget`) — and it
 *    then returns early on a **null** `relatedTarget`, which is the ordinary
 *    case rather than the corner one whenever the surface is the last element
 *    of its scope: a forward Tab reaches browser chrome, `relatedTarget` is
 *    null, and the menu stays open with focus on `<body>`. B4.5's two halves
 *    are told apart here by *what caused the focusout* rather than by what it
 *    landed on.
 *
 * ── THE SHAPE, AND WHY IT IS NOT `useLayer`'s ─────────────────────────────
 * React's hook takes `open` as a prop and returns the surface ref. Here the
 * surface exists in the server HTML before any script runs, so the surface is
 * the **parameter** and `open` is a **method**. The option names are otherwise
 * the React core's, verbatim (`onClose`, `modal`, `trapFocus`,
 * `closeOnOutside`, `closeOnTabOut`, `initialFocus`), because a reader who
 * knows one edition should not have to learn a second vocabulary.
 *
 * One semantic difference, stated rather than smuggled: in React `onClose` is a
 * **request** — the hook cannot close anything, so the caller flips `open`.
 * Here the handle owns the state, so a dismissal closes the layer first and
 * calls `onClose(reason)` after, as a notification. `reason` is
 * `"escape" | "outside" | "tab-out" | "api"`, which is what lets a theme start
 * its exit for three of them and skip it for the fourth.
 *
 * ── WHAT THIS MODULE DOES NOT DO ──────────────────────────────────────────
 * It never hides the surface, never sets `data-state`, never sets `hidden`,
 * never touches a class and never reads a duration. Dismissal is correctness
 * and the exit is appearance: `presence.js` holds the node for the theme's
 * `closeMs` and the theme's CSS plays it. A theme composes the two —
 * `PATTERNS.md` P9 has the shape.
 */

import { focusablesWithin, focusInto } from "./focusables.js";

/* ── the stack ─────────────────────────────────────────────────────────── */

/**
 * @typedef {object} LayerEntry
 * @property {0|1} rank      0 = base (the toast queue). 1 = a real layer.
 *                           Sorted, so a base entry can never be the top while
 *                           any layer is open.
 * @property {boolean} trapFocus
 * @property {() => Element|null} surface
 * @property {() => void} onEscape
 */

/** @type {LayerEntry[]} */
const stack = [];

function top() {
  return stack[stack.length - 1];
}

function onDocumentKeyDown(event) {
  const entry = top();
  if (!entry) return;

  if (event.key === "Escape") {
    /* stopPropagation so exactly one layer sees the key; preventDefault so a
       native dismissal (a `<dialog>`, a browser's own overlay affordance)
       cannot also fire and close a second thing behind our back. */
    event.preventDefault();
    event.stopPropagation();
    entry.onEscape();
    return;
  }

  if (event.key !== "Tab" || !entry.trapFocus) return;
  const surface = entry.surface();
  if (!surface) return;

  const items = focusablesWithin(surface);
  if (items.length === 0) {
    /* A layer with nothing focusable inside it still may not leak Tab to the
       page behind: focus parks on the surface, which is why every surface a
       theme hands this module must carry `tabindex="-1"`. */
    event.preventDefault();
    surface.focus({ preventScroll: true });
    return;
  }

  const first = items[0];
  const last = items[items.length - 1];
  const active = surface.ownerDocument.activeElement;
  if (event.shiftKey && (active === first || active === surface)) {
    event.preventDefault();
    last.focus({ preventScroll: true });
  } else if (!event.shiftKey && active === last) {
    event.preventDefault();
    first.focus({ preventScroll: true });
  }
}

function pushEntry(entry) {
  if (stack.length === 0) {
    document.addEventListener("keydown", onDocumentKeyDown, true);
  }
  /* Insert after the last entry of the same or lower rank, so base entries stay
     below every real layer however they interleave in mount order. */
  let index = stack.length;
  while (index > 0 && stack[index - 1].rank > entry.rank) index -= 1;
  stack.splice(index, 0, entry);

  return () => {
    const at = stack.indexOf(entry);
    if (at >= 0) stack.splice(at, 1);
    if (stack.length === 0) {
      document.removeEventListener("keydown", onDocumentKeyDown, true);
    }
  };
}

/**
 * Register a handler at the **bottom** of the stack: it receives Escape only
 * when no layer is open above it. `toast-queue.js` is the only caller, and it
 * registers only while the queue has a standing card — a base entry that
 * consumed Escape and did nothing would be worse than none.
 *
 * @param {() => void} onEscape
 * @returns {() => void} unregister
 */
export function registerBaseLayer(onEscape) {
  return pushEntry({ rank: 0, trapFocus: false, surface: () => null, onEscape });
}

/**
 * A real layer entry that consumes Escape and touches nothing else — no focus
 * entry, no trap, no return, no scroll lock, no surface.
 *
 * A tooltip is the caller and the reason. A tooltip opens on hover as often as
 * on focus, so it must never move focus, which rules out `mountLayer`. It still
 * owes Escape (B1.4), and Escape must arrive through the stack rather than
 * through a second document listener — two engines racing on one keypress is
 * how atrium's edition closed a dialog *and* ate a toast.
 *
 * *Rejected*: `registerBaseLayer` for this. A base entry sits at the bottom of
 * the stack beside the toast queue, so a tooltip raised on a control **inside**
 * an open dialog would hand Escape to the dialog. Rank 1 puts it where the
 * reader sees it.
 *
 * @param {() => void} onEscape
 * @returns {() => void} unregister
 */
export function registerLayer(onEscape) {
  return pushEntry({ rank: 1, trapFocus: false, surface: () => null, onEscape });
}

/**
 * True when `target` is inside this entry's own surface, or inside the surface
 * of any layer opened **above** it.
 *
 * A child layer is not always a DOM descendant of its parent — a menu opened
 * from inside a popover may be appended to the theme scope — so a `contains`
 * test on the parent alone reads a press on the child's own row as an outside
 * press, closes the parent, and unmounts the child before its click can fire.
 */
function pressedWithin(entry, target) {
  if (!entry) return false;
  const at = stack.indexOf(entry);
  if (at < 0) return entry.surface()?.contains(target) === true;
  for (let index = at; index < stack.length; index += 1) {
    if (stack[index].surface()?.contains(target) === true) return true;
  }
  return false;
}

/* ── the scroll lock ───────────────────────────────────────────────────── */

let lockDepth = 0;
let restoreOverflow = "";
let restorePadding = "";

function lockScroll() {
  lockDepth += 1;
  if (lockDepth === 1) {
    const { body, documentElement } = document;
    restoreOverflow = body.style.overflow;
    restorePadding = body.style.paddingRight;
    const gutter = window.innerWidth - documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (gutter > 0) body.style.paddingRight = `${gutter}px`;
  }
  return () => {
    lockDepth -= 1;
    if (lockDepth === 0) {
      document.body.style.overflow = restoreOverflow;
      document.body.style.paddingRight = restorePadding;
    }
  };
}

/* ── the mount ─────────────────────────────────────────────────────────── */

/** An option that may be an element, a getter, or nothing. */
function resolve(value) {
  return typeof value === "function" ? value() : (value ?? null);
}

/** `trigger` is one element or several: a dialog can be opened from a row menu
 *  and from a toolbar button, and both owe `aria-expanded`. */
function triggerList(value) {
  const resolved = resolve(value);
  if (!resolved) return [];
  return Array.isArray(resolved) ? resolved.filter(Boolean) : [resolved];
}

/**
 * Escape, trap, focus entry and return, scroll lock, outside dismissal and
 * Tab-out — for one surface that already exists in the document.
 *
 * @param {Element} surface  the layer's own node. Must carry `tabindex="-1"`
 *        (B2.1: a layer with nothing focusable inside it parks focus here).
 * @param {object} options
 * @param {boolean} [options.open]            initial state; default false.
 * @param {(reason: "escape"|"outside"|"tab-out"|"api") => void} [options.onClose]
 *        Called **after** the layer has closed. Canonical name (§ Vocabulary) —
 *        not `onDismiss`, not `close`, not `onOpenChange`.
 * @param {boolean} [options.modal]           traps Tab and locks the page.
 *        A menu is never modal: a dropdown that freezes the page has
 *        misunderstood what it is.
 * @param {boolean} [options.trapFocus]       defaults to `modal`.
 * @param {boolean} [options.closeOnOutside]  defaults to `!modal`. A modal owns
 *        the viewport and closes on its scrim, which is the scrim's own click.
 * @param {boolean} [options.closeOnTabOut]   defaults to `!trapFocus` (B4.5).
 * @param {Element|(() => Element|null)} [options.initialFocus]
 *        Focus this on open; otherwise the first focusable inside the surface.
 *        A node **outside** the surface means "leave focus where it is".
 * @param {Element|Element[]|(() => Element|Element[]|null)} [options.trigger]
 *        The control(s) that open the layer. Focus returns to the one that
 *        opened it, `aria-expanded` is kept honest on all of them, and a press
 *        on any of them is not an outside press.
 * @returns {{ setOpen: (open: boolean, trigger?: Element|null) => void,
 *             isOpen: () => boolean, destroy: () => void }}
 */
export function mountLayer(surface, options = {}) {
  if (!surface) throw new Error("mountLayer: a surface element is required");
  const {
    onClose,
    modal = false,
    trapFocus = modal,
    closeOnOutside = !modal,
    closeOnTabOut = !trapFocus,
    initialFocus,
    trigger,
  } = options;

  let open = false;
  /** What held focus when the layer opened, and the trigger that did it. */
  let restore = null;
  let opener = null;
  /** Set when this layer closed *because focus left it*: the return is then
   *  wrong, because the reader has already said where focus should go. */
  let focusLeft = false;
  /** This layer's stack entry while it is open. The dismissal handlers need to
   *  know where they sit in the stack, not merely what their surface is. */
  let entry = null;
  let pop = null;
  let unlock = null;
  let frame = 0;
  /** Set for one task by a Tab pressed inside the surface — see `onFocusOut`. */
  let tabbing = false;
  let settle = 0;

  function expanded(state) {
    for (const control of triggerList(trigger)) {
      /* Only where the markup already claims the relationship. Writing
         `aria-expanded` onto a control that never had it invents an ARIA graph
         the template did not draw, and B6.1 is a rule about triggers, not about
         every element that happens to be passed in. */
      if (control.hasAttribute("aria-expanded")) {
        control.setAttribute("aria-expanded", String(state));
      }
    }
  }

  function dismiss(reason) {
    if (!open) return;
    setOpen(false);
    onClose?.(reason);
  }

  const onKeyDown = (event) => {
    if (event.key !== "Tab" || event.ctrlKey || event.altKey || event.metaKey) return;
    /* Set for the rest of this task only: `focusout` follows the key's own
       default action synchronously, and a Tab that moved focus *inside* the
       surface must not still be believed when the window blurs a minute
       later. */
    tabbing = true;
    window.clearTimeout(settle);
    settle = window.setTimeout(() => {
      tabbing = false;
    }, 0);
  };

  const onFocusOut = (event) => {
    const next = event.relatedTarget;
    if (next === null) {
      /* Focus went where this document cannot name it. Under a portal policy
         that appends the surface last in its scope, a forward Tab out of the
         last control reaches the browser's own toolbar and this is the
         ordinary case; a window blur looks identical. They are told apart by
         whether a Tab was pressed inside the surface in the same task. */
      if (!tabbing) return;
    } else {
      if (pressedWithin(entry, next)) return;
      if (triggerList(trigger).some((control) => control.contains(next))) return;
    }
    focusLeft = true;
    dismiss("tab-out");
  };

  const onPointerDown = (event) => {
    const target = event.target;
    if (!(target instanceof Node)) return;
    if (pressedWithin(entry, target)) return;
    if (triggerList(trigger).some((control) => control.contains(target))) return;
    dismiss("outside");
  };

  function setOpen(next, from) {
    if (next === open) {
      if (next && from) opener = from;
      return;
    }
    open = next;

    if (open) {
      opener = from ?? triggerList(trigger)[0] ?? null;
      restore = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      focusLeft = false;
      /* Beside `focusLeft`, and for the same reason: an open starts with no
         claim about what the reader last pressed. */
      tabbing = false;

      entry = {
        rank: 1,
        trapFocus,
        surface: () => surface,
        onEscape: () => dismiss("escape"),
      };
      pop = pushEntry(entry);
      expanded(true);
      if (modal) unlock = lockScroll();
      if (closeOnTabOut) {
        surface.addEventListener("keydown", onKeyDown);
        surface.addEventListener("focusout", onFocusOut);
      }
      if (closeOnOutside) document.addEventListener("pointerdown", onPointerDown, true);

      /* ── ENTER NOW, AND VERIFY NEXT FRAME ─────────────────────────────────
         The synchronous call is right for a surface the page has already laid
         out, and it is what a modal owes: no visible frame in which the page
         behind still holds focus.

         It does nothing at all for a surface that is still hidden on this tick
         — an anchored one waiting for `anchor.js`'s first measurement (B8.5
         hides it with `visibility`), or one whose theme flips `hidden` in the
         same handler that opened the layer. `focus()` on a hidden element is a
         silent no-op. So the module checks its own work one frame later and
         acts only if the entry did not take; the guard is also what lets a
         theme put focus somewhere better in its own handler (a menu opening
         onto its *last* row) without being fought for it. */
      focusInto(surface, resolve(initialFocus));
      frame = requestAnimationFrame(() => {
        if (surface.contains(surface.ownerDocument.activeElement)) return;
        focusInto(surface, resolve(initialFocus));
      });
      return;
    }

    cancelAnimationFrame(frame);
    /* The flag and its timer die together. The timer is the *only* thing that
       resets `tabbing` on the normal path, so a Tab-out close — which runs this
       branch from inside `onFocusOut`, one task after the keydown set the flag —
       used to clear the timer and leave the flag standing for the life of the
       handle. The next open then read every null-`relatedTarget` focusout (a
       window blur, devtools, an OS app switch, a press on browser chrome) as a
       Tab out: the layer closed with reason "tab-out" and, because `focusLeft`
       was set, never returned focus. The React edition never had this because
       its `tabbing` is a `let` inside the per-open effect and is therefore fresh
       every open (`ui/core/react/layer.ts` — the `closeOnTabOut` effect); this
       handle outlives its opens, so it has to say so. */
    tabbing = false;
    window.clearTimeout(settle);
    pop?.();
    pop = null;
    entry = null;
    unlock?.();
    unlock = null;
    surface.removeEventListener("keydown", onKeyDown);
    surface.removeEventListener("focusout", onFocusOut);
    document.removeEventListener("pointerdown", onPointerDown, true);
    expanded(false);

    if (focusLeft) return;
    const back = opener ?? restore;
    /* Only if it is still in the document. Confirming a removal unmounts the
       row that held the trigger, and focusing a detached node drops focus on
       `<body>` without saying so. */
    if (back?.isConnected) back.focus({ preventScroll: true });
  }

  if (options.open) setOpen(true);

  return {
    setOpen,
    isOpen: () => open,
    destroy() {
      setOpen(false);
      window.clearTimeout(settle);
    },
  };
}
