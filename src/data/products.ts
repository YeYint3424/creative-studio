import { image } from "@/lib/image";
import type { Product, ProductCategory } from "@/types";

export const productCategories: ProductCategory[] = ["Prints", "Paper", "Objects", "Wear"];

const printDetails = [
  "50 × 70 cm",
  "Two-colour screenprint on 300 g cotton paper",
  "Edition of 80, signed and numbered",
  "Sold unframed, shipped flat",
];

export const products: Product[] = [
  {
    id: "1",
    slug: "interference-print",
    name: "Interference",
    category: "Prints",
    price: 9000,
    description:
      "Two sets of rings printed slightly out of step. It never quite sits still on the wall.",
    details: printDetails,
    images: [
      image("products/print-moire.jpg", 1380, 1725, "Interference print, framed in white paper border"),
      image("products/print-moire-detail.jpg", 1380, 1725, "Close-up of the interference pattern"),
    ],
  },
  {
    id: "2",
    slug: "stoneware-cups",
    name: "Kiln Cups, set of five",
    category: "Objects",
    price: 11500,
    description:
      "Unglazed outside, glazed inside. Thrown in small batches, so the five are close relatives and never twins.",
    details: ["Stoneware", "Sizes from 80 to 350 ml", "Dishwasher safe", "Allow three weeks"],
    images: [image("products/cups.jpg", 1500, 1000, "Five pale stoneware cups grouped on a white surface")],
  },
  {
    id: "3",
    slug: "lowercase-print",
    name: "Lowercase, Loudly",
    category: "Prints",
    price: 9000,
    description: "One letter, as large as the sheet allows. The red took eleven test pulls.",
    details: printDetails,
    images: [
      image("products/print-lowercase.jpg", 1380, 1725, "Red print with a giant lowercase a"),
      image("products/print-lowercase-detail.jpg", 1380, 1725, "Close-up of the lowercase a"),
    ],
  },
  {
    id: "4",
    slug: "layout-notebook",
    name: "Layout Notebook",
    category: "Paper",
    price: 1800,
    description:
      "Wire-bound so it lies flat, blank so it stays out of the way. I get through about four a year.",
    details: ["A5, 120 pages", "100 g uncoated paper", "Wire binding, board back"],
    images: [image("products/notebook.jpg", 1500, 2250, "White wire-bound notebook with a pencil")],
  },
  {
    id: "5",
    slug: "quarters-print",
    name: "Quarters",
    category: "Prints",
    price: 9500,
    description:
      "Thirty-five tiles, four shapes and a dice roll for each. This was the ninth roll.",
    details: printDetails,
    images: [
      image("products/print-quarters.jpg", 1380, 1725, "Print of black and blue quarter circles"),
      image("products/print-quarters-detail.jpg", 1380, 1725, "Close-up of the geometric tiles"),
    ],
  },
  {
    id: "6",
    slug: "carry-all-tote",
    name: "Carry-All Tote",
    category: "Wear",
    price: 3200,
    description: "Sized for an A3 portfolio and a loaf of bread. No logo, inside or out.",
    details: ["Heavy cotton canvas", "42 × 46 cm", "Handles long enough for a winter coat"],
    images: [image("products/tote.jpg", 1500, 2250, "Plain brown canvas tote bag hanging on a wall")],
  },
  {
    id: "7",
    slug: "six-weights-specimen",
    name: "Six Weights",
    category: "Paper",
    price: 2800,
    description:
      "A type specimen set entirely in overheard sentences. Reads well on trains.",
    details: ["17 × 23 cm, 96 pages", "Thread-sewn, blue cloth-feel cover", "Second printing"],
    images: [image("products/specimen.jpg", 1380, 1725, "Blue type specimen book showing the letters Rr")],
  },
  {
    id: "8",
    slug: "bottle-pair",
    name: "Bottle Pair",
    category: "Objects",
    price: 7800,
    description: "Two slip-cast bottles in graphite. They hold one stem each and prefer it dry.",
    details: ["Porcelain, matte finish", "18 and 21 cm tall", "Not watertight"],
    images: [image("products/bottles.jpg", 1500, 1000, "Two grey ceramic bottles against a dark wall")],
  },
  {
    id: "9",
    slug: "slowly-print",
    name: "Slowly, Slowly",
    category: "Prints",
    price: 9000,
    description: "One word that gets louder on the way down. Hang it near the kettle.",
    details: printDetails,
    images: [
      image("products/print-slowly.jpg", 1380, 1725, "Black print repeating the word slowly"),
      image("products/print-slowly-detail.jpg", 1380, 1725, "Close-up of the repeated lettering"),
    ],
  },
  {
    id: "10",
    slug: "studio-tee",
    name: "Studio Tee",
    category: "Wear",
    price: 3800,
    description: "A heavy white T-shirt that accepts ink stains gracefully.",
    details: ["240 g organic cotton", "One boxy size, fits S to L", "Wash with other white things"],
    images: [image("products/tee.jpg", 1500, 1500, "Person wearing a plain white T-shirt")],
  },
  {
    id: "11",
    slug: "round-vase",
    name: "Round Vase",
    category: "Objects",
    price: 14000,
    description: "Wide shoulders, small mouth. Holds a branch upright without any help.",
    details: ["Stoneware, satin glaze", "28 cm tall", "Watertight"],
    images: [image("products/vase.jpg", 1500, 2250, "Round cream vase on a wooden stand")],
  },
  {
    id: "12",
    slug: "pulse-print",
    name: "Pulse",
    category: "Prints",
    price: 8500,
    description: "Twenty bars that thicken from left to right. Read it like a sentence.",
    details: printDetails,
    images: [
      image("products/print-pulse.jpg", 1380, 1725, "Print of vertical black bars of changing height"),
      image("products/print-pulse-detail.jpg", 1380, 1725, "Close-up of the black bars"),
    ],
  },
];
