"use client";

import { useSyncExternalStore } from "react";

/*
  Reports whether a CSS media query matches.

  Built on useSyncExternalStore: the server (and the hydration pass) use
  `false`, then React re-renders with the real value, so there is no
  hydration mismatch even when the result changes what gets rendered.
*/
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}
