# SPDX-FileCopyrightText: 2026 The Officina SDV Authors
# SPDX-License-Identifier: Apache-2.0
"""MkDocs hook: links that leave the product's docs/ folder point to the same file on GitHub,
at the pinned commit, instead of breaking."""
import os
import posixpath
import re

REPO = 'https://github.com/officina-sdv/officina-sdv'
LINK = re.compile(r'(\]\()(?P<target>[^)\s]+)(\))')


def on_page_markdown(markdown, page, config, files):
    ref = os.environ.get('PRODUCT_REF', 'development')
    here = posixpath.dirname(page.file.src_uri)

    def fix(m):
        target = m.group('target')
        if re.match(r'^[a-z]+:|^#|^/', target):
            return m.group(0)
        path, _, frag = target.partition('#')
        resolved = posixpath.normpath(posixpath.join('docs', here, path))
        if resolved.startswith('docs/'):
            return m.group(0)
        url = f'{REPO}/blob/{ref}/{resolved}' + (f'#{frag}' if frag else '')
        return f'{m.group(1)}{url}{m.group(3)}'

    return LINK.sub(fix, markdown)
