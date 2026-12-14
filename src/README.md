<!-- SPDX-FileCopyrightText: 2026 The Officina SDV Authors -->
<!-- SPDX-License-Identifier: Apache-2.0 -->

# The source of the site

`src/`

Everything Astro builds into the website, except the documentation at `/docs/` (see [`docs-site/`](../docs-site/README.md)). Only `pages/` and `content/docs/` become pages; the other folders are used by them.

| Folder or file | What it holds |
|---|---|
| [`pages/`](pages) | Astro pages outside the Starlight content: the home page (`index.astro`) and the examples album (`examples/`, by vehicle domain and by page number) |
| [`layouts/`](layouts) | `Landing.astro`, the layout of the home page: brand tokens, header, footer and the early fetch of the two fonts of the first screen |
| [`content/docs/`](content/docs) | Starlight content in MDX: `how-it-works/` (with `architecture/`) and one page per example under `examples/<domain>/` |
| [`components/`](components) | Starlight parts replaced by the site (`Header`, `Footer`, `Sidebar`, `ThemeProvider`, `ThemeToggle`), the large figures (`Platform`, `LayerStack`), `DemoVideo`, and the folders below |
| [`components/diagrams/`](components/diagrams) | The diagram kit used by the content pages |
| [`components/examples/`](components/examples) | `Album.astro`, the grid of example cards, and `ExampleNav.astro`, the previous and next links on an example |
| [`data/`](data) | `examples.ts`: the list of examples, newest first, and their vehicle domains |
| [`styles/`](styles) | `brand.css`, the colours and fonts of both themes on Starlight; `fallback-fonts.css`, local stand-ins sized so the page does not jump when the web fonts arrive |
| [`assets/`](assets) | The Officina SDV marks, the logos of the stack and the images of the examples. A `NOTICE.md` next to third-party or copied images records where they come from |
| [`site.mjs`](site.mjs) | The top navigation and the shared links, used by the home page and the content pages alike |
| [`content.config.ts`](content.config.ts) | Declares the Starlight content collection |

## The diagram kit

| File | Role |
|---|---|
| [`Diagram.astro`](components/diagrams/Diagram.astro) | A flow diagram in SVG: boxes, decisions, stores and groups joined by arrows. The page gives the coordinates and the steps |
| [`Sequence.astro`](components/diagrams/Sequence.astro) | A sequence diagram in SVG: one lifeline per actor, numbered messages top to bottom |
| [`animate.ts`](components/diagrams/animate.ts) | The one timing loop every animated diagram shares. It plays only while the diagram is visible, pauses under the mouse, under keyboard focus and after "Pause animation", and does nothing for visitors who ask for reduced motion |
| [`glossary.ts`](components/diagrams/glossary.ts) | One short description and one link for every block the diagrams draw, looked up by label, so the same block says the same thing everywhere. Its texts restate the site's own pages |
| [`tips.ts`](components/diagrams/tips.ts) | Shows that description on hover, on keyboard focus, or on the first tap on a touch screen |
| [`swipe.ts`](components/diagrams/swipe.ts) | On a narrow screen, the sideways scroller of a diagram and its "Swipe" hint |

Colours in every diagram: blue is flow, green is done or passed, red marks only errors and refusals.

## Common changes

- **A new How it Works page:** add the `.mdx` file under `content/docs/how-it-works/` and its entry in the sidebar of [`astro.config.mjs`](../astro.config.mjs).
- **A new example:** add the page under `content/docs/examples/<domain>/`, its images under `assets/examples/`, and one entry in `data/examples.ts`. A new vehicle domain is one more entry in `domains` in the same file.
- **A new block in a diagram:** add its description and link to `glossary.ts` first, then draw it.

Try a change with `npm run dev` from the repository root, in both themes. Do not add a `README.md` inside `pages/` or `content/`: files there can become pages of the site.
