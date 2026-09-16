/* @tt-ui ui/parts/dialog/vanilla/dialog.js library=1.5.1 sha256=a09bf3128b590a332320b0dca7c0942def6015c36477df7a7333ae44404d184d
 * Vendored verbatim; do not edit. `bun run ui sync <slug>` re-vendors it;
 * `bun run ui eject <part> --theme <slug>` makes it yours. */
/**
 * `dialog`, the HTML edition — the twin of `react/dialog.tsx`.
 *
 * The React skeleton *renders* the modal's DOM and ARIA graph. Here that graph
 * is already in the document: the theme's Nunjucks wrote `data-part`,
 * `role="dialog"`, `aria-modal`, `aria-labelledby` and the `hidden` attribute
 * before any script ran, and this module binds behaviour to it. So the two
 * editions share a **contract about attributes** rather than a component, and
 * the attributes are the ones `react/dialog.tsx` emits, name for name:
 *
 *     [data-part="dialog"]            the veil — hidden, data-state, inert while closing
 *     [data-part="dialog-scrim"]      a real <button> whose press dismisses
 *     [data-part="dialog-surface"]    role=dialog, aria-modal, tabindex="-1", id
 *
 * Everything below that node — panel, header, title, body, footer — is markup
 * this module never reads. It is the anatomy, it is the theme's, and no
 * behaviour in `CONTRACT § Behaviour` mentions it.
 *
 * ── TWO EXPORTS, THE SAME SPLIT AS P12 ────────────────────────────────────
 * `mountDialogLayer` is the twin of `DialogFrame`: the veil, the scrim and the
 * surface, under a `part` prefix, with arbitrary markup inside. `mountDialog`
 * is the twin of `DialogRoot` — the same layer under the `dialog` prefix.
 *
 * On the React side those are two components because one renders a panel and
 * the other does not. Here they are one function and one default, because the
 * panel is markup and markup is not this module's. The split is kept anyway:
 * `sheet-drawer.js` and `command-palette.js` both compose `mountDialogLayer`
 * with their own prefix, which is exactly what `ui/command-palette`'s skeleton
 * does with `DialogFrame part="command-palette"`, and a reader moving between
 * the editions should find the same two names doing the same two jobs.
 *
 * ── WHERE THE TRIGGERS COME FROM ──────────────────────────────────────────
 * B6.1 already requires every trigger to carry `aria-controls` naming the
 * surface. That is an ARIA fact the template had to write anyway, so it is read
 * as the answer to "which controls open this layer" rather than asking the
 * theme to repeat itself in `main.js`. A dialog opened from a row menu *and* a
 * toolbar button is two triggers, both owed `aria-expanded`, and `layer.js`
 * already keeps a list of them honest.
 *
 * A theme whose trigger is not an `aria-controls` relationship — a keystroke,
 * a redirect, a row press that has to save first — passes `trigger` explicitly
 * and `openOnTrigger: false`, and calls `setOpen` itself.
 *
 * ── WHAT THIS MODULE DELIBERATELY DOES NOT OWN ────────────────────────────
 * The close control, for the reason the React header gives: it is the theme's
 * own button carrying the theme's icon and the theme's word, and it has no
 * `data-part` on either side. The theme's `main.js` writes
 * `close.addEventListener("click", () => dialog.setOpen(false))` — one line,
 * against a handle it already has. The scrim *is* bound here, because a scrim
 * is a dismissal target rather than a control the theme composes, and B4.1
 * turns on a modal's veil press being the scrim's own click rather than an
 * outside press.
 *
 * ── ONE REASON THE CORE HAS NO NOTION OF ──────────────────────────────────
 * `onClose(reason)` is `layer.js`'s notification, with its four reasons plus
 * **`"scrim"`**. The core never sees the scrim — the scrim is this part's node
 * — and a theme that wants to tell a veil press from an Escape (an unsaved
 * draft is worth a confirmation on one and not the other) has nowhere else to
 * read it. `"api"` is what `setOpen(false)` reports when the caller names
 * nothing.
 *
 * No class names, no words, no durations: `closeMs` is an option or the
 * `data-close-ms` the template wrote, and `presence.js` is its only reader.
 */

import { mountLayer } from "./layer.js";
import { mountPresence } from "./presence.js";

/**
 * Every control in the document that claims to open `surface` (B6.1).
 *
 * Resolved once, at mount: a theme whose triggers arrive later passes its own
 * `trigger` option, and re-querying the document on every outside press to
 * catch a case no theme has is a cost paid on every pointerdown of every page.
 *
 * @param {Element} surface
 * @returns {Element[]}
 */
export function dialogTriggers(surface) {
  const id = surface.id;
  if (!id) return [];
  const escaped = typeof CSS !== "undefined" && CSS.escape ? CSS.escape(id) : id;
  return Array.from(surface.ownerDocument.querySelectorAll(`[aria-controls="${escaped}"]`));
}

