"use client";

import { GalleryHorizontal, GalleryVertical } from "lucide-react";
import { cn } from "@/lib/cn";
import { setOrientation, useOrientation } from "@/hooks/use-orientation";

const OPTIONS = [
  { value: "vertical", label: "Vertical", Icon: GalleryVertical },
  { value: "horizontal", label: "Horizontal", Icon: GalleryHorizontal },
] as const;

export function OrientationToggle() {
  const orientation = useOrientation();
  return (
    <div role="group" aria-label="Index layout" className="flex">
      {OPTIONS.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          aria-pressed={orientation === value}
          aria-label={label}
          onClick={() => setOrientation(value)}
          className={cn(
            "flex h-11 items-center gap-1.5 px-2 uppercase transition-opacity duration-500 first:-ml-2",
            orientation === value ? "opacity-100" : "opacity-45 hover:opacity-100",
          )}
        >
          <Icon size={13} strokeWidth={1.75} aria-hidden />
          <span className="hidden lg:inline">{label}</span>
        </button>
      ))}
    </div>
  );
}
