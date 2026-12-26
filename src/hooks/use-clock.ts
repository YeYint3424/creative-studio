"use client";

import { useSyncExternalStore } from "react";

function subscribe(listener: () => void) {
  const timer = setInterval(listener, 1000);
  return () => clearInterval(timer);
}

/** Current HH:MM in a time zone; empty while server rendering. */
export function useClock(timeZone: string): string {
  return useSyncExternalStore(
    subscribe,
    () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone,
      }).format(new Date()),
    () => "",
  );
}
