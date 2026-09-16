"use client";

import { Moon, Sun } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * The navbar light/dark control — one of Foundry's two client islands.
 *
 * It writes the `dark` class onto the element the theme's tokens are scoped to,
 * and that element is found rather than assumed:
 *
 *   · standalone (the zip)      → `document.documentElement`, which is where
 *                                 README tells you to put the class
 *   · embedded (the marketplace)→ the nearest `.tt-foundry` wrapper, because
 *                                 `<html>` there belongs to the marketplace and
 *                                 seven other themes' stylesheets
 *
 * The choice is remembered in `localStorage` and re-applied on mount, so it
 * survives a navigation in both hosts. A `MutationObserver` keeps the pressed
 * state honest when something *else* changes the mode — the marketplace preview
 * stage flips it from outside, and a control that lies about its own state is
 * worse than no control.
 *
 * Known limitation, and it is the host's to fix: applying a stored choice in an
 * effect means one frame of the other mode on a cold load. The zip's layout can
 * kill that with a two-line inline script — see README, "Dark mode".
 *
 * Note for anyone extending this: Foundry has no `dark:` utilities anywhere,
 * and that is what makes one class enough. Tailwind v4 compiles `dark:` to
 * `prefers-color-scheme` unless the app declares `@custom-variant dark`, so a
 * component written with `dark:` would follow the operating system while this
 * button followed the class — two sources of truth, disagreeing for exactly the
 * user who set a light OS and pressed this. Every dark value in the theme comes
 * from the token block instead.
 */

const STORAGE_KEY = "foundry-mode";

function modeRoot(from: HTMLElement | null): HTMLElement {
  return from?.closest<HTMLElement>(".tt-foundry") ?? document.documentElement;
}

function storedMode(): "light" | "dark" | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw === "light" || raw === "dark" ? raw : null;
  } catch {
    /* storage blocked — the page's current mode is a fine answer */
    return null;
  }
}

type ModeToggleProps = { className?: string };

export function ModeToggle({ className = "" }: ModeToggleProps) {
  const ref = useRef<HTMLButtonElement>(null);
  /* `false` on the server and on the first client render, so hydration matches;
     the effect below immediately replaces it with what the DOM actually says. */
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const root = modeRoot(ref.current);
    /* Embedded, the host owns the mode: the marketplace resolves `?mode=` and
       its own stored choice before this ever mounts, and a theme control that
       re-applied its own memory would silently overrule an explicit link — and
       every screenshot taken through one. So the stored choice is applied only
       where the theme *is* the page; embedded, the toggle reads the DOM and
       changes the mode only when someone presses it. */
    const embedded = root !== document.documentElement;
    const stored = embedded ? null : storedMode();
    if (stored) root.classList.toggle("dark", stored === "dark");
    setDark(root.classList.contains("dark"));

    const observer = new MutationObserver(() => {
      setDark(root.classList.contains("dark"));
    });
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const toggle = useCallback(() => {
    const root = modeRoot(ref.current);
    const next = !root.classList.contains("dark");
    root.classList.toggle("dark", next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
    } catch {
      /* storage blocked — the choice still governs this page */
    }
    setDark(next);
  }, []);

  return (
    <button
      ref={ref}
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      aria-label="Dark mode"
      className={[
        "ramp-quiet inline-flex size-10 shrink-0 items-center justify-center rounded-themed border border-border text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* The one place in Foundry where an icon is the control's label. It is
          carried by aria-label + aria-pressed, and the two states are different
          shapes, so nothing here is signalled by colour alone. */}
      {dark ? (
        <Sun className="size-5" strokeWidth={1.5} aria-hidden="true" />
      ) : (
        <Moon className="size-5" strokeWidth={1.5} aria-hidden="true" />
      )}
    </button>
  );
}
