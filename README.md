# Halftone

A template for a design and print festival: a timetable of rooms by hours with the session on now lit, the speakers as a contact sheet, a drawn plan of the venue, and passes. It is a static Astro site. Its sample content, the Halftone festival in the city of Northport, is made up, and marked as sample in each of its files.

![Halftone's home page](.piny/preview.webp)

## Demo

Coming: the demo is not live yet. The steps below run the site on your machine.

## Start it

- **In Piny:** pick it in the Templates tab.
- **Outside Piny:** `npm create astro -- --template github:pinylabs/halftone`, then `pnpm install` and `pnpm dev`.

It needs Node 22 or later and pnpm. `pnpm build` writes the whole site to `dist/`, ready for any static host.

## Build and deploy it

```sh
pnpm build
```

The build writes a static site into `dist/`. Put that folder on any static host, such as Cloudflare Pages, Netlify, Vercel or GitHub Pages, or on your own web server; `pnpm preview` shows the built site on your computer first. Astro's [deployment guides](https://docs.astro.build/en/guides/deploy/) give the steps for each host.

## Its words

The festival lives in `src/content/`, so its words change without touching code:

- `festival.yaml`: the name, dates, venue, city, days and rooms, the hero's words, the photos of the home, programme and venue, and the venue's notes.
- `sessions/`: one file per session, with its day, time, length in hours, room, title, speaker, kind (talk, workshop or market) and blurb. The home shows one day's timetable, set by `homeDay`; the programme lists every session, with a page for each day, kind and room, and every session has a page of its own.
- `speakers/`: one file per speaker or studio, with their name, role, photo and its credit. Every speaker has a page of their own, listing the sessions they give.
- `passes/`: one file per pass. Give a pass a `url` and its button goes to your ticket seller; without one it leads to the passes page, which says no passes are on sale.

While the festival is on, the timetable lights the sessions on now by the festival's own clock (`timeZone`); at any other time it lights the session marked `lit`.

## Its look

The pages are styled with Tailwind CSS 4. Every colour, face, size, measure and motion is a token in `src/styles/theme.css`, so the look changes there: `primary` is the pink pass, `secondary` the blue one, `tertiary` the paper and `neutral` the ink. `src/styles/global.css` holds what utilities cannot say: the dot screen, the timetable's sessions, the contact sheet's frames, the plan's pins and the motion. Light and dark follow the visitor's system, and all motion stops under `prefers-reduced-motion`.

## Photos

The site keeps its own copies in `src/assets/photos/`, each at the width its largest place needs, under the Unsplash License. The content files name them by their path, relative to the file, and the pages draw them through Astro's `<Picture>`, which writes AVIF and WebP copies at the widths each place needs when the site is built, so that a browser takes the lighter one it can show. The home's hero offers a phone-sized copy first and loads at high priority, ahead of the rest.

- Home: the hero, last year's closing night: [Colin Lloyd](https://unsplash.com/@onthesearchforpineapples) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/people-gathering-on-concert-during-night-time-W6_txbgkkeU), kept as `src/assets/photos/closing-night-crowd.jpg`.
- The programme, and the thumbnails of two of its workshops: the print workshop: [Anthony Roberts](https://unsplash.com/@arcreates) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/industrial-screen-printing-machine-in-a-workshop-setting-mwzpm3uNOlI), kept as `src/assets/photos/screen-printing-press.jpg`.
- Home and the venue: the Dye Works: [X F](https://unsplash.com/@aizerd) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/an-empty-old-industrial-warehouse-with-light-streaming-through-windows-BESI-pezF74), kept as `src/assets/photos/the-dye-works.jpg`.
- Speakers: Jonas Ek: [Alef Morais](https://unsplash.com/@alef_visuals) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/a-smiling-man-in-a-black-shirt-LPvi7DMp-HU), kept as `src/assets/photos/speaker-jonas-ek.jpg`.
- Speakers: Femi Cole: [Christoph Aigner](https://unsplash.com/@christophaigner) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/smiling-man-in-a-dark-jacket-against-a-gray-background-VBU3WW_Japk), kept as `src/assets/photos/speaker-femi-cole.jpg`.
- Speakers: Ada Mensah: [Eileen Martin](https://unsplash.com/@wolff_photography) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/a-woman-with-long-hair-smiling-and-looking-up-HhR0bbux3ps), kept as `src/assets/photos/speaker-ada-mensah.jpg`.
- Speakers: Rue Takahashi: [McFollis](https://unsplash.com/@thisismcfollis) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/young-man-in-white-t-shirt-against-a-red-background-RH3c5rM-Zqk), kept as `src/assets/photos/speaker-rue-takahashi.jpg`.

## The footer's Pinies

The footer shows the five Pinies who made the site, left to right: Sara, the Designer, with the pencil; Kai, the Developer, with the laptop; Your Innie, with the key, a little larger in the middle; Lee, QA, with the magnifying glass; and Mia, the Reviewer, with the lightbulb. `src/components/PiniesFaces.astro` draws them inline, and `src/components/SiteFooter.astro` sets them beside the line "Made by the Pinies in Piny Studio, on Astro."

The Astro mark in that line, `src/components/AstroMark.astro`, is `simple-icons:astro` from [Simple Icons](https://github.com/simple-icons/simple-icons), under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The Piny Studio mark is Piny's, as the licence below says.

## Licence

MIT, Copyright (c) 2026 pinylabs; see [LICENSE](LICENSE). Made by the Pinies in [Piny Studio](https://piny.studio/), on [Astro](https://astro.build/). The Piny Studio mark in `public/brand` is Piny's and is not covered by this template's MIT licence.

The fonts, Unbounded and Space Grotesk, come from their Fontsource packages, installed from the lockfile, and Astro serves them from the site itself: no font service is asked. Each is under the SIL Open Font License 1.1, which its package holds.
