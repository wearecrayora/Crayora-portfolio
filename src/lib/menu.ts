"use client";

import { useSyncExternalStore } from "react";

/**
 * Open state of the full-screen menu, shared by the header (tablet hamburger)
 * and the phone bottom dock (its Menu button), which live in separate trees.
 */
let open = false;
const listeners = new Set<() => void>();

export function setMenuOpen(next: boolean | ((prev: boolean) => boolean)) {
  const value = typeof next === "function" ? next(open) : next;
  if (value === open) return;
  open = value;
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

export const useMenuOpen = () => useSyncExternalStore(subscribe, () => open, () => false);
