"use client";

import { useCallback } from "react";

/**
 * Pointer handlers for the `.spotlight-card` / `.spotlight-light` styles in globals.css.
 * Sets --x / --y on the card so the light follows the cursor (or the finger on tap).
 */
export function useSpotlight() {
  const track = useCallback((e: React.PointerEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--y", `${e.clientY - rect.top}px`);
  }, []);

  return { onPointerMove: track, onPointerDown: track };
}
