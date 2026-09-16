/* Foundry's cross-part UI knobs — theme-owned, read by every recipe beside it.
 *
 * Nothing here is new. Every value was already decided somewhere else and was
 * being retyped: the focus ring appears in twenty-two files, the 150ms feedback
 * duration lives in `theme.css` as `--duration-feedback`, and the portal policy
 * was a sentence in AGENTS.md that nothing read. One file now, and the recipes
 * read it.
 *
 * Two of the five are worth reading before they are changed.
 *
 * `layerHost: "inline"`. The marketplace preview scopes every token to a
 * `.tt-foundry` wrapper, so a layer portalled to `document.body` would leave the
 * palette, the mode and the three type ladders behind and paint as unstyled
 * browser defaults on the preview stage. Foundry's layers are shallow — a
 * question over a form — so there is no clipping ancestor to escape and nothing
 * to buy with a portal. In a buyer's own app the tokens sit on `:root` and
 * `"nearest-host"` is safe.
 *
 * `motion.close: 0`, and it is the theme's whole personality in one number.
 * Print is placed, not moved (AGENTS.md § Motion personality): the 2026-08-22
 * transitions.dev audit walked twenty-seven recipes and adopted none, and a
 * dialog that fades out is a dialog that arrives. Zero means `useLayerPresence`
 * holds nothing — the layer is there, and then it is not, and focus is back on
 * the trigger on the same tick. It is also what a reduced-motion reader gets
 * from every other theme, shipped to everyone on purpose.
 */

export const ui = {
  /** Layers render where they are written. See the header. */
  layerHost: "inline" as const,
  /** The token scope `"nearest-host"` would resolve against, kept accurate. */
  scope: ".tt-foundry",
  /**
   * Milliseconds. `micro` and `state` are `--duration-feedback` in `theme.css`,
   * repeated here because a recipe cannot read a custom property; `close` is
   * the layer exit and there is not one.
   */
  motion: { micro: 150, state: 150, close: 0 },
  density: "comfortable" as const,
  /**
   * The ring, at each of the three offsets this theme allows and no fourth
   * (AGENTS.md § Focus): `focus` on a control, `focusRow` on a full-bleed row
   * whose ring would otherwise be clipped by the rule above it, `focusLink` on
   * an inline text link, where the extra 2px clears the descenders.
   */
  focus: "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  focusRow: "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
  focusLink: "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
};
