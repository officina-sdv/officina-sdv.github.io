<!-- SPDX-FileCopyrightText: 2026 The Officina SDV Authors -->
<!-- SPDX-License-Identifier: Apache-2.0 -->

# The Officina SDV website

This repository is the source of the Officina SDV website, published at **[officina-sdv.github.io](https://officina-sdv.github.io)**. [Officina SDV](https://github.com/officina-sdv/officina-sdv) is the open-source, on-premises software factory for the software-defined vehicle (SDV), for automotive OEMs and Tier-1 suppliers.

<p align="center">
  <a href="https://officina-sdv.github.io">
    <img src="public/og-image.png" alt="The share card of the website: Officina SDV, from pull request to proven release, on your own premises." width="860">
  </a>
</p>

## What is on the site

| Section | What it holds | Live |
|---|---|---|
| Home | What Officina SDV is, the stack it is built around, the project status and how to take part | [officina-sdv.github.io](https://officina-sdv.github.io/) |
| How it Works | The architecture, then one page per part: GitHub integration, core and security, workflows and the test ladder, build and integration, simulation, hardware in the loop, evidence, reference stack | [/how-it-works/](https://officina-sdv.github.io/how-it-works/) |
| Examples | Worked examples on real vehicle functions, each written as a technical report with its evidence | [/examples/](https://officina-sdv.github.io/examples/) |
| Documentation | The product documentation: install, operate and use Officina SDV | [/docs/](https://officina-sdv.github.io/docs/) |

## How the site is built

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/site-build-dark.svg">
    <img src=".github/readme/site-build.svg" alt="Block diagram: the Astro pages of this repository and the product documentation at a pinned commit are built into one dist folder, which is checked on every pull request and deployed to GitHub Pages from main only." width="860">
  </picture>
</p>

<p align="center"><em>Two sources, two builds, one <code>dist/</code> folder: checked on every pull request, published from <code>main</code> only.</em></p>

- **The site** is [Astro](https://astro.build) with [Starlight](https://starlight.astro.build). The home page and the examples album are Astro pages in [`src/pages/`](src/pages); How it Works and each example are Starlight content in [`src/content/docs/`](src/content/docs). [`astro.config.mjs`](astro.config.mjs) holds the sidebar, the redirects and the site-wide settings.
- **The documentation at `/docs/`** is not written here. [`scripts/build-docs.sh`](scripts/build-docs.sh) fetches the `docs/` folder of the [product repository](https://github.com/officina-sdv/officina-sdv) at the exact commit pinned in [`docs-site/product-docs.env`](docs-site/product-docs.env), builds it with MkDocs in strict mode ([`mkdocs.yml`](mkdocs.yml)) and merges the result into `dist/docs/`.
- **The workflow** [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs the same build on every pull request and on `main`. Only a push to `main` is deployed to GitHub Pages.

| Folder | What it holds |
|---|---|
| [`src/`](src/README.md) | Pages, layouts, components, content, data, styles and assets of the Astro site |
| [`docs-site/`](docs-site/README.md) | The MkDocs side: the pinned documentation revision, the pinned Python tools, the theme colours and the link hook |
| [`scripts/`](scripts/README.md) | The script that builds `/docs/` and merges it into `dist/` |
| `public/` | Files published as they are at the root of the site: `favicon.svg`, `apple-touch-icon.png`, `og-image.png` (the picture shown when a page is shared) and `robots.txt`. Every file placed here becomes a public URL |

## Run it locally

Needs Node.js 22.22 or newer.

```sh
npm ci
npm run dev         # http://localhost:4321
npm run lan         # the same, reachable from other devices on your network
npm run build:site  # the site without /docs/, output in dist/
npm run preview     # serve dist/ on your network
```

`/docs/` is built with MkDocs from the product documentation. `npm run build` builds the site and `/docs/`; it needs the Python tools once:

```sh
python3 -m venv .venv
.venv/bin/pip install --require-hashes -r docs-site/requirements.txt
npm run build       # the site and /docs/, output in dist/
```

## Change a page

| To change | Edit |
|---|---|
| The home page | [`src/pages/index.astro`](src/pages/index.astro), in the layout [`src/layouts/Landing.astro`](src/layouts/Landing.astro) |
| A How it Works page | The `.mdx` file under [`src/content/docs/how-it-works/`](src/content/docs/how-it-works); a new page also needs its sidebar entry in [`astro.config.mjs`](astro.config.mjs) |
| A diagram | The page that draws it passes boxes and steps to [`Diagram.astro`](src/components/diagrams/Diagram.astro) or [`Sequence.astro`](src/components/diagrams/Sequence.astro); the description and the link of a block live once in [`glossary.ts`](src/components/diagrams/glossary.ts) |
| The examples | A new example is a page under `src/content/docs/examples/<domain>/` plus one entry in [`src/data/examples.ts`](src/data/examples.ts), with its images under `src/assets/examples/` |
| The top navigation and shared links | [`src/site.mjs`](src/site.mjs) |
| Colours and fonts | [`src/styles/brand.css`](src/styles/brand.css) for the site, [`docs-site/theme/css/officina.css`](docs-site/theme/css/officina.css) for `/docs/` |
| A documentation page | In the product repository, folder [`docs/`](https://github.com/officina-sdv/officina-sdv/tree/development/docs). Then move the site to the new revision: change `PRODUCT_REF` in [`docs-site/product-docs.env`](docs-site/product-docs.env); a new page also needs its entry in the `nav` of [`mkdocs.yml`](mkdocs.yml) |

[`src/README.md`](src/README.md) has the full map of the source tree.

## Rules of the site

These come from the code; a change keeps them.

- **Dark by default, both themes always.** A page opens dark unless the visitor chose light; one switch serves every page. Check a change in both themes.
- **Diagrams work without motion.** The animated diagrams do not start for visitors who ask for reduced motion, and every block keeps its description and its link without the animation.
- **Every animation can be paused.** Each animated diagram has a "Pause animation" button. It plays only while visible and stops while the mouse or the keyboard focus is on it.
- **No third-party requests at run time.** Fonts are packaged with the site, and `/docs/` has syntax colouring switched off because the theme would load it from another server. The one exception is a demonstration video on an example page: its preview image and, after the visitor presses play, its player come from YouTube.
- **No tracking.** The site has no analytics. The only thing it stores in the browser is the theme choice.
- **Pinned inputs.** npm packages have exact versions, Python tools are installed with `--require-hashes`, workflow actions and the documentation revision are pinned by commit.
- **Brand assets come from one place.** The marks in `src/assets/` and `public/` come from [`docs/images/brand`](https://github.com/officina-sdv/officina-sdv/tree/development/docs/images/brand) in the product repository. The origin of the other images is recorded in the `NOTICE.md` next to them.

## Take part

Questions and ideas go to the [discussions of the product repository](https://github.com/officina-sdv/officina-sdv/discussions). A change to the site is a pull request to this repository; the build runs on every pull request.

## Licence

The website is open source under Apache-2.0; see [`LICENSE`](LICENSE).
