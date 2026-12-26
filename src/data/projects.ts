import { image } from "@/lib/image";
import type { Project } from "@/types";

/** Listed in display order. All project stories below are fictional mock copy. */
export const projects: Project[] = [
  {
    id: "1",
    slug: "ard-brand-identity",
    number: "01",
    title: "ARD",
    category: "Brand Identity",
    year: "2026",
    description: "Three letters drawn on a building grid for an architecture practice.",
    introduction:
      "ARD asked for a mark that could be cast in concrete. We drew one that could also survive being a favicon.",
    roles: ["Identity", "Lettering", "Art direction"],
    externalLink: "https://example.com",
    thumbnail: image("projects/ard/steel.jpg", 1700, 1133, "Interlocking steel beams on a dark façade"),
    heroImage: image("projects/ard/steel.jpg", 1700, 1133, "Interlocking steel beams on a dark façade"),
    sections: [
      {
        id: "hero",
        type: "full-width",
        images: [
          image("projects/ard/steel.jpg", 1700, 1133, "Interlocking steel beams on a dark façade"),
        ],
        thumbnail: image("projects/ard/steel.jpg", 1700, 1133, "Interlocking steel beams on a dark façade"),
        layout: { ratio: "16 / 9" },
      },
      {
        id: "film",
        type: "video",
        images: [
          image("projects/ard/film.jpg", 1280, 720, "Quarter circles turning on a grid"),
        ],
        video: "/videos/ard.mp4",
        thumbnail: image("projects/ard/film.jpg", 1280, 720, "Quarter circles turning on a grid"),
        layout: { gap: "tight" },
      },
      {
        id: "towers",
        type: "double",
        images: [
          image("projects/ard/curve.jpg", 1500, 1914, "Curved blue glass towers seen from below"),
          image("projects/ard/cover.jpg", 1500, 2123, "White modular building façade"),
        ],
        thumbnail: image("projects/ard/curve.jpg", 1500, 1914, "Curved blue glass towers seen from below"),
      },
      {
        id: "notes",
        type: "text",
        text: [
          "The practice works on a five-metre structural grid, so the letters do too. Every curve in the mark is a quarter circle whose radius is a multiple of the same unit. The A lost its crossbar early on and nobody missed it.",
        ],
      },
      {
        id: "mark",
        type: "centered",
        images: [
          image("projects/ard/mark.jpg", 1840, 1380, "The ARD mark drawn over its construction grid"),
        ],
        thumbnail: image("projects/ard/mark.jpg", 1840, 1380, "The ARD mark drawn over its construction grid"),
        caption: "The mark on its construction grid",
      },
      {
        id: "facade",
        type: "dark",
        images: [
          image("projects/ard/windows.jpg", 1700, 2232, "Dressed mannequins in the lit windows of a dark building"),
          image("projects/ard/plan.jpg", 1500, 844, "Hands drawing on an architectural plan"),
          image("projects/ard/cover.jpg", 1500, 2123, "White modular building façade"),
        ],
        thumbnail: image("projects/ard/windows.jpg", 1700, 2232, "Dressed mannequins in the lit windows of a dark building"),
        text: ["Seen from the street, the mark is one storey high."],
        layout: { gap: "tight" },
      },
      {
        id: "site",
        type: "asymmetric",
        images: [
          image("projects/ard/plan.jpg", 1500, 844, "Hands drawing on an architectural plan"),
          image("projects/ard/curve.jpg", 1500, 1914, "Curved blue glass towers seen from below"),
        ],
        thumbnail: image("projects/ard/plan.jpg", 1500, 844, "Hands drawing on an architectural plan"),
      },
      {
        id: "posters",
        type: "full-width",
        images: [
          image("projects/ard/posters.jpg", 1840, 1265, "Three ARD exhibition posters in a row"),
        ],
        thumbnail: image("projects/ard/posters.jpg", 1840, 1265, "Three ARD exhibition posters in a row"),
      },
      {
        id: "credits",
        type: "text",
        credits: [
          { role: "Identity and lettering", name: "Odile Renn" },
          { role: "Architecture photography", name: "Teo Marchand" },
          { role: "Screenprinting", name: "Atelier Nord" },
        ],
      },
      {
        id: "details",
        type: "three-column",
        images: [
          image("projects/ard/windows.jpg", 1700, 2232, "Dressed mannequins in the lit windows of a dark building"),
          image("projects/ard/steel.jpg", 1700, 1133, "Interlocking steel beams on a dark façade"),
          image("projects/ard/cover.jpg", 1500, 2123, "White modular building façade"),
        ],
        thumbnail: image("projects/ard/windows.jpg", 1700, 2232, "Dressed mannequins in the lit windows of a dark building"),
      },
    ],
    featured: true,
    previewPosition: { x: 0, y: 0 },
    previewSize: { scale: 1 },
  },
  {
    id: "2",
    slug: "pierre-cathala-creative-direction",
    number: "02",
    title: "Pierre Cathala",
    category: "Creative Direction",
    year: "2026",
    description: "Pictures, words and a calling card for a potter who dislikes all three.",
    introduction:
      "The pots were already right. The job was to photograph them without getting in the way.",
    roles: ["Creative direction", "Copywriting", "Print"],
    externalLink: "https://example.com",
    thumbnail: image("projects/pierre-cathala/vase.jpg", 1500, 2250, "Round cream vase with a branch of leaves"),
    heroImage: image("projects/pierre-cathala/vase.jpg", 1500, 2250, "Round cream vase with a branch of leaves"),
    sections: [
      {
        id: "hero",
        type: "full-width",
        images: [
          image("projects/pierre-cathala/vase.jpg", 1500, 2250, "Round cream vase with a branch of leaves"),
        ],
        thumbnail: image("projects/pierre-cathala/vase.jpg", 1500, 2250, "Round cream vase with a branch of leaves"),
        layout: { ratio: "16 / 9" },
      },
      {
        id: "bottles",
        type: "dark",
        images: [
          image("projects/pierre-cathala/cover.jpg", 1500, 1000, "Two grey ceramic bottles against a dark wall"),
          image("projects/pierre-cathala/plates.jpg", 1500, 1000, "Stacks of blue and black plates"),
          image("projects/pierre-cathala/cups.jpg", 1500, 1000, "Group of pale stoneware cups"),
        ],
        thumbnail: image("projects/pierre-cathala/cover.jpg", 1500, 1000, "Two grey ceramic bottles against a dark wall"),
        text: ["Chosen by weight, in the hand, before anyone looked through a lens."],
        layout: { gap: "tight" },
      },
      {
        id: "wheel",
        type: "asymmetric",
        images: [
          image("projects/pierre-cathala/hero.jpg", 2200, 1317, "Clay-covered hands shaping a pot on a wheel"),
          image("projects/pierre-cathala/vase.jpg", 1500, 2250, "Round cream vase with a branch of leaves"),
        ],
        thumbnail: image("projects/pierre-cathala/hero.jpg", 2200, 1317, "Clay-covered hands shaping a pot on a wheel"),
      },
      {
        id: "card",
        type: "mixed",
        images: [
          image("projects/pierre-cathala/card.jpg", 1840, 1227, "Calling card set in an old-style serif"),
        ],
        thumbnail: image("projects/pierre-cathala/card.jpg", 1840, 1227, "Calling card set in an old-style serif"),
        title: "One card, one afternoon",
        text: [
          "The card carries the only piece of graphic design in the project: a name, a trade, and the one afternoon a week when the kiln is open to visitors.",
        ],
      },
      {
        id: "table",
        type: "double",
        images: [
          image("projects/pierre-cathala/cups.jpg", 1500, 1000, "Group of pale stoneware cups"),
          image("projects/pierre-cathala/plates.jpg", 1500, 1000, "Stacks of blue and black plates"),
        ],
        thumbnail: image("projects/pierre-cathala/cups.jpg", 1500, 1000, "Group of pale stoneware cups"),
      },
      {
        id: "credits",
        type: "text",
        text: [
          "We shot for two days in the workshop with one window and no props beyond a dried stem. The dark wall is the actual wall. Pots were chosen by weight, in the hand, before anyone looked through a lens.",
        ],
        credits: [
          { role: "Creative direction", name: "Odile Renn" },
          { role: "Photography", name: "Salomé Brandt" },
          { role: "Letterpress", name: "Imprimerie Vasseur" },
        ],
      },
      {
        id: "wall",
        type: "screen",
        images: [
          image("projects/pierre-cathala/cover.jpg", 1500, 1000, "Two grey ceramic bottles against a dark wall"),
        ],
        thumbnail: image("projects/pierre-cathala/cover.jpg", 1500, 1000, "Two grey ceramic bottles against a dark wall"),
      },
    ],
    featured: true,
    previewPosition: { x: 0, y: 0 },
    previewSize: { scale: 1 },
  },
  {
    id: "3",
    slug: "lucky-losers-art-direction",
    number: "03",
    title: "Lucky Losers",
    category: "Art Direction",
    year: "2025",
    description: "Campaign for a sportswear label that is proud of coming second.",
    introduction:
      "Every sports brand sells winning. Lucky Losers sells the walk home, in very good trousers.",
    roles: ["Art direction", "Casting", "Type"],
    externalLink: "https://example.com",
    thumbnail: image("projects/lucky-losers/glasses.jpg", 1500, 1000, "Woman adjusting round sunglasses against a yellow wall"),
    heroImage: image("projects/lucky-losers/glasses.jpg", 1500, 1000, "Woman adjusting round sunglasses against a yellow wall"),
    sections: [
      {
        id: "hero",
        type: "full-width",
        images: [
          image("projects/lucky-losers/glasses.jpg", 1500, 1000, "Woman adjusting round sunglasses against a yellow wall"),
        ],
        thumbnail: image("projects/lucky-losers/glasses.jpg", 1500, 1000, "Woman adjusting round sunglasses against a yellow wall"),
        layout: { ratio: "16 / 9" },
      },
      {
        id: "film",
        type: "video",
        images: [
          image("projects/lucky-losers/film.jpg", 1280, 720, "Campaign slogans running in opposite directions"),
        ],
        video: "/videos/lucky-losers.mp4",
        thumbnail: image("projects/lucky-losers/film.jpg", 1280, 720, "Campaign slogans running in opposite directions"),
        layout: { gap: "tight" },
      },
      {
        id: "campaign",
        type: "asymmetric",
        images: [
          image("projects/lucky-losers/poster.jpg", 1610, 2185, "Yellow campaign poster reading Lucky Losers"),
          image("projects/lucky-losers/tracksuit.jpg", 1500, 2076, "Person in a yellow tracksuit on an empty lot"),
        ],
        thumbnail: image("projects/lucky-losers/poster.jpg", 1610, 2185, "Yellow campaign poster reading Lucky Losers"),
      },
      {
        id: "ticket",
        type: "full-width",
        images: [
          image("projects/lucky-losers/ticket.jpg", 1840, 1227, "Invitation designed as a ticket reading Not today"),
        ],
        thumbnail: image("projects/lucky-losers/ticket.jpg", 1840, 1227, "Invitation designed as a ticket reading Not today"),
      },
      {
        id: "type",
        type: "mixed",
        images: [
          image("projects/lucky-losers/tee.jpg", 1500, 1000, "Woman in a black graphic T-shirt against a pink wall"),
        ],
        thumbnail: image("projects/lucky-losers/tee.jpg", 1500, 1000, "Woman in a black graphic T-shirt against a pink wall"),
        title: "Enormous and tiny",
        text: [
          "The type is a single condensed face at two sizes, enormous and tiny. Launch invitations went out as tickets that admit none.",
        ],
        layout: { align: "right" },
      },
      {
        id: "jacket",
        type: "screen",
        images: [
          image("projects/lucky-losers/hero.jpg", 2200, 3300, "Person in a denim jacket and hood laughing by a blue wall"),
        ],
        thumbnail: image("projects/lucky-losers/hero.jpg", 2200, 3300, "Person in a denim jacket and hood laughing by a blue wall"),
      },
      {
        id: "credits",
        type: "text",
        text: [
          "The casting call asked for people who had recently lost something: a match, a bet, a set of keys. We shot them in flat midday colour, one background each, and told nobody to smile.",
        ],
        credits: [
          { role: "Art direction and type", name: "Odile Renn" },
          { role: "Photography", name: "Juno Aldana" },
          { role: "Styling", name: "Mikkel Roos" },
          { role: "Casting", name: "Second Best Casting" },
        ],
      },
      {
        id: "cast",
        type: "three-column",
        images: [
          image("projects/lucky-losers/tracksuit.jpg", 1500, 2076, "Person in a yellow tracksuit on an empty lot"),
          image("projects/lucky-losers/tee.jpg", 1500, 1000, "Woman in a black graphic T-shirt against a pink wall"),
          image("projects/lucky-losers/glasses.jpg", 1500, 1000, "Woman adjusting round sunglasses against a yellow wall"),
        ],
        thumbnail: image("projects/lucky-losers/tracksuit.jpg", 1500, 2076, "Person in a yellow tracksuit on an empty lot"),
      },
    ],
    featured: true,
    previewPosition: { x: 0, y: 0 },
    previewSize: { scale: 1.08 },
  },
  {
    id: "4",
    slug: "revairse-digital-experience",
    number: "04",
    title: "Revairse",
    category: "Digital Experience",
    year: "2025",
    description: "A resale shop where every garment keeps a record of its owners.",
    introduction:
      "Second-hand shops hide the past. Revairse prints it on the label, repairs included.",
    roles: ["Product design", "Interface", "Research"],
    externalLink: "https://example.com",
    thumbnail: image("projects/revairse/coat.jpg", 1500, 2256, "Woman walking in a dark wool coat"),
    heroImage: image("projects/revairse/coat.jpg", 1500, 2256, "Woman walking in a dark wool coat"),
    sections: [
      {
        id: "hero",
        type: "full-width",
        images: [
          image("projects/revairse/coat.jpg", 1500, 2256, "Woman walking in a dark wool coat"),
        ],
        thumbnail: image("projects/revairse/coat.jpg", 1500, 2256, "Woman walking in a dark wool coat"),
        layout: { ratio: "16 / 9", focus: "50% 16%" },
      },
      {
        id: "site",
        type: "full-width",
        images: [
          image("projects/revairse/site.jpg", 1840, 1265, "Revairse homepage headed Worn before"),
        ],
        thumbnail: image("projects/revairse/site.jpg", 1840, 1265, "Revairse homepage headed Worn before"),
        layout: { gap: "tight" },
      },
      {
        id: "window",
        type: "double",
        images: [
          image("projects/revairse/cover.jpg", 1500, 1000, "Clothes hanging behind a shop window"),
          image("projects/revairse/rail.jpg", 1500, 1000, "Neutral clothes on a wooden rail"),
        ],
        thumbnail: image("projects/revairse/cover.jpg", 1500, 1000, "Clothes hanging behind a shop window"),
      },
      {
        id: "passport",
        type: "mixed",
        images: [
          image("projects/revairse/app.jpg", 1840, 1227, "Three phone screens showing a garment's ownership history"),
        ],
        thumbnail: image("projects/revairse/app.jpg", 1840, 1227, "Three phone screens showing a garment's ownership history"),
        title: "A passport for a coat",
        text: [
          "Each piece has a page that reads like a passport: where it was bought, who shortened it, when it was relined. Sellers add an entry in under a minute, and buyers scroll the history before the photographs.",
        ],
      },
      {
        id: "rail",
        type: "dark",
        images: [
          image("projects/revairse/shirts.jpg", 1500, 1000, "Three folded shirts on a wooden board"),
          image("projects/revairse/rail.jpg", 1500, 1000, "Neutral clothes on a wooden rail"),
          image("projects/revairse/coat.jpg", 1500, 2256, "Woman walking in a dark wool coat"),
        ],
        thumbnail: image("projects/revairse/shirts.jpg", 1500, 1000, "Three folded shirts on a wooden board"),
        text: ["Bought in Ghent. Shortened in Lyon. Relined twice."],
      },
      {
        id: "credits",
        type: "text",
        text: [
          "The interface is mostly lists. We kept decoration out so that the clothes, which arrive in every colour and condition, could look like themselves.",
        ],
        credits: [
          { role: "Product and interface design", name: "Odile Renn" },
          { role: "Development", name: "Kasimir Lund" },
          { role: "Research", name: "Ines Okoye" },
        ],
      },
      {
        id: "wardrobe",
        type: "three-column",
        images: [
          image("projects/revairse/shirts.jpg", 1500, 1000, "Three folded shirts on a wooden board"),
          image("projects/revairse/coat.jpg", 1500, 2256, "Woman walking in a dark wool coat"),
          image("projects/revairse/rail.jpg", 1500, 1000, "Neutral clothes on a wooden rail"),
        ],
        thumbnail: image("projects/revairse/shirts.jpg", 1500, 1000, "Three folded shirts on a wooden board"),
      },
    ],
    featured: true,
    previewPosition: { x: 0, y: 0 },
    previewSize: { scale: 0.94 },
  },
  {
    id: "5",
    slug: "nicolas-rollin-portfolio-design",
    number: "05",
    title: "Nicolas Rollin",
    category: "Portfolio Design",
    year: "2025",
    description: "A photographer’s website sorted by altitude.",
    introduction:
      "Nicolas photographs weather. His archive has no themes or series, but every frame has a height above sea level.",
    roles: ["Design", "Front-end", "Picture editing"],
    externalLink: "https://example.com",
    thumbnail: image("projects/nicolas-rollin/cover.jpg", 1500, 996, "Jagged mountain peaks in black and white"),
    heroImage: image("projects/nicolas-rollin/cover.jpg", 1500, 996, "Jagged mountain peaks in black and white"),
    sections: [
      {
        id: "hero",
        type: "full-width",
        images: [
          image("projects/nicolas-rollin/cover.jpg", 1500, 996, "Jagged mountain peaks in black and white"),
        ],
        thumbnail: image("projects/nicolas-rollin/cover.jpg", 1500, 996, "Jagged mountain peaks in black and white"),
        layout: { ratio: "16 / 9" },
      },
      {
        id: "film",
        type: "video",
        images: [
          image("projects/nicolas-rollin/film.jpg", 1280, 720, "Photographs drifting past an altitude counter"),
        ],
        video: "/videos/nicolas-rollin.mp4",
        thumbnail: image("projects/nicolas-rollin/film.jpg", 1280, 720, "Photographs drifting past an altitude counter"),
        layout: { gap: "tight" },
      },
      {
        id: "altitude",
        type: "text",
        title: "0 to 3,200 metres",
        text: [
          "So the site sorts by altitude. Visitors start at the coast and climb, and the page counts metres in place of a scrollbar. Pictures get sparser near the top, the way everything does.",
        ],
      },
      {
        id: "ridge",
        type: "full-width",
        images: [
          image("projects/nicolas-rollin/ridge.jpg", 1500, 894, "Green ridge under low morning cloud"),
        ],
        thumbnail: image("projects/nicolas-rollin/ridge.jpg", 1500, 894, "Green ridge under low morning cloud"),
      },
      {
        id: "road",
        type: "double",
        images: [
          image("projects/nicolas-rollin/road.jpg", 1500, 2250, "Road running into red desert mountains"),
          image("projects/nicolas-rollin/contact.jpg", 1725, 2156, "Black and white contact sheet of landscapes"),
        ],
        thumbnail: image("projects/nicolas-rollin/road.jpg", 1500, 2250, "Road running into red desert mountains"),
      },
      {
        id: "site",
        type: "centered",
        images: [
          image("projects/nicolas-rollin/site.jpg", 1840, 1265, "Portfolio website with photographs scattered by altitude"),
        ],
        thumbnail: image("projects/nicolas-rollin/site.jpg", 1840, 1265, "Portfolio website with photographs scattered by altitude"),
      },
      {
        id: "credits",
        type: "text",
        text: [
          "The contact sheets are public too. Seeing the eleven frames that did not work makes the twelfth one better.",
        ],
        credits: [
          { role: "Design and front-end", name: "Odile Renn" },
          { role: "Photography", name: "Nicolas Rollin" },
        ],
      },
      {
        id: "castle",
        type: "asymmetric",
        images: [
          image("projects/nicolas-rollin/hero.jpg", 2200, 1469, "Castle emerging from fog among forested hills"),
          image("projects/nicolas-rollin/road.jpg", 1500, 2250, "Road running into red desert mountains"),
        ],
        thumbnail: image("projects/nicolas-rollin/hero.jpg", 2200, 1469, "Castle emerging from fog among forested hills"),
      },
    ],
    featured: true,
    previewPosition: { x: 0, y: 0 },
    previewSize: { scale: 1 },
  },
  {
    id: "6",
    slug: "rue-saint-abel-branding",
    number: "06",
    title: "Rue Saint Abel",
    category: "Branding",
    year: "2024",
    description: "A furniture house named after a street that does not exist.",
    introduction:
      "There is no Rue Saint Abel in Paris. The founders wanted customers to look for it anyway.",
    roles: ["Branding", "Naming", "Signage"],
    externalLink: "https://example.com",
    thumbnail: image("projects/rue-saint-abel/chair.jpg", 1500, 2253, "White tufted chair in a white room"),
    heroImage: image("projects/rue-saint-abel/chair.jpg", 1500, 2253, "White tufted chair in a white room"),
    sections: [
      {
        id: "hero",
        type: "full-width",
        images: [
          image("projects/rue-saint-abel/chair.jpg", 1500, 2253, "White tufted chair in a white room"),
        ],
        thumbnail: image("projects/rue-saint-abel/chair.jpg", 1500, 2253, "White tufted chair in a white room"),
        layout: { ratio: "16 / 9", focus: "50% 60%" },
      },
      {
        id: "sign",
        type: "full-width",
        images: [
          image("projects/rue-saint-abel/plate.jpg", 1840, 1227, "Green enamel street sign reading Rue Saint Abel"),
        ],
        thumbnail: image("projects/rue-saint-abel/plate.jpg", 1840, 1227, "Green enamel street sign reading Rue Saint Abel"),
        layout: { gap: "tight" },
      },
      {
        id: "street",
        type: "mixed",
        images: [
          image("projects/rue-saint-abel/label.jpg", 1725, 2156, "Poster of a white chair titled Assis"),
        ],
        thumbnail: image("projects/rue-saint-abel/label.jpg", 1725, 2156, "Poster of a white chair titled Assis"),
        title: "Assis, Accoudé, Avachi",
        text: [
          "Each chair is named for a way of sitting. Labels, invoices and swing tags all borrow the sign’s green and its slightly formal tone.",
        ],
      },
      {
        id: "rooms",
        type: "double",
        images: [
          image("projects/rue-saint-abel/studio.jpg", 1500, 1000, "Showroom with moulded chairs around a table"),
          image("projects/rue-saint-abel/salon.jpg", 1500, 1000, "Grey sofa with blue cushions by a bright window"),
        ],
        thumbnail: image("projects/rue-saint-abel/studio.jpg", 1500, 1000, "Showroom with moulded chairs around a table"),
      },
      {
        id: "showroom",
        type: "dark",
        images: [
          image("projects/rue-saint-abel/salon.jpg", 1500, 1000, "Grey sofa with blue cushions by a bright window"),
          image("projects/rue-saint-abel/chair.jpg", 1500, 2253, "White tufted chair in a white room"),
          image("projects/rue-saint-abel/studio.jpg", 1500, 1000, "Showroom with moulded chairs around a table"),
        ],
        thumbnail: image("projects/rue-saint-abel/salon.jpg", 1500, 1000, "Grey sofa with blue cushions by a bright window"),
        text: ["Once a month somebody asks for directions to the rest of the street."],
      },
      {
        id: "credits",
        type: "text",
        text: [
          "The logo is an enamel street sign, manufactured by the people who make the real ones. It hangs outside the showroom, and once a month somebody asks for directions to the rest of the street.",
        ],
        credits: [
          { role: "Branding and naming", name: "Odile Renn" },
          { role: "Enamel", name: "Émaillerie du Rhône" },
          { role: "Photography", name: "Teo Marchand" },
        ],
      },
      {
        id: "chair",
        type: "centered",
        images: [
          image("projects/rue-saint-abel/chair.jpg", 1500, 2253, "White tufted chair in a white room"),
        ],
        thumbnail: image("projects/rue-saint-abel/chair.jpg", 1500, 2253, "White tufted chair in a white room"),
      },
    ],
    featured: true,
    previewPosition: { x: 0.06, y: -0.03 },
    previewSize: { scale: 0.9 },
  },
  {
    id: "7",
    slug: "jean-khamkwan-photography",
    number: "07",
    title: "Jean Khamkwan",
    category: "Photography",
    year: "2024",
    description: "A portrait series lit by one lamp and a lot of patience.",
    introduction:
      "Jean asks every sitter to stay until they get bored. The good picture is usually the one after that.",
    roles: ["Picture editing", "Exhibition", "Book design"],
    externalLink: "https://example.com",
    thumbnail: image("projects/jean-khamkwan/halo.jpg", 1700, 1700, "Young woman with full natural hair in soft pink light"),
    heroImage: image("projects/jean-khamkwan/halo.jpg", 1700, 1700, "Young woman with full natural hair in soft pink light"),
    sections: [
      {
        id: "hero",
        type: "full-width",
        images: [
          image("projects/jean-khamkwan/halo.jpg", 1700, 1700, "Young woman with full natural hair in soft pink light"),
        ],
        thumbnail: image("projects/jean-khamkwan/halo.jpg", 1700, 1700, "Young woman with full natural hair in soft pink light"),
        layout: { ratio: "16 / 9", focus: "50% 35%" },
      },
      {
        id: "sitters",
        type: "dark",
        images: [
          image("projects/jean-khamkwan/portrait.jpg", 1700, 2550, "Woman with short hair and a white collar, hand at her chin"),
          image("projects/jean-khamkwan/coat.jpg", 1700, 2550, "Person in a camel coat on stone steps"),
          image("projects/jean-khamkwan/white.jpg", 1700, 2558, "Woman in white with her arms raised over her head"),
          image("projects/jean-khamkwan/halo.jpg", 1700, 1700, "Young woman with full natural hair in soft pink light"),
        ],
        thumbnail: image("projects/jean-khamkwan/portrait.jpg", 1700, 2550, "Woman with short hair and a white collar, hand at her chin"),
        text: ["First name, time of day, minutes waited."],
        layout: { gap: "tight" },
      },
      {
        id: "awa",
        type: "asymmetric",
        images: [
          image("projects/jean-khamkwan/portrait.jpg", 1700, 2550, "Woman with short hair and a white collar, hand at her chin"),
          image("projects/jean-khamkwan/coat.jpg", 1700, 2550, "Person in a camel coat on stone steps"),
        ],
        thumbnail: image("projects/jean-khamkwan/portrait.jpg", 1700, 2550, "Woman with short hair and a white collar, hand at her chin"),
      },
      {
        id: "edit",
        type: "text",
        title: "Four hundred frames, twenty-two prints",
        text: [
          "We edited four hundred frames down to twenty-two and hung them in the order they were taken. Nothing is cropped. The background colour is whatever wall was closest to the window.",
        ],
      },
      {
        id: "white",
        type: "screen",
        images: [
          image("projects/jean-khamkwan/white.jpg", 1700, 2558, "Woman in white with her arms raised over her head"),
        ],
        thumbnail: image("projects/jean-khamkwan/white.jpg", 1700, 2558, "Woman in white with her arms raised over her head"),
      },
      {
        id: "credits",
        type: "text",
        text: [
          "The book and the exhibition share one caption style: first name, time of day, minutes waited.",
        ],
        credits: [
          { role: "Picture editing and design", name: "Odile Renn" },
          { role: "Photography", name: "Jean Khamkwan" },
          { role: "Printing", name: "Atelier Nord" },
        ],
      },
      {
        id: "wall",
        type: "three-column",
        images: [
          image("projects/jean-khamkwan/coat.jpg", 1700, 2550, "Person in a camel coat on stone steps"),
          image("projects/jean-khamkwan/portrait.jpg", 1700, 2550, "Woman with short hair and a white collar, hand at her chin"),
          image("projects/jean-khamkwan/white.jpg", 1700, 2558, "Woman in white with her arms raised over her head"),
        ],
        thumbnail: image("projects/jean-khamkwan/coat.jpg", 1700, 2550, "Person in a camel coat on stone steps"),
      },
    ],
    featured: true,
    previewPosition: { x: 0, y: 0 },
    previewSize: { scale: 0.92 },
  },
  {
    id: "8",
    slug: "jess-dalton-art-direction",
    number: "08",
    title: "Jess Dalton",
    category: "Art Direction",
    year: "2024",
    description: "Jewellery photographed the way evidence is.",
    introduction:
      "Jess makes heavy things for small bones. We photographed them with hard light and no velvet.",
    roles: ["Art direction", "Campaign", "Voice"],
    externalLink: "https://example.com",
    thumbnail: image("projects/jess-dalton/rings.jpg", 1700, 2550, "Two gold rings on a stone, crossed by hard shadows"),
    heroImage: image("projects/jess-dalton/rings.jpg", 1700, 2550, "Two gold rings on a stone, crossed by hard shadows"),
    sections: [
      {
        id: "hero",
        type: "full-width",
        images: [
          image("projects/jess-dalton/rings.jpg", 1700, 2550, "Two gold rings on a stone, crossed by hard shadows"),
        ],
        thumbnail: image("projects/jess-dalton/rings.jpg", 1700, 2550, "Two gold rings on a stone, crossed by hard shadows"),
        layout: { ratio: "16 / 9" },
      },
      {
        id: "bracelet",
        type: "full-width",
        images: [
          image("projects/jess-dalton/bracelet.jpg", 1700, 1128, "Diamond bracelet on black, reflected below"),
        ],
        thumbnail: image("projects/jess-dalton/bracelet.jpg", 1700, 1128, "Diamond bracelet on black, reflected below"),
        layout: { gap: "tight" },
      },
      {
        id: "gold",
        type: "double",
        images: [
          image("projects/jess-dalton/chain.jpg", 1700, 2270, "Gold chain bracelet resting on an open magazine"),
          image("projects/jess-dalton/pendant.jpg", 1700, 2550, "Crescent pendant and blue stone on gold chains"),
        ],
        thumbnail: image("projects/jess-dalton/chain.jpg", 1700, 2270, "Gold chain bracelet resting on an open magazine"),
      },
      {
        id: "facts",
        type: "mixed",
        images: [
          image("projects/jess-dalton/pearls.jpg", 1700, 1133, "Pearl necklace in an open box"),
        ],
        thumbnail: image("projects/jess-dalton/pearls.jpg", 1700, 1133, "Pearl necklace in an open box"),
        title: "Weight, metal, maker, hours",
        text: [
          "The brand voice is a list of facts: weight, metal, who made it, how long it took.",
        ],
      },
      {
        id: "shadow",
        type: "screen",
        images: [
          image("projects/jess-dalton/rings.jpg", 1700, 2550, "Two gold rings on a stone, crossed by hard shadows"),
        ],
        thumbnail: image("projects/jess-dalton/rings.jpg", 1700, 2550, "Two gold rings on a stone, crossed by hard shadows"),
      },
      {
        id: "credits",
        type: "text",
        text: [
          "Every piece was shot at true size, so the campaign posters are also a size guide. The shadows are real and were moved around with a window blind.",
        ],
        credits: [
          { role: "Art direction", name: "Odile Renn" },
          { role: "Photography", name: "Salomé Brandt" },
          { role: "Set", name: "Mikkel Roos" },
        ],
      },
      {
        id: "evidence",
        type: "dark",
        images: [
          image("projects/jess-dalton/pendant.jpg", 1700, 2550, "Crescent pendant and blue stone on gold chains"),
          image("projects/jess-dalton/bracelet.jpg", 1700, 1128, "Diamond bracelet on black, reflected below"),
          image("projects/jess-dalton/chain.jpg", 1700, 2270, "Gold chain bracelet resting on an open magazine"),
        ],
        thumbnail: image("projects/jess-dalton/pendant.jpg", 1700, 2550, "Crescent pendant and blue stone on gold chains"),
        text: ["Shot at true size. The poster is also the size guide."],
      },
    ],
    featured: true,
    previewPosition: { x: -0.05, y: 0.03 },
    previewSize: { scale: 1 },
  },
  {
    id: "9",
    slug: "services-continu-editorial-design",
    number: "09",
    title: "Services Continu",
    category: "Editorial Design",
    year: "2024",
    description: "A publisher whose only magazine is about finishing things.",
    introduction:
      "Services Continu publishes one magazine, twice a year. It covers the last ten per cent of any job.",
    roles: ["Editorial design", "Typography", "Print"],
    externalLink: "https://example.com",
    thumbnail: image("projects/services-continu/museum.jpg", 1700, 1133, "Dark museum gallery hung with gold-framed paintings"),
    heroImage: image("projects/services-continu/museum.jpg", 1700, 1133, "Dark museum gallery hung with gold-framed paintings"),
    sections: [
      {
        id: "hero",
        type: "full-width",
        images: [
          image("projects/services-continu/museum.jpg", 1700, 1133, "Dark museum gallery hung with gold-framed paintings"),
        ],
        thumbnail: image("projects/services-continu/museum.jpg", 1700, 1133, "Dark museum gallery hung with gold-framed paintings"),
        layout: { ratio: "16 / 9" },
      },
      {
        id: "spread",
        type: "centered",
        images: [
          image("projects/services-continu/spread.jpg", 2070, 1380, "Open magazine spread titled When is it done?"),
        ],
        thumbnail: image("projects/services-continu/spread.jpg", 2070, 1380, "Open magazine spread titled When is it done?"),
        caption: "Issue 12, opening spread",
        layout: { gap: "tight" },
      },
      {
        id: "reading",
        type: "double",
        images: [
          image("projects/services-continu/cover.jpg", 1500, 2250, "Open book surrounded by a tunnel of books"),
          image("projects/services-continu/pen.jpg", 1500, 1126, "Fountain pen writing on lined paper"),
        ],
        thumbnail: image("projects/services-continu/cover.jpg", 1500, 2250, "Open book surrounded by a tunnel of books"),
      },
      {
        id: "stop",
        type: "text",
        title: "When is it done?",
        text: [
          "Each issue asks people who make things how they know when to stop. Bookbinders, joiners and a surgeon have answered so far. Text comes first in the flat plan and pictures are commissioned to fit the gaps.",
        ],
      },
      {
        id: "flowers",
        type: "asymmetric",
        images: [
          image("projects/services-continu/flowers.jpg", 1700, 2219, "Dark still life painting of tulips and roses"),
          image("projects/services-continu/pen.jpg", 1500, 1126, "Fountain pen writing on lined paper"),
        ],
        thumbnail: image("projects/services-continu/flowers.jpg", 1700, 2219, "Dark still life painting of tulips and roses"),
      },
      {
        id: "pages",
        type: "full-width",
        images: [
          image("projects/services-continu/pages.jpg", 1500, 1000, "Wall covered with open book pages"),
        ],
        thumbnail: image("projects/services-continu/pages.jpg", 1500, 1000, "Wall covered with open book pages"),
      },
      {
        id: "credits",
        type: "text",
        text: [
          "One serif, two weights, no pull quotes. Covers are printed last, in whatever colour the printer has left on press.",
        ],
        credits: [
          { role: "Editorial design", name: "Odile Renn" },
          { role: "Editor", name: "Clémence Ott" },
          { role: "Printing", name: "Imprimerie Vasseur" },
        ],
      },
      {
        id: "issues",
        type: "three-column",
        images: [
          image("projects/services-continu/cover.jpg", 1500, 2250, "Open book surrounded by a tunnel of books"),
          image("projects/services-continu/flowers.jpg", 1700, 2219, "Dark still life painting of tulips and roses"),
          image("projects/services-continu/museum.jpg", 1700, 1133, "Dark museum gallery hung with gold-framed paintings"),
        ],
        thumbnail: image("projects/services-continu/cover.jpg", 1500, 2250, "Open book surrounded by a tunnel of books"),
      },
    ],
    featured: true,
    previewPosition: { x: 0, y: 0 },
    previewSize: { scale: 1.1 },
  },
  {
    id: "10",
    slug: "martin-cantonny-branding",
    number: "10",
    title: "Martin Cantonny",
    category: "Branding",
    year: "2023",
    description: "Identity for a watch repairer who will not sell you a new one.",
    introduction:
      "Martin fixes things that tick. The identity had to look as if it had been serviced regularly since 1960.",
    roles: ["Branding", "Lettering", "Packaging"],
    externalLink: "https://example.com",
    thumbnail: image("projects/martin-cantonny/steel.jpg", 1700, 2550, "Steel watch on a red leather book"),
    heroImage: image("projects/martin-cantonny/steel.jpg", 1700, 2550, "Steel watch on a red leather book"),
    sections: [
      {
        id: "hero",
        type: "full-width",
        images: [
          image("projects/martin-cantonny/steel.jpg", 1700, 2550, "Steel watch on a red leather book"),
        ],
        thumbnail: image("projects/martin-cantonny/steel.jpg", 1700, 2550, "Steel watch on a red leather book"),
        layout: { ratio: "16 / 9" },
      },
      {
        id: "drawer",
        type: "dark",
        images: [
          image("projects/martin-cantonny/dial.jpg", 1700, 2506, "Rose gold chronograph against a teal curtain"),
          image("projects/martin-cantonny/amber.jpg", 1700, 2550, "Dropper bottle on a turned wooden stand in leaf shadow"),
          image("projects/martin-cantonny/bottle.jpg", 1700, 2550, "Amber glass bottle on crumpled linen"),
        ],
        thumbnail: image("projects/martin-cantonny/dial.jpg", 1700, 2506, "Rose gold chronograph against a teal curtain"),
        text: ["Date in. Date out. What was wrong."],
        layout: { gap: "tight" },
      },
      {
        id: "counter",
        type: "double",
        images: [
          image("projects/martin-cantonny/dial.jpg", 1700, 2506, "Rose gold chronograph against a teal curtain"),
          image("projects/martin-cantonny/bottle.jpg", 1700, 2550, "Amber glass bottle on crumpled linen"),
        ],
        thumbnail: image("projects/martin-cantonny/dial.jpg", 1700, 2506, "Rose gold chronograph against a teal curtain"),
      },
      {
        id: "numerals",
        type: "mixed",
        images: [
          image("projects/martin-cantonny/amber.jpg", 1700, 2550, "Dropper bottle on a turned wooden stand in leaf shadow"),
        ],
        thumbnail: image("projects/martin-cantonny/amber.jpg", 1700, 2550, "Dropper bottle on a turned wooden stand in leaf shadow"),
        title: "One weight is enough",
        text: [
          "The logotype is drawn from the numerals on a dial he keeps in his drawer. It comes in one weight, because a second one would need explaining.",
        ],
        layout: { align: "right" },
      },
      {
        id: "credits",
        type: "text",
        text: [
          "Repairs return in a plain box with a stamped card: date in, date out, what was wrong. Most customers keep the card.",
        ],
        credits: [
          { role: "Branding", name: "Odile Renn" },
          { role: "Photography", name: "Teo Marchand" },
          { role: "Letterpress", name: "Imprimerie Vasseur" },
        ],
      },
      {
        id: "watch",
        type: "screen",
        images: [
          image("projects/martin-cantonny/steel.jpg", 1700, 2550, "Steel watch on a red leather book"),
        ],
        thumbnail: image("projects/martin-cantonny/steel.jpg", 1700, 2550, "Steel watch on a red leather book"),
      },
    ],
    featured: true,
    previewPosition: { x: 0, y: 0 },
    previewSize: { scale: 0.92 },
  },
  {
    id: "11",
    slug: "raw-digital-experience",
    number: "11",
    title: ".Raw",
    category: "Digital Experience",
    year: "2023",
    description: "An image archive that shows files before anyone fixes them.",
    introduction:
      "Unprocessed pictures are flat, noisy and honest. .Raw is a place to look at them on purpose.",
    roles: ["Digital design", "Prototyping", "Motion"],
    externalLink: "https://example.com",
    thumbnail: image("projects/raw/smoke.jpg", 1700, 1133, "Blue and orange ink spreading through water"),
    heroImage: image("projects/raw/smoke.jpg", 1700, 1133, "Blue and orange ink spreading through water"),
    sections: [
      {
        id: "hero",
        type: "full-width",
        images: [
          image("projects/raw/smoke.jpg", 1700, 1133, "Blue and orange ink spreading through water"),
        ],
        thumbnail: image("projects/raw/smoke.jpg", 1700, 1133, "Blue and orange ink spreading through water"),
        layout: { ratio: "16 / 9" },
      },
      {
        id: "film",
        type: "video",
        images: [
          image("projects/raw/film.jpg", 1280, 720, "Ink photograph passing through its edits"),
        ],
        video: "/videos/raw.mp4",
        thumbnail: image("projects/raw/film.jpg", 1280, 720, "Ink photograph passing through its edits"),
        layout: { gap: "tight" },
      },
      {
        id: "edits",
        type: "text",
        title: "Edit 0 of 31",
        text: [
          "Visitors open a file as the sensor saw it, then drag through every edit the photographer made. The last step is often the least interesting.",
        ],
      },
      {
        id: "files",
        type: "double",
        images: [
          image("projects/raw/marble.jpg", 1700, 2550, "Marbled paint in blue, black and coral"),
          image("projects/raw/white.jpg", 1700, 2550, "White curved relief lines"),
        ],
        thumbnail: image("projects/raw/marble.jpg", 1700, 2550, "Marbled paint in blue, black and coral"),
      },
      {
        id: "ink",
        type: "screen",
        images: [
          image("projects/raw/ink.jpg", 1700, 2550, "Blue and red ink clouds in dark water"),
        ],
        thumbnail: image("projects/raw/ink.jpg", 1700, 2550, "Blue and red ink clouds in dark water"),
      },
      {
        id: "strip",
        type: "dark",
        images: [
          image("projects/raw/paint.jpg", 1700, 2267, "Thick strokes of bright paint"),
          image("projects/raw/marble.jpg", 1700, 2550, "Marbled paint in blue, black and coral"),
          image("projects/raw/ink.jpg", 1700, 2550, "Blue and red ink clouds in dark water"),
          image("projects/raw/smoke.jpg", 1700, 1133, "Blue and orange ink spreading through water"),
        ],
        thumbnail: image("projects/raw/paint.jpg", 1700, 2267, "Thick strokes of bright paint"),
        text: ["Controls appear only while something is moving."],
        layout: { gap: "tight" },
      },
      {
        id: "credits",
        type: "text",
        text: [
          "The interface has no colour of its own. Controls appear only while a finger or pointer is moving.",
        ],
        credits: [
          { role: "Digital design", name: "Odile Renn" },
          { role: "Development", name: "Kasimir Lund" },
        ],
      },
      {
        id: "paint",
        type: "asymmetric",
        images: [
          image("projects/raw/paint.jpg", 1700, 2267, "Thick strokes of bright paint"),
          image("projects/raw/white.jpg", 1700, 2550, "White curved relief lines"),
        ],
        thumbnail: image("projects/raw/paint.jpg", 1700, 2267, "Thick strokes of bright paint"),
      },
    ],
    featured: true,
    previewPosition: { x: 0, y: 0 },
    previewSize: { scale: 1 },
  },
  {
    id: "12",
    slug: "brinq-studio-web-design",
    number: "12",
    title: "Brinq Studio",
    category: "Web Design",
    year: "2023",
    description: "An online shop organised like a top drawer.",
    introduction:
      "Brinq sells small objects that people keep within reach. The website had to feel within reach as well.",
    roles: ["Web design", "E-commerce", "Still life"],
    externalLink: "https://example.com",
    thumbnail: image("projects/brinq-studio/flask.jpg", 1500, 2250, "Matte green bottle on a white background"),
    heroImage: image("projects/brinq-studio/flask.jpg", 1500, 2250, "Matte green bottle on a white background"),
    sections: [
      {
        id: "hero",
        type: "full-width",
        images: [
          image("projects/brinq-studio/flask.jpg", 1500, 2250, "Matte green bottle on a white background"),
        ],
        thumbnail: image("projects/brinq-studio/flask.jpg", 1500, 2250, "Matte green bottle on a white background"),
        layout: { ratio: "16 / 9", focus: "50% 30%" },
      },
      {
        id: "film",
        type: "video",
        images: [
          image("projects/brinq-studio/film.jpg", 1280, 720, "Drawer of products opening one at a time"),
        ],
        video: "/videos/brinq-studio.mp4",
        thumbnail: image("projects/brinq-studio/film.jpg", 1280, 720, "Drawer of products opening one at a time"),
        layout: { gap: "tight" },
      },
      {
        id: "site",
        type: "full-width",
        images: [
          image("projects/brinq-studio/site.jpg", 1840, 1265, "Brinq homepage with products packed edge to edge"),
        ],
        thumbnail: image("projects/brinq-studio/site.jpg", 1840, 1265, "Brinq homepage with products packed edge to edge"),
      },
      {
        id: "shelf",
        type: "double",
        images: [
          image("projects/brinq-studio/cover.jpg", 1500, 1090, "Pale smartwatch and strap laid flat on grey"),
          image("projects/brinq-studio/camera.jpg", 1500, 1000, "White instant camera on a grey surface"),
        ],
        thumbnail: image("projects/brinq-studio/cover.jpg", 1500, 1090, "Pale smartwatch and strap laid flat on grey"),
      },
      {
        id: "drawer",
        type: "mixed",
        images: [
          image("projects/brinq-studio/wrist.jpg", 1500, 1090, "Hand holding a minimal white-faced watch"),
        ],
        thumbnail: image("projects/brinq-studio/wrist.jpg", 1500, 1090, "Hand holding a minimal white-faced watch"),
        title: "Nineteen products, no menu",
        text: [
          "The homepage is a single drawer. Things sit edge to edge at their relative sizes, and opening one pushes the others aside. There is no menu because there are only nineteen products.",
        ],
      },
      {
        id: "phones",
        type: "full-width",
        images: [
          image("projects/brinq-studio/phones.jpg", 1840, 1227, "Three phone screens from the Brinq shop"),
        ],
        thumbnail: image("projects/brinq-studio/phones.jpg", 1840, 1227, "Three phone screens from the Brinq shop"),
      },
      {
        id: "credits",
        type: "text",
        text: [
          "Orange does all the talking. It is the drawer, the button, and the inside of the box when it arrives.",
        ],
        credits: [
          { role: "Web design", name: "Odile Renn" },
          { role: "Development", name: "Kasimir Lund" },
          { role: "Still life", name: "Salomé Brandt" },
        ],
      },
      {
        id: "details",
        type: "three-column",
        images: [
          image("projects/brinq-studio/camera.jpg", 1500, 1000, "White instant camera on a grey surface"),
          image("projects/brinq-studio/flask.jpg", 1500, 2250, "Matte green bottle on a white background"),
          image("projects/brinq-studio/wrist.jpg", 1500, 1090, "Hand holding a minimal white-faced watch"),
        ],
        thumbnail: image("projects/brinq-studio/camera.jpg", 1500, 1000, "White instant camera on a grey surface"),
      },
    ],
    featured: true,
    previewPosition: { x: 0.05, y: 0 },
    previewSize: { scale: 0.9 },
  },
];
