<!-- SPDX-FileCopyrightText: 2026 The Officina SDV Authors -->
<!-- SPDX-License-Identifier: Apache-2.0 -->

# Build scripts

`scripts/`

One script: [`build-docs.sh`](build-docs.sh) builds the documentation section of the website, `/docs/`.

What it does, in order:

1. Reads the repository and the commit from [`docs-site/product-docs.env`](../docs-site/product-docs.env).
2. Fetches the `docs/` folder of the product repository at that commit into `.product/` (not tracked).
3. Runs `mkdocs build --strict` with [`mkdocs.yml`](../mkdocs.yml) into `.docs-build/` (not tracked). A broken link or a page missing from the navigation is reported; in strict mode a warning stops the build.
4. Copies the result into `dist/docs/`, next to the site that `astro build` wrote to `dist/`.

## Use it

```sh
npm run docs        # this script alone
npm run build       # astro build, then this script
```

The script needs network access to fetch the product documentation, and MkDocs. It uses `.venv/bin/mkdocs` when that exists (see [`docs-site/`](../docs-site/README.md) for the install lines), otherwise the `mkdocs` on the path, or the one named in the `MKDOCS` variable.

Run `astro build` first when both are needed: it owns the rest of `dist/`.
