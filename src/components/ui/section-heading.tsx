import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  children: React.ReactNode;
  /** Small text aligned to the right edge. */
  aside?: React.ReactNode;
  className?: string;
}

export function SectionHeading({ children, aside, className }: SectionHeadingProps) {
  return (
    <div className={cn("flex items-end justify-between gap-6", className)}>
      <h2 className="text-title">{children}</h2>
      {aside && <div className="label pb-2 text-right">{aside}</div>}
    </div>
  );
}
