/* @tt-ui ui/core/react/layer.ts library=1.5.1 sha256=5a1644d5cdf15ca95477df3571355f0a7aafb5eeebf9166d2d64afbc7c31c5ab
 * Vendored verbatim; do not edit. `bun run ui sync <slug>` re-vendors it;
 * `bun run ui eject <part> --theme <slug>` makes it yours. */
"use client";

/**
 * The layer STACK — not a set of independent listeners.
 *
 * Extracted from `themes/atrium/src/components/ui/overlay.tsx:149-258`, which
 * is the most complete of the catalog's five engines: Escape on the capture
 * phase, an `isConnected` guard on the focus return, and a scroll lock that
 * compensates the scrollbar gutter. Three fixes are folded in from the other
 * three engines, and one structural change is new here.
 *
 * ── The structural change: one stack, one listener ────────────────────────
 * Every shipped engine binds its own `document` keydown listener per open
 * layer, which is correct until two layers are open. Then one Escape reaches
 * both handlers and closes both — a confirm dialog raised from inside a sheet
 * takes the whole stack down in one keypress, and a dialog opened over a toast
 * eats the toast as well. So the layers form a stack: `useLayer` pushes on open
 * and pops on close, exactly one document-level capture listener exists while
 * the stack is non-empty, and **Escape is handed to the top entry and stopped
 * there**. The toast queue registers at the bottom of the stack
 * (`registerBaseLayer`, used by `toast-queue.ts`), which is the whole mechanism
 * behind canon §4.4's rule that Escape clears the newest toast *only when
 * nothing is open above it*.
 *
 * Tab is dispatched the same way and for the same reason: only the top entry
 * traps, so a modal raised over a popover does not have two engines fighting
 * over where the wrap goes.
 *
 * Outside `pointerdown` is deliberately **not** top-only. Two non-modal layers
 * can legitimately be open at once (a menu and a popover in the same toolbar),
 * and a press outside both should close both — so each entry tests its own
 * surface and its own trigger, which is what the shipped engines already do.
 * What each entry also tests is every surface **above** it (`pressedWithin`):
 * a child layer portalled under `"nearest-host"` is not a DOM descendant of its
 * parent, so the naive test read a press on the child's own row as an outside
 * press and unmounted the child before its click could fire.
 *
 * Tab-out is here too, and it is a `focusout` rather than a keydown. Three
 * parts had each written the keydown form and it is wrong the same way in all
 * three: it closes on *any* Tab inside the surface, so a popover with two
 * buttons can never reach its second one. `closeOnTabOut` (§B4.5) closes when
 * `relatedTarget` is genuinely outside this layer and every layer above it.
 *
 * The focus **entry** is made twice — now, and again next frame if it did not
 * take. That is not belt and braces: on an anchored surface the synchronous
 * call is a silent no-op (see the effect's own comment), which is why two parts
 * had grown private `requestAnimationFrame` workarounds before the core did.
 *
 * ── The three folded-in fixes ─────────────────────────────────────────────
 * 1. `triggerRef`, not `returnFocusTo`. Atrium's name describes the intent;
 *    cutroom's (`ui/overlay.tsx:76-84`) describes what the ref actually holds,
 *    and the ref is also what outside-dismissal must exclude and what
 *    `aria-expanded` lives on. §3.2 picks cutroom's word.
 * 2. **The scroll lock counts.** Cutroom mounts two `CommandPalette` instances
 *    (`app-shell.tsx:69,127`); ⌘K opened both, each took a lock, and the second
 *    captured `previous = "hidden"` — so after both closed the page could never
 *    scroll again. A module-level depth counter means the first modal records
 *    the real previous value and the last one restores it, and the bug is
 *    unrepresentable rather than fixed per theme.
 * 3. The focus return is **synchronous**, in the effect cleanup. Cutroom
 *    returns focus inside `requestAnimationFrame` (`ui/overlay.tsx:82-85`),
 *    which is a frame late; under `prefers-reduced-motion` the contract
 *    (library.md §1.11) is that the layer unmounts and focus returns *on the
 *    same tick*, and a rAF cannot promise that.
 *
 * ── What stays atrium's, and why ──────────────────────────────────────────
 * **Capture phase.** A layer opened from inside a form must close before the
 * form sees the key, and a native `<select>` inside a dialog must not swallow
 * it either.
 * **`isConnected` before the return.** Confirming a removal unmounts the row
 * that held the trigger (`themes/appetite/src/components/settings-console.tsx:307-318`);
 * focusing a detached node silently drops focus to `<body>`, which costs a
 * keyboard user the whole page.
 * **`pointerdown`, not `click`.** A drag that starts inside the surface and
 * ends outside it is not a dismissal, and `pointerdown` is what a native
 * `<select>` does. Appetite uses `mousedown`, which never fires for a pen or a
 * touch-derived pointer on some engines.
 * **Gutter compensation.** A 15px sideways jump on a dense table when a dialog
 * opens reads as a re-layout, not as a lock.
 *
 * Zero classes, zero tokens, zero markup, zero durations. The exit *duration*
 * is `presence.ts`'s and the theme's; this module is finished the moment `open`
 * goes false — dismissal is correctness and the exit is appearance.
 */

