import { image } from "@/lib/image";
import type { Experiment, ImageAsset } from "@/types";

export const experiments: Experiment[] = [
  {
    id: "1",
    kind: "weight",
    title: "Gravity",
    instruction: "Move across the word",
    note: "Letters put on weight as you get close.",
  },
  {
    id: "2",
    kind: "table",
    title: "Kitchen table",
    instruction: "Drag the sheets around",
    note: "Six posters and no fixed composition. Rearrange them until it looks right.",
  },
  {
    id: "3",
    kind: "moire",
    title: "Interference",
    instruction: "Move slowly",
    note: "Two identical sets of rings. All the movement you see is the gap between them.",
  },
  {
    id: "4",
    kind: "trail",
    title: "Contact strip",
    instruction: "Draw with pictures",
    note: "The pointer drops a frame every few centimetres.",
  },
  {
    id: "5",
    kind: "strips",
    title: "Venetian",
    instruction: "Sweep left to right",
    note: "One portrait cut into fourteen slats.",
  },
  {
    id: "6",
    kind: "rows",
    title: "Slowly, slowly",
    instruction: "Scroll",
    note: "The faster you scroll, the harder the rows lean.",
  },
];

export const posters: ImageAsset[] = [
  image("playground/moire.jpg", 1050, 1485, "Black and white interference pattern poster"),
  image("playground/lowercase.jpg", 1050, 1485, "Red poster with one enormous lowercase a"),
  image("playground/quarters.jpg", 1050, 1485, "Poster of black and blue quarter circles"),
  image("playground/slowly.jpg", 1050, 1485, "Poster repeating the word slowly in growing letters"),
  image("playground/pulse.jpg", 1050, 1485, "Poster of vertical black bars of changing height"),
  image("playground/strips.jpg", 1050, 1485, "Portrait poster interrupted by inverted horizontal strips"),
];

export const trailImages: ImageAsset[] = [
  image("playground/curve.jpg", 1500, 1914, ""),
  image("playground/lens.jpg", 1500, 1125, ""),
  image("playground/white.jpg", 1500, 2250, ""),
  image("playground/peaks.jpg", 1500, 996, ""),
  image("playground/ink.jpg", 1500, 2250, ""),
  image("playground/leaf.jpg", 1500, 1000, ""),
];

export const stripsImage: ImageAsset = image(
  "playground/profile.jpg",
  1500,
  2249,
  "A portrait in profile",
);
