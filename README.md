# Odile Renn: creative portfolio

A frontend-only portfolio and shop for a fictional designer. Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, GSAP, Lucide. All content is local.

## Run

```bash
npm install
npm run dev
```

`npm run build` prerenders every page as static HTML; `npm run lint` checks the code.

## Change the content

| What | Where |
| --- | --- |
| Name, biography, services, contact details | `src/data/about.ts` |
| Projects | `src/data/projects.ts` |
| Products | `src/data/products.ts` |
| Playground | `src/data/playground.ts` |
| Menu and social links | `src/data/navigation.ts` |
| Images | `public/images/` (give each its real width and height in the data file) |
| Colours, type sizes, easing | `@theme` in `src/app/globals.css` |

Set `NEXT_PUBLIC_SITE_URL` to the live address when deploying, so share images resolve.

## How the index works

The home page is one set of elements with two layouts.

| Part | Where |
| --- | --- |
| Where every image sits, in either mode or between them | `src/lib/composition.ts` (pure maths) |
| Wheel, keys, drag and touch, turned into one looping position | `src/hooks/use-index-navigation.ts` |
| Vertical or horizontal, remembered for the session | `src/hooks/use-orientation.ts` |
| Opening, switch and drawing loop | `src/components/project-index/project-index.tsx` |
| The titles' two positions | `src/components/project-index/project-index.module.css` |

Each project's `previewSize.scale` and `previewPosition` adjust its image in the strip. Keep `heroImage` the same picture as `thumbnail`, so the index leads into the project. The list layout is drawn for twelve projects; adding more means adjusting the CSS module.

Keys: arrows, Page Up/Down, Home, End, Enter.

## How project pages work

A project is an introduction plus a list of `sections` in `src/data/projects.ts`. Each has an `id`, a `type`, pictures, a `thumbnail` and an optional `layout`; the types are described in `src/types/index.ts`. The rail, percentage and scrolling follow from that list.

| Part | Where |
| --- | --- |
| Section layouts | `src/components/case-study/image-sections.tsx`, `text-section.tsx`, `video-section.tsx` |
| Which section is active, and clicking a thumbnail | `src/hooks/use-active-section.ts`, maths in `src/lib/section-scroll.ts` |
| Scrolling past either end | `src/hooks/use-project-navigation.ts` (`RANGE` is how far) |
| Page transition, for the whole site | `src/components/animations/page-transition.tsx` |

Projects loop, so the last leads to the first.

## Connect a backend later

- Pages read content only through `src/lib/content.ts`. Make those functions async and fetch there.
- `submitContact` in `src/lib/contact.ts` is a mock that sends nothing. Replace its body; the form already handles failure.
- The cart lives in `src/lib/cart-store.ts` and saves to localStorage. There is no checkout.

## Before publishing

- Project titles are sample data and some match real people or studios. The stories and credits are invented. Replace them.
- The email, phone number, social links and project website links are placeholders.
- Photographs come from Unsplash. Some show recognisable people or products, so check the licence suits your use. Posters, covers and mockups were made for this project.
