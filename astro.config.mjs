// SPDX-FileCopyrightText: 2026 The Officina SDV Authors
// SPDX-License-Identifier: Apache-2.0
// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLlmsTxt from 'starlight-llms-txt';

const repo = 'https://github.com/officina-sdv/officina-sdv';

export default defineConfig({
  site: 'https://officina-sdv.github.io',
  // /docs/ is built by MkDocs (scripts/build-docs.sh); the architecture pages live under How it Works.
  redirects: {
    '/docs/architecture': '/how-it-works/architecture/',
    '/architecture': '/how-it-works/architecture/',
  },
  integrations: [
    starlight({
      title: 'Officina SDV',
      description: 'The open-source, on-premises software factory for the Software-Defined Vehicle.',
      logo: {
        light: './src/assets/officina-lockup.svg',
        dark: './src/assets/officina-lockup-dark.svg',
        alt: 'Officina SDV',
        replacesTitle: true,
      },
      favicon: '/favicon.svg',
      head: [
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
        { tag: 'meta', attrs: { name: 'theme-color', content: '#1e2227' } },
        { tag: 'meta', attrs: { property: 'og:site_name', content: 'Officina SDV' } },
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://officina-sdv.github.io/og-image.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://officina-sdv.github.io/og-image.png' } },
      ],
      social: [{ icon: 'github', label: 'GitHub', href: repo }],
      customCss: [
        '@fontsource/barlow/500.css',
        '@fontsource/barlow/600.css',
        '@fontsource/inter/400.css',
        '@fontsource/inter/600.css',
        '@fontsource/jetbrains-mono/400.css',
        './src/styles/fallback-fonts.css',
        './src/styles/brand.css',
      ],
      components: {
        Header: './src/components/Header.astro',
        Footer: './src/components/Footer.astro',
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/ThemeToggle.astro',
        Sidebar: './src/components/Sidebar.astro',
      },
      sidebar: [
        {
          label: 'How it Works',
          items: [
            { label: 'Overview', slug: 'how-it-works' },
            {
              label: 'Architecture',
              items: [
                { label: 'Complete platform', slug: 'how-it-works/architecture' },
                { label: 'Platform layers', slug: 'how-it-works/architecture/layers' },
                { label: 'Reference cockpit', slug: 'how-it-works/architecture/reference-cockpit' },
                { label: 'Deployment profiles', slug: 'how-it-works/architecture/deployment-profiles' },
              ],
            },
            { label: 'GitHub integration', slug: 'how-it-works/github' },
            { label: 'Core and security', slug: 'how-it-works/core' },
            { label: 'Workflows and the test ladder', slug: 'how-it-works/workflows' },
            { label: 'Build and integration', slug: 'how-it-works/build' },
            { label: 'Simulation', slug: 'how-it-works/simulation' },
            { label: 'Hardware in the loop', slug: 'how-it-works/hardware-in-the-loop' },
            { label: 'Evidence', slug: 'how-it-works/evidence' },
            { label: 'Reference stack', slug: 'how-it-works/reference-stack' },
          ],
        },
      ],
      plugins: [
        starlightLlmsTxt({
          projectName: 'Officina SDV',
          description: 'The open-source, on-premises software factory for the Software-Defined Vehicle.',
        }),
      ],
    }),
  ],
});