import { useEffect, useRef, type RefObject } from "react";
import { focusablesWithin, focusInto } from "./focusables";

/* ── the stack ─────────────────────────────────────────────────────────── */

interface LayerEntry {
  /** 0 = base (the toast queue). 1 = a real layer. Sorted, so a base entry can
   *  never be the top while any layer is open. */
  rank: 0 | 1;
  trapFocus: boolean;
  surface: () => HTMLElement | null;
  onEscape: () => void;
}

const stack: LayerEntry[] = [];

function top(): LayerEntry | undefined {
  return stack[stack.length - 1];
}

function onDocumentKeyDown(event: KeyboardEvent): void {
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
       page behind: focus parks on the surface, which is why every skeleton's
       surface carries `tabIndex={-1}`. */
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

function pushEntry(entry: LayerEntry): () => void {
  if (stack.length === 0 && typeof document !== "undefined") {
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
    if (stack.length === 0 && typeof document !== "undefined") {
      document.removeEventListener("keydown", onDocumentKeyDown, true);
    }
  };
}

/**
 * Register a handler at the **bottom** of the stack: it receives Escape only
 * when no layer is open above it. `toast-queue.ts` is the only caller, and it
 * registers only while the queue is non-empty — a base entry that consumed
 * Escape and did nothing would be worse than none.
 */
export function registerBaseLayer(onEscape: () => void): () => void {
  return pushEntry({ rank: 0, trapFocus: false, surface: () => null, onEscape });
}

/**
 * A real layer entry that consumes Escape and touches nothing else — no focus
 * entry, no trap, no return, no scroll lock, no surface.
 *
 * `tooltip` is the caller and the reason. A tooltip opens on hover as often as
 * on focus, so it must never move focus (canon §4.4: "the surface never takes
 * focus"), which rules out `useLayer`. It still owes Escape (B1.4), and Escape
 * must arrive through the stack rather than through a second document listener
 * — two engines racing on one keypress is how a dialog over a toast ate both.
 *
 * *Rejected*: `registerBaseLayer` for this, which is what the first version
 * shipped. A base entry sits at the **bottom** of the stack beside the toast
 * queue, so a tooltip raised on a control **inside** an open dialog handed
 * Escape to the dialog: driven, and the dialog closed while the tooltip was the
 * visible top layer. Rank 1 puts it where the reader sees it. Nothing is
 * stranded by that: a tooltip closes on blur, so it cannot outlive its trigger's
 * focus, and it holds no focus of its own to return.
 */
export function registerLayer(onEscape: () => void): () => void {
  return pushEntry({ rank: 1, trapFocus: false, surface: () => null, onEscape });
}

/**
 * True when `target` is inside this entry's own surface, or inside the surface
 * of any layer opened **above** it.
 *
 * A child layer under a `"nearest-host"` portal is not a DOM descendant of its
 * parent's surface — a menu opened from inside a popover is portalled to the
 * theme scope — so a `contains` test on the parent alone reads a press on the
 * child's own row as an outside press, closes the parent, and unmounts the child
 * before its click can fire. Driven: the row's `onSelect` never ran. Walking up
 * from this entry keeps composition working under either portal policy.
 */
function pressedWithin(entry: LayerEntry | null, target: Node): boolean {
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

function lockScroll(): () => void {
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

/* ── the hook ──────────────────────────────────────────────────────────── */

export interface LayerOptions {
  open: boolean;
  /** Canonical (§3.1) — not `onDismiss`, not `close`, not `onOpenChange`. */
  onClose: () => void;
  /** Modal layers trap Tab and lock the page. A menu is never modal: a dropdown
   *  that freezes the page has misunderstood what it is. */
  modal?: boolean;
  /** Defaults to `modal`. A popover that owns a date grid asks for it anyway —
   *  tabbing out of a half-typed date is never what you meant — and a menu
   *  never does, because Tab out *is* how a menu closes. */
  trapFocus?: boolean;
  /** Defaults to `!modal`. A modal owns the viewport and closes on its scrim. */
  closeOnOutside?: boolean;
  /**
   * B4.5: a non-modal layer closes when Tab **leaves** it. Defaults to
   * `!trapFocus`, because a layer that traps has said Tab has a job inside it.
   *
   * It is a `focusout` with an outside `relatedTarget`, not a keydown. The
   * keydown version is what three parts wrote for themselves and it is wrong in
   * the same way in all three: it fires on *any* Tab inside the surface, so a
   * popover with two buttons closes on the first press and the second is
   * unreachable — driven, and `#pop-b` was never focusable. `focusout` fires
   * only when focus has actually left, which is what the rule says.
   */
  closeOnTabOut?: boolean;
  /** Focus this on open; otherwise the first focusable inside the surface. */
  initialFocus?: RefObject<HTMLElement | null>;
  /** Canonical (§3.1) — the control that opened the layer. Focus returns here,
   *  and a press on it is not an outside press. */
  triggerRef?: RefObject<HTMLElement | null>;
}

/**
 * Escape, trap, focus return, scroll lock, outside dismissal — in one hook.
 * Returns the ref to put on the surface.
 *
 * The surface ref is a **return value, not an input** (§3.2): cutroom and
 * appetite both take it as a parameter, which means every call site declares a
 * ref, remembers to pass it, and can pass the wrong one. One fewer thing to get
 * wrong, and the hook is then the only owner of the node it reads.
 */
export function useLayer({
  open,
  onClose,
  modal = false,
  trapFocus = modal,
  closeOnOutside = !modal,
  closeOnTabOut = !trapFocus,
  initialFocus,
  triggerRef,
}: LayerOptions): RefObject<HTMLDivElement | null> {
  const surface = useRef<HTMLDivElement | null>(null);
  const restore = useRef<HTMLElement | null>(null);
  /* Set when this layer closed *because focus left it*. The return is then
     wrong: the reader has already said where focus should go, and putting it
     back on the trigger takes the Tab away from them — driven, and Tab out of a
     popover landed back on its own trigger instead of on the control after it.
     Every other close path (Escape, an outside press, a chosen row) leaves it
     false and the return happens as it always did. */
  const focusLeft = useRef(false);
  /* This layer's own stack entry while it is open. The dismissal effects need
     to know where they sit in the stack, not merely what their surface is. */
  const entry = useRef<LayerEntry | null>(null);

  /* Held in a ref so a caller passing an inline arrow does not re-register the
     stack entry on every render — a re-register moves the layer to the top of
     the stack, which would make an inline `onClose` quietly steal Escape from
     the dialog above it. */
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    if (!open) return;
    const mine: LayerEntry = {
      rank: 1,
      trapFocus,
      surface: () => surface.current,
      onEscape: () => close.current(),
    };
    entry.current = mine;
    const pop = pushEntry(mine);
    return () => {
      entry.current = null;
      pop();
    };
  }, [open, trapFocus]);

  /* Focus: remember, move in, put it back. The return is the half that gets
     forgotten, and it is the half a keyboard user notices — a dialog that drops
     focus on `<body>` costs them the whole page to get back.

     A **passive** effect, and that is not an oversight. Moving this to
     `useLayoutEffect` looks like an improvement — it would return focus before
     paint instead of in the task after it — and it silently does not work:
     react-dom snapshots `document.activeElement` before the mutation phase and
     restores it after (`prepareForCommit` / `resetAfterCommit`), so a focus
     call made from a layout cleanup is undone by React itself a moment later.
     The smoke harness shows exactly that — `after focus= a-trigger` on the same
     line as `micro= b-trigger`. Atrium's engine is passive here and is right;
     the reason it is right was not written down anywhere until now.

     "On the same tick" in the reduced-motion clause (library.md §1.11) means
     *not behind the `closeMs` timer*, which this satisfies: the return happens
     in the commit's own passive flush, with nothing scheduled in between. */
  useEffect(() => {
    if (!open) return;
    restore.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    focusLeft.current = false;

    /* ── ENTER NOW, AND VERIFY NEXT FRAME ───────────────────────────────────
       The synchronous call is right for a plain surface and lands immediately,
       which is what a modal owes: no visible frame in which the page behind
       still holds focus.

       It does nothing at all for an **anchored** surface, which is every
       popover, menu and tooltip in the canon. `useAnchor` renders the first
       frame with `visibility: hidden` until it has measured (B8.5), and
       `HTMLElement.focus()` on a hidden element is a silent no-op; react-dom
       then snapshots and restores `document.activeElement` around the commit
       (`prepareForCommit` / `resetAfterCommit`, the mechanism
       `layout-effect.ts` documents for the focus *return*), so even a re-open
       whose placement is already visible lands nowhere. Driven with the parts'
       own workarounds stubbed out: `activeElement` stayed on the trigger. Two
       parts had each grown a private `requestAnimationFrame` for it, and every
       future anchored part would have re-derived one.

       So the core checks its own work one frame later — after paint, after the
       placement, outside the commit — and only acts if the entry did not take.
       That guard is also what lets a part put focus somewhere better in its own
       frame (a menu opening onto its *last* enabled row, B6.4) without being
       fought for it. Cancelled on cleanup: a layer closed inside one frame must
       not focus a surface that is on its way out. */
    focusInto(surface.current, initialFocus?.current);
    const frame = requestAnimationFrame(() => {
      const node = surface.current;
      if (node?.contains(node.ownerDocument.activeElement)) return;
      focusInto(node, initialFocus?.current);
    });

    return () => {
      cancelAnimationFrame(frame);
      if (focusLeft.current) return;
      const back = triggerRef?.current ?? restore.current;
      /* Only if it is still in the document. Deleting the row a menu belonged
         to removes its own trigger, and focusing a detached node drops focus on
         `<body>` without saying so. */
      if (back?.isConnected) back.focus({ preventScroll: true });
    };
  }, [open, initialFocus, triggerRef]);

  /* B4.5. `relatedTarget` is the node focus is going *to*, and a layer opened
     from inside this one counts as inside, for the reason `pressedWithin` gives
     — otherwise opening a portalled menu from a popover closes the popover.

     ── AND WHEN IT LEFT TO NOWHERE ─────────────────────────────────────────
     `relatedTarget` is **null** when focus went somewhere this document cannot
     name: browser chrome, a window blur, a press on empty page. Until 1.2.1
     that was an early return, on the reading that it is not a Tab out and is
     the outside-pointerdown effect's business instead. Half of that is true and
     the half that is not made B4.5 dead for a whole portal policy: under
     `layerHost: "nearest-host"` the surface is appended as the **last** element
     of the theme scope, so a forward Tab from the last control inside a menu
     has nothing after it in the document and goes to the browser's own toolbar.
     `relatedTarget` is null, this handler returned, and the menu stayed open
     with focus parked on `<body>`. Driven on switchyard's live build
     (`scope.lastElementChild === dropdown-menu-surface`, then
     `{ stillOpen: true, focused: "BODY" }`); `inline` themes never saw it
     because something always follows their surface.

     So the two cases are told apart by what caused the focusout rather than by
     what it landed on: a Tab pressed inside the surface immediately before it
     is a Tab out and closes; anything else with a null `relatedTarget` is a
     blur and is left alone. The modifier guard is what keeps Ctrl/Alt/⌘+Tab —
     which is the operating system taking the window, not the reader leaving the
     layer — on the blur side.

     *Rejected*: reading `document.activeElement === document.body` on the next
     tick. It is one frame late, it cannot distinguish a blur from a Tab either,
     and a layer that closed a tick after focus left would have already been
     photographed open. */
  useEffect(() => {
    if (!open || !closeOnTabOut) return;
    const node = surface.current;
    if (!node) return;
    let tabbing = false;
    let settle = 0;
    const onKeyDown = (event: KeyboardEvent): void => {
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
    const onFocusOut = (event: FocusEvent): void => {
      const next = event.relatedTarget;
      if (next === null) {
        if (!tabbing) return;
      } else {
        if (!(next instanceof Node)) return;
        if (pressedWithin(entry.current, next)) return;
        if (triggerRef?.current?.contains(next)) return;
      }
      /* Focus is already on its way out; the return would drag it back. */
      focusLeft.current = true;
      close.current();
    };
    node.addEventListener("keydown", onKeyDown);
    node.addEventListener("focusout", onFocusOut);
    return () => {
      window.clearTimeout(settle);
      node.removeEventListener("keydown", onKeyDown);
      node.removeEventListener("focusout", onFocusOut);
    };
  }, [open, closeOnTabOut, triggerRef]);

  useEffect(() => {
    if (!open || !modal) return;
    return lockScroll();
  }, [open, modal]);

  useEffect(() => {
    if (!open || !closeOnOutside) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (pressedWithin(entry.current, target)) return;
      if (triggerRef?.current?.contains(target)) return;
      close.current();
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    return () => document.removeEventListener("pointerdown", onPointerDown, true);
  }, [open, closeOnOutside, triggerRef]);

  return surface;
}
