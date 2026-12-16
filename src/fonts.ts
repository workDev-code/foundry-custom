import localFont from "next/font/local";

/**
 * Foundry's three shipped roles (themes/CONTRACT.md § Typeface contract).
 *
 * Self-hosted, latin-subset, OFL 1.1, loaded with `next/font/local` —
 * `next/font/google` is forbidden in themes because build-time fetching breaks
 * the offline-zip guarantee. Every file in `src/fonts/` ships in the download
 * alongside its verbatim licence.
 *
 * `adjustFontFallback` synthesises a metric-matched fallback face from the
 * named system font, so the swap from fallback to webfont does not reflow the
 * page — the fallback discipline the contract asks for.
 */

/** Display. Variable with a real `opsz` axis (9–144) plus `SOFT` and `WONK`, so
 * the H1 is *set* at 81px rather than a 16px face scaled up. Display only. */
export const fraunces = localFont({
  src: "./fonts/Fraunces-Variable.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-fraunces",
  adjustFontFallback: "Times New Roman",
  fallback: ["Iowan Old Style", "Georgia", "Times New Roman", "serif"],
});

/** Text. A grotesque out of mid-century American signage — industrial ancestry
 * for the arch and the foundry, and neutral enough not to fight the serif. */
export const archivo = localFont({
  src: "./fonts/Archivo-Variable.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-archivo",
  adjustFontFallback: "Arial",
  fallback: [
    "ui-sans-serif",
    "system-ui",
    "-apple-system",
    "Segoe UI",
    "Roboto",
    "Helvetica Neue",
    "Arial",
    "sans-serif",
  ],
});

/** Mono. Foundry's second voice, not a code font: every eyebrow, every tracked
 * label, every deliverables list and every spec cell is set in it. Plex Mono is
 * not published as a variable font, so the two used weights ship as statics. */
export const plexMono = localFont({
  src: [
    { path: "./fonts/IBMPlexMono-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/IBMPlexMono-Medium.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
  variable: "--font-plex-mono",
  adjustFontFallback: false,
  fallback: [
    "ui-monospace",
    "SFMono-Regular",
    "SF Mono",
    "Menlo",
    "Consolas",
    "Liberation Mono",
    "monospace",
  ],
});

/**
 * Vietnamese fallbacks. The Latin faces above carry no Vietnamese precomposed
 * letters (ă, đ, ơ, ư, the tone-marked vowels), so each family gets a Vietnamese
 * subset as a second face in its stack. The browser falls back per character,
 * so Latin text keeps the primary face and only Vietnamese glyphs use these.
 * Subsets are from Fontsource (OFL 1.1), keeping the variable axes.
 */
export const frauncesVi = localFont({
  src: "./fonts/Fraunces-Vietnamese.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-fraunces-vi",
  adjustFontFallback: false,
});

export const archivoVi = localFont({
  src: "./fonts/Archivo-Vietnamese.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-archivo-vi",
  adjustFontFallback: false,
});

export const plexMonoVi = localFont({
  src: [
    { path: "./fonts/IBMPlexMono-Vietnamese-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/IBMPlexMono-Vietnamese-Medium.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
  variable: "--font-plex-mono-vi",
  adjustFontFallback: false,
});

/**
 * The one load-bearing export (ops/design/fonts-enablement-2026-08-13.md): a
 * single space-separated string of the `next/font` variable classNames. The
 * generated standalone layout puts it on `<html>`; the marketplace preview
 * appends it to the `.tt-foundry` wrapper, which is the same element that
 * declares the `--font-*` tokens, so the `var()` indirection resolves there.
 */
export const fontClassName = `${fraunces.variable} ${archivo.variable} ${plexMono.variable} ${frauncesVi.variable} ${archivoVi.variable} ${plexMonoVi.variable}`;
