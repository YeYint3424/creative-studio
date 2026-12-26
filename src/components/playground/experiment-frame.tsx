import { cn } from "@/lib/cn";
import type { Experiment } from "@/types";

interface ExperimentFrameProps {
  experiment: Experiment;
  children: React.ReactNode;
  className?: string;
}

/** Caption under every experiment: what it is, and what to do with it. */
export function ExperimentFrame({ experiment, children, className }: ExperimentFrameProps) {
  return (
    <section aria-labelledby={`experiment-${experiment.id}`} className={className}>
      {children}
      <div className={cn("page-grid gap-y-1 pt-4")}>
        <h2 id={`experiment-${experiment.id}`} className="col-span-12 text-lead md:col-span-4">
          {experiment.title}
        </h2>
        <p className="col-span-12 max-w-[44ch] md:col-span-5">{experiment.note}</p>
        <p className="col-span-12 text-mute md:col-span-3 md:text-right">{experiment.instruction}</p>
      </div>
    </section>
  );
}
