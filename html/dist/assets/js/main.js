/**
 * Foundry's HTML edition — the composition, and nothing else.
 *
 * Two of the four things this file does are the library's behaviour, mounted
 * over markup the Nunjucks templates already wrote: `_tt/dialog.js` and
 * `_tt/accordion-disclosure.js` are vendored, library-owned and never edited
 * here (`bun run ui sync foundry` re-vendors them). The other two — the mode
 * control and the enquiry desk (its receipt, and when the discard control is
 * drawn at all) — are this theme's own, because nothing in `ui/` covers either.
 *
 * What the mounts are handed is almost nothing, and that is the design. A
 * dialog's triggers are found through `aria-controls`, which CONTRACT B6.1 made
 * the template write anyway, so no control is named here. There is no
 * `closeMs`: `ui.config.ts` sets `motion.close` to 0 and the template writes no
 * `data-close-ms`, so the plate is gone on the same tick focus returns —
 * Foundry places print, it does not move it.
 *
 * The three controls inside the plate are wired by hand on purpose: the close
 * button, the safe answer and the destructive one are this theme's buttons with
 * this theme's words in them, and `ui/dialog` owns none of the three in either
 * edition.
 *
 * The bundle is ESM here and a classic IIFE in `dist/assets/main.js`
 * (`bun run build-html foundry`); `html/src/js/` ships beside it so the source
 * a buyer reads is the source that was built.
 */

import { mountAccordionDisclosure } from "./_tt/accordion-disclosure.js";
import { mountDialog } from "./_tt/dialog.js";

/* ── the mode control ─────────────────────────────────────────────────────
   Foundry's own. The glyph pair is swapped in CSS so the correct one is in the
   served HTML; only `aria-pressed` waits for this file. */

const root = document.documentElement;
const toggle = document.querySelector("[data-theme-toggle]");
const toggleLabel = toggle?.querySelector("[data-theme-label]");

function syncThemeControl() {
  if (!toggle) return;
  const dark = root.classList.contains("dark");
  toggle.setAttribute("aria-pressed", String(dark));
  if (toggleLabel) toggleLabel.textContent = dark ? "Light mode" : "Dark mode";
}

toggle?.addEventListener("click", () => {
  root.classList.toggle("dark");
  localStorage.setItem("foundry-theme", root.classList.contains("dark") ? "dark" : "light");
  syncThemeControl();
});

syncThemeControl();

/* ── the enquiry desk ─────────────────────────────────────────────────────
   Native validation, then a receipt. The demo stops before the POST and the
   line under the button says so. */

const form = document.querySelector("[data-enquiry-form]");
const discardTrigger = document.querySelector("[data-enquiry-discard]");

/* Nothing typed, nothing to discard. The React edition writes this as
   `{filled && !sending ? …}` (`src/components/enquiry-form.tsx`), and an
   edition that answered the same question differently would be a rule neither
   of them has. The control is `hidden` in the served markup rather than hidden
   from here on load, which is the stronger half of the reason: with JavaScript
   switched off this plate never opens, so a trigger drawn on every load would
   be exactly the dead affordance this theme refuses everywhere else. */
function syncDiscard() {
  if (!form || !discardTrigger) return;
  const filled = Array.from(form.elements).some(
    (field) => typeof field.value === "string" && field.value.trim() !== "",
  );
  discardTrigger.hidden = !filled;
}

form?.addEventListener("input", syncDiscard);
syncDiscard();

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const required = [...form.querySelectorAll("[required]")];
  const invalid = required.find((field) => !field.checkValidity());
  if (invalid) {
    invalid.reportValidity();
    invalid.focus();
    return;
  }
  const receipt = form.querySelector("[data-enquiry-receipt]");
  receipt.hidden = false;
  receipt.focus();
});

/** Empty the desk and start again. The destination is named rather than left to
 *  the layer's own focus return: the plate closes back onto the control that
 *  opened it, and the field a visitor starting again starts in is the first
 *  one. */
function discardEnquiry() {
  if (!form) return;
  form.reset();
  const receipt = form.querySelector("[data-enquiry-receipt]");
  if (receipt) receipt.hidden = true;
  syncDiscard();
  form.querySelector("input, textarea")?.focus();
}

/* ── ui/accordion-disclosure ──────────────────────────────────────────────
   The FAQ rows and the header's menu. Both are native `<details>`; the module
   reads which rendering it is from the element and adds the one row the element
   does not give — Escape from inside collapses it and focus goes back to the
   summary. */

for (const disclosure of document.querySelectorAll('[data-part="accordion-disclosure"]')) {
  mountAccordionDisclosure(disclosure);
}

/* ── ui/dialog ────────────────────────────────────────────────────────────
   Every plate in the document, with its own three controls. */

for (const plate of document.querySelectorAll('[data-part="dialog"]')) {
  /* The safe answer takes focus, not the first control in the surface — which
     is the header's close button, and which is what the layer would pick on its
     own. A reader who opened the question by accident and pressed Enter has
     kept what they typed. The React edition names the same destination through
     `initialFocus` (`src/components/enquiry-form.tsx`); a behaviour the two
     editions answered differently would be a behaviour neither of them has. */
  const layer = mountDialog(plate, {
    initialFocus: () => plate.querySelector("[data-dialog-keep]"),
  });
  plate.querySelector("[data-dialog-close]")?.addEventListener("click", () => layer.setOpen(false));
  plate.querySelector("[data-dialog-keep]")?.addEventListener("click", () => layer.setOpen(false));
  plate.querySelector("[data-dialog-discard]")?.addEventListener("click", () => {
    layer.setOpen(false);
    discardEnquiry();
  });
}
