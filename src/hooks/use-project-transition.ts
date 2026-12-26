"use client";

import { useCallback } from "react";
import { usePageTransition } from "@/components/animations/page-transition";

/** Moves between neighbouring projects. The lock lives in the page transition. */
export function useProjectTransition(previous: string, next: string) {
  const { navigate, isBusy } = usePageTransition();
  const toNext = useCallback(() => navigate(`/projects/${next}`), [navigate, next]);
  const toPrevious = useCallback(
    () => navigate(`/projects/${previous}`, { direction: -1 }),
    [navigate, previous],
  );
  return { toNext, toPrevious, isBusy };
}
