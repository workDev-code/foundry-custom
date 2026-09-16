/* @tt-ui ui/parts/dialog/fixtures.schema.ts library=1.5.1 sha256=0fb64ccf3b4bab5095b466b27887084c7b90bfef8ae0c0d89156d8c1b21b1bd9
 * Vendored verbatim; do not edit. `bun run ui sync <slug>` re-vendors it;
 * `bun run ui eject <part> --theme <slug>` makes it yours. */
/**
 * The SHAPE of a dialog specimen's content. Never a string.
 *
 * The fixture *schema* is required to be shared across themes and the fixture
 * *strings* are forbidden to be (CONTRACT § What is required / forbidden to
 * share): every theme's dialog asks a question about that theme's own domain —
 * an enquiry, a render, a shipment — and a shared sentence is the one kind of
 * convergence no gate can catch, because it lives in a slot
 * `gate:recipe-distance` never reads.
 *
 * Plain data, no `ReactNode`: the same schema describes the HTML edition's
 * fixture, and that edition has no React in it.
 */

import type { DialogSize, DialogTone } from "./dialog.axes";

export interface DialogActionFixture {
  label: string;
  /**
   * What the action *is*, not what it looks like. The theme maps it onto its
   * own button `variant`; `safe` is the way out and, in a confirmation, the
   * one that takes initial focus.
   */
  kind: "safe" | "primary" | "destructive";
}

export interface DialogFixture {
  title: string;
  meta?: string;
  /** One sentence. The `aria-describedby` target. */
  description?: string;
  /** The body, as paragraphs. */
  body: readonly string[];
  /** Rendered into the footer, in order. Two is the usual number. */
  actions: readonly DialogActionFixture[];
  size?: DialogSize;
  tone?: DialogTone;
}
