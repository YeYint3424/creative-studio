"use client";

import { useSyncExternalStore } from "react";

export type Orientation = "vertical" | "horizontal";

const KEY = "index-orientation";
const listeners = new Set<() => void>();
let current: Orientation | null = null;

function read(): Orientation {
  if (current === null) {
    try {
      current = sessionStorage.getItem(KEY) === "horizontal" ? "horizontal" : "vertical";
    } catch {
      current = "vertical";
    }
  }
  return current;
}

export function setOrientation(next: Orientation) {
  if (next === read()) return;
  current = next;
  try {
    sessionStorage.setItem(KEY, next);
  } catch {
    // Storage can be blocked; the choice still holds until the page reloads.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Shared by the header control and the index, and remembered for the session. */
export function useOrientation(): Orientation {
  return useSyncExternalStore(subscribe, read, () => "vertical");
}
