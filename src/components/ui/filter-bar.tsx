"use client";

import { cn } from "@/lib/cn";

interface FilterBarProps<T extends string> {
  label: string;
  options: { value: T; count: number }[];
  value: T;
  onChange: (value: T) => void;
}

export function FilterBar<T extends string>({ label, options, value, onChange }: FilterBarProps<T>) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-x-5 gap-y-1 md:gap-x-7">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={cn(
            "min-h-11 text-lg tracking-[-0.02em] transition-colors duration-300 md:min-h-9",
            option.value === value ? "text-ink" : "text-mute hover:text-ink",
          )}
        >
          <span className={cn("border-b", option.value === value ? "border-ink" : "border-transparent")}>
            {option.value}
          </span>
          <sup className="ml-0.5 text-[0.65em] tabular-nums">{option.count}</sup>
        </button>
      ))}
    </div>
  );
}
