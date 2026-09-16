/* @tt-ui ui/core/react/reduced-motion.ts library=1.5.1 sha256=a9aca732760f059ed6b8fcf693a52bbce083ca1ab46494f5dd04033a78051714
 * Vendored verbatim; do not edit. `bun run ui sync <slug>` re-vendors it;
 * `bun run ui eject <part> --theme <slug>` makes it yours. */
/**
 * One question, asked from two places, answered here.
 *
 * `presence.ts` needs it to collapse a close to zero frames; `toast-queue.ts`
 * needs it to stop auto-expiry; a part's own `capture.ts` reduced-motion pass
 * never sees either, because it photographs entrances (library.md §1.6). Atrium
 * had the same predicate inline in `overlay.tsx:78-85` and appetite had it
 * again in `toast.tsx`, which is two copies of a media query that must not
 * disagree — if presence says "no exit hold" and the toast queue says "still
 * expiring", a reduced-motion reader gets a layer that is gone and a receipt
 * that is not.
 *
 * **Read, never subscribed to.** Atrium's comment is the reasoning and it
 * stands: a preference that flips in the 150ms between a close starting and
 * finishing is not a case worth a listener, and a synchronous read is what lets
 * `useLayerPresence` decide inside the same effect that started the close
 * rather than a tick later. A part whose *appearance* must react to the
 * preference does it in CSS with `motion-safe:` / `motion-reduce:`, which is
 * layer 3 and stays layer 3.
 *
 * Guarded for the server: every consumer is a client hook, but a skeleton
 * rendered by a server component still evaluates its module scope.
 *
 * (This module is not in library.md §1.6's file list. It exists because the
 * alternative was `toast-queue.ts` importing from `presence.ts` for a fact that
 * has nothing to do with presence — reported as a deviation.)
 */

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
