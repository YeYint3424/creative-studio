"use client";

import { TextButton } from "@/components/ui/text-button";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="page-x flex min-h-svh flex-col items-start justify-end gap-8 pb-8">
      <h1 className="text-title">This page failed to load.</h1>
      <TextButton onClick={reset}>Try again</TextButton>
    </div>
  );
}
