import { cn } from "@/lib/cn";
import type { ComponentProps } from "react";

/** The one solid button: ink on paper, inverts on hover, square corners. */
export function TextButton({ className, type = "button", ...props }: ComponentProps<"button">) {
  return (
    <button
      type={type}
      className={cn(
        "min-h-13 border border-ink bg-ink px-6 text-left font-medium text-paper transition-colors duration-300 hover:bg-transparent hover:text-ink disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
