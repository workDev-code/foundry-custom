/* @tt-ui ui/core/vanilla/reduced-motion.js library=1.5.1 sha256=0618b7862e9c6ce464d94be8b081928a6fd82451f6bb8b35cbae0ba730b830f5
 * Vendored verbatim; do not edit. `bun run ui sync <slug>` re-vendors it;
 * `bun run ui eject <part> --theme <slug>` makes it yours. */
/**
 * One question, asked from three places, answered here — the twin of
 * `ui/core/react/reduced-motion.ts`.
 *
 * `presence.js` needs it to collapse an exit hold to zero frames and
 * `toast-queue.js` needs it to stop auto-expiry. Both hand-written editions
 * carry their own copy of the media query
 * (`themes/atrium/html/src/js/main.js:78` as `REDUCED()`,
 * `themes/appetite/html/src/js/main.js:275` inline in the toast), which is two
 * predicates that must not disagree: if presence says "no exit hold" and the
 * toast queue says "still expiring", a reduced-motion reader gets a layer that
 * is gone and a receipt that is not.
 *
 * **Read, never subscribed to.** A preference that flips in the 150ms between a
 * close starting and finishing is not a case worth a listener, and a
 * synchronous read is what lets `presence.js` decide inside the call that
 * started the close rather than a tick later. A theme whose *appearance* must
 * react to the preference does it in CSS with `motion-safe:` / `motion-reduce:`,
 * which is layer 3 and stays layer 3.
 *
 * @returns {boolean}
 */
export function prefersReducedMotion() {
  return (
    typeof matchMedia === "function" &&
    matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
