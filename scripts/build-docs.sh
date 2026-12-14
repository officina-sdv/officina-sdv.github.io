#!/bin/sh
# SPDX-FileCopyrightText: 2026 The Officina SDV Authors
# SPDX-License-Identifier: Apache-2.0
#
# Builds /docs/ with MkDocs from the product's docs/ folder at the pinned commit,
# then merges it into dist/docs/ (after `astro build`, which owns the rest of dist/).
set -eu
cd "$(dirname "$0")/.."
. ./docs-site/product-docs.env

src=.product
if [ ! -d "$src/.git" ]; then
  rm -rf "$src"
  git clone --quiet --filter=blob:none --no-checkout "$PRODUCT_REPO" "$src"
fi
git -C "$src" fetch --quiet origin "$PRODUCT_REF" 2>/dev/null || git -C "$src" fetch --quiet origin
git -C "$src" -c advice.detachedHead=false checkout --quiet --force "$PRODUCT_REF" -- docs
echo "product docs at $(git -C "$src" rev-parse --short "$PRODUCT_REF")"

MKDOCS=${MKDOCS:-mkdocs}
[ -x .venv/bin/mkdocs ] && MKDOCS=.venv/bin/mkdocs
PRODUCT_REF="$PRODUCT_REF" "$MKDOCS" build --strict --site-dir .docs-build

mkdir -p dist/docs
cp -R .docs-build/. dist/docs/
echo "docs merged into dist/docs"
