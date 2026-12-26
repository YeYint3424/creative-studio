"use client";

import { useClock } from "@/hooks/use-clock";

export function LocalTime({ timeZone }: { timeZone: string }) {
  return <span className="tabular-nums">{useClock(timeZone)}</span>;
}