/**
 * The layer — veil, scrim, surface — around markup this module does not read.
 *
 * @param {Element} root  the `[data-part="<part>"]` veil. It carries `hidden`
 *        in the served markup, and `data-close-ms` when the theme has an exit.
 * @param {object} [options]
 * @param {string} [options.part]        the `data-part` prefix. Default `"dialog"`.
 * @param {boolean} [options.open]       open it at mount. Default false.
 * @param {number} [options.closeMs]     the exit hold. Default: `data-close-ms`.
 * @param {boolean} [options.modal]      default true — traps Tab, locks the page.
 * @param {boolean} [options.closeOnOutside]  `layer.js`'s default is `!modal`.
 * @param {Element|(() => Element|null)} [options.initialFocus]
 * @param {Element|Element[]|(() => Element|Element[]|null)} [options.trigger]
 *        Default: every control whose `aria-controls` names the surface.
 * @param {boolean} [options.openOnTrigger]  bind `click` on those triggers.
 *        Default true. Enter and Space arrive as a click because a trigger is a
 *        real `<button>` (B6.4) — no key is handled here.
 * @param {() => void} [options.onOpen]
 * @param {(reason: "escape"|"outside"|"tab-out"|"scrim"|"api") => void} [options.onClose]
 * @returns {{ setOpen: (open: boolean, from?: Element|string|null) => void,
 *             isOpen: () => boolean, surface: Element, destroy: () => void }}
 */
export function mountDialogLayer(root, options = {}) {
  if (!root) throw new Error("mountDialogLayer: a root element is required");
  const { part = "dialog", closeMs, modal = true, closeOnOutside, initialFocus, onOpen, onClose } =
    options;

  const surface = root.querySelector(`[data-part="${part}-surface"]`);
  if (!surface) {
    throw new Error(`mountDialogLayer: no [data-part="${part}-surface"] inside the root`);
  }
  const scrim = root.querySelector(`[data-part="${part}-scrim"]`);
  const triggers = options.trigger ?? dialogTriggers(surface);

  /* The scrim and the surface carry `data-state` beside the root because the
     scrim fades and the surface moves, and only the root is what `hidden`
     toggles. That is the React skeleton's three nodes, and it is why
     `presence.js` takes a selector at all. */
  const presence = mountPresence(root, {
    closeMs,
    parts: `[data-part="${part}-scrim"],[data-part="${part}-surface"]`,
  });

  const layer = mountLayer(surface, {
    modal,
    closeOnOutside,
    initialFocus,
    trigger: triggers,
    /* Dismissal is correctness and the exit is appearance: focus has already
       gone back to the trigger by the time this runs, which is B2.4 expressed
       as a call order (`layer.js` header). */
    onClose: (reason) => {
      presence.exit();
      onClose?.(reason);
    },
  });

  function setOpen(next, from) {
    const opener = from instanceof Element ? from : undefined;
    if (next) {
      /* An already-open layer still takes the new opener: a dialog raised a
         second time from a different control returns focus to *that* one, and
         `layer.setOpen` is written to accept exactly this call. */
      if (layer.isOpen()) {
        layer.setOpen(true, opener);
        return;
      }
      presence.enter();
      layer.setOpen(true, opener);
      onOpen?.();
      return;
    }
    if (!layer.isOpen()) return;
    /* `layer.setOpen(false)` does not notify — `onClose` is the core's word for
       a *dismissal*, and this is the caller closing its own layer — so the
       reason is reported here. */
    layer.setOpen(false);
    presence.exit();
    onClose?.(typeof from === "string" ? from : "api");
  }

  const openFromTrigger = (event) => setOpen(true, event.currentTarget);
  const bound = options.openOnTrigger === false ? [] : triggerElements(triggers);
  for (const trigger of bound) trigger.addEventListener("click", openFromTrigger);

  /* B4.1: a modal owns the viewport and dismisses on its scrim's own click, not
     through the outside-press path — which is what lets a theme migrating from
     a `role="presentation"` veil keep the behaviour without passing
     `closeOnOutside`. */
  const dismissFromScrim = () => setOpen(false, "scrim");
  scrim?.addEventListener("click", dismissFromScrim);

  if (options.open) setOpen(true);

  return {
    setOpen,
    isOpen: layer.isOpen,
    surface,
    destroy() {
      for (const trigger of bound) trigger.removeEventListener("click", openFromTrigger);
      scrim?.removeEventListener("click", dismissFromScrim);
      layer.destroy();
      presence.destroy();
    },
  };
}

/** `mountDialogLayer` under the `dialog` prefix — the twin of `DialogRoot`. */
export function mountDialog(root, options = {}) {
  return mountDialogLayer(root, { ...options, part: options.part ?? "dialog" });
}

/** The option's three shapes, flattened — the same reading `layer.js` does. */
function triggerElements(value) {
  const resolved = typeof value === "function" ? value() : value;
  if (!resolved) return [];
  return (Array.isArray(resolved) ? resolved : [resolved]).filter(Boolean);
}
