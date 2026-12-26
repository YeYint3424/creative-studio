import { ExperimentFrame } from "@/components/playground/experiment-frame";
import { ImageTrail } from "@/components/playground/image-trail";
import { LeaningRows } from "@/components/playground/leaning-rows";
import { Moire } from "@/components/playground/moire";
import { PosterTable } from "@/components/playground/poster-table";
import { Venetian } from "@/components/playground/venetian";
import { WeightType } from "@/components/playground/weight-type";
import { experiments, posters, stripsImage, trailImages } from "@/data/playground";
import { pageMetadata } from "@/lib/site";
import type { Experiment, ExperimentKind } from "@/types";

export const metadata = pageMetadata(
  "Playground",
  "Type, posters and motion experiments that nobody asked for.",
  "/playground",
  "/images/playground/quarters.jpg",
);

const stages: Record<ExperimentKind, React.ReactNode> = {
  weight: <WeightType />,
  table: <PosterTable posters={posters} />,
  moire: (
    <div className="aspect-4/3 md:ml-auto md:aspect-video md:w-5/6">
      <Moire />
    </div>
  ),
  trail: <ImageTrail images={trailImages} />,
  strips: (
    <div className="page-grid">
      <div className="col-span-11 md:col-span-6 md:col-start-2">
        <Venetian image={stripsImage} />
      </div>
    </div>
  ),
  rows: <LeaningRows />,
};

export default function PlaygroundPage() {
  return (
    <>
      <h1 className="sr-only">Playground</h1>
      <div className="flex flex-col gap-[clamp(5rem,12vw,12rem)] pt-14 pb-[clamp(5rem,12vw,12rem)]">
        {experiments.map((experiment: Experiment) => (
          <ExperimentFrame key={experiment.id} experiment={experiment}>
            {stages[experiment.kind]}
          </ExperimentFrame>
        ))}
      </div>
    </>
  );
}
