/* @tt-ui ui/core/react/host.ts library=1.5.1 sha256=79cc11031f177d4e6851dae7a7def328b5e4d0f1817c2ab0de6066c1f69bdf85
 * Vendored verbatim; do not edit. `bun run ui sync <slug>` re-vendors it;
 * `bun run ui eject <part> --theme <slug>` makes it yours. */
"use client";

/**
 * Where a layer's DOM actually goes — a theme config axis, never a library
 * opinion.
 *
 * The catalog contains both answers, each documented, each right for its theme:
 *
 *   **atrium portals nothing** (`ui/overlay.tsx:24-32`). The marketplace
 *   preview scopes the whole token table to `.tt-atrium` and applies the font
 *   classes on the same wrapper, so a layer portalled to `document.body`
 *   renders outside the theme entirely — unthemed colour, OS font, in the one
 *   surface every buyer looks at first. The cost is one rule: a modal may not be
 *   opened from inside a `contain: paint` scroller, because containment clips
 *   fixed descendants.
 *
 *   **switchyard portals to the nearest theme host** (`ui/overlay.ts:28`):
 *   `.closest(".tt-switchyard") ?? document.body`. Same reasoning about the
 *   preview, opposite trade: it escapes any clipping ancestor, at the cost of a
 *   portal.
 *
 * A library that picked one would be wrong in fourteen themes about half the
 * time, so it picks neither: the policy is a value in the theme's
 * `ui.config.ts` and travels into every part as a prop. That is also why this
 * returns an `HTMLElement | null` and does no portalling itself — `null` means
 * *render in place*, and the skeleton's one-line `target ? createPortal(tree,
 * target) : tree` is the only place `react-dom` is imported.
 *
 * WHY IT IS STATE AND NOT A REF READ. The host cannot be resolved during
 * render: on the server there is no DOM, and on the client the trigger's ref is
 * null until after commit. Resolving in an effect and storing the result gives
 * one extra render on first open and a correct answer; reading a ref during
 * render gives a hydration mismatch and an intermittently correct one.
 *
 * The `document.body` fallback is switchyard's and is kept as the tree has it,
 * with its risk named: it fires only when the trigger is detached or genuinely
 * outside the scope, and in the preview it is the unthemed case atrium warns
 * about. A theme whose triggers can sit outside its own wrapper should be on
 * `"inline"`.
 */

import { useEffect, useState, type RefObject } from "react";

export type LayerHost = "inline" | "nearest-host";

export function useLayerHost(
  policy: LayerHost,
  /**
   * Where the scope search starts. Optional, because three parts take no
   * trigger of their own — a dialog's is the call site's, a sheet's likewise, a
   * command palette is opened by a keystroke — and each of them had grown its
   * own module-level `EMPTY_REF` constant to satisfy a required parameter. One
   * shape, one place: `null` or an empty ref both mean "search from the body".
   */
  trigger: RefObject<HTMLElement | null> | null | undefined,
  scope: string,
  /**
   * Whether the layer is currently wanted. **Pass it.**
   *
   * A ref is not reactive, so an effect keyed only on `[policy, trigger, scope]`
   * resolves the host **once, at mount**, when `trigger.current` is still null —
   * and falls back to `document.body`. For a layer whose trigger is fixed
   * markup that is harmless, because the ref is attached before the effect
   * runs. For a layer whose trigger is decided *at open time* — the chip you
   * just clicked, the row you just chose — it is not: the portal lands outside
   * the theme's scope class and every token in the panel resolves to whatever
   * the host page defines.
   *
   * That is not a subtle bug. Greenroom's booking sheet opened from a calendar
   * chip and rendered its whole body in the **marketplace's** dark palette
   * (`--card: #121722` against a theme whose card is `#fffcff`) while its
   * sibling dialog, opened from a button that exists in the markup, was
   * correct. Same config, same policy, different mount.
   *
   * Threading `open` through re-runs the resolution when the trigger actually
   * exists. It **adds** a resolution rather than replacing the one at mount:
   * the first attempt returned early while closed, which left `host` null for
   * the frame in which the layer first opened — so the portal did not exist
   * yet, and the focus-into step had no surface to move into. Resolving at
   * mount *and* on open costs one extra `closest()` and keeps both correct.
   *
   * Optional and defaulting to `true`, so the parts that were already right
   * stay right with no call-site change.
   */
  open = true,
): HTMLElement | null {
  const [host, setHost] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (policy === "inline") {
      setHost(null);
      return;
    }
    const node = trigger?.current ?? null;
    setHost((node?.closest(scope) as HTMLElement | null) ?? document.body);
  }, [policy, trigger, scope, open]);

  return policy === "inline" ? null : host;
}
