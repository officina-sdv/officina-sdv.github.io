<!-- SPDX-FileCopyrightText: 2026 The Officina SDV Authors -->
<!-- SPDX-License-Identifier: Apache-2.0 -->

# The documentation build

`docs-site/`

The MkDocs side of the website. The pages at [officina-sdv.github.io/docs/](https://officina-sdv.github.io/docs/) are not written in this repository: they are the `docs/` folder of the [product repository](https://github.com/officina-sdv/officina-sdv), built here at one pinned commit.

| File | What it does |
|---|---|
| [`product-docs.env`](product-docs.env) | Names the product repository and the exact commit the documentation is built from. Change `PRODUCT_REF` to publish a newer revision |
| [`requirements.txt`](requirements.txt) | The Python tools, every package pinned with the hashes of its files |
| [`hooks.py`](hooks.py) | MkDocs hook: a link that leaves the product's `docs/` folder points to the same file on GitHub at the pinned commit, so it does not break |
| [`theme/css/officina.css`](theme/css/officina.css) | The Officina SDV colours on the Read the Docs theme |

The configuration is [`mkdocs.yml`](../mkdocs.yml) at the repository root: the theme, the navigation and the link checks. A new documentation page needs an entry in its `nav`. The build itself is [`scripts/build-docs.sh`](../scripts/README.md).

## Use it

Install the tools once, then build:

```sh
python3 -m venv .venv
.venv/bin/pip install --require-hashes -r docs-site/requirements.txt
npm run docs        # /docs/ only, merged into dist/docs/
```

To change a tool version, edit the pin in `requirements.txt` and regenerate the hashes, so that the file stays complete.
