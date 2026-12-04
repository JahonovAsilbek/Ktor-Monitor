// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';
import remarkVersion from './src/plugins/remark-version.mjs';
import { version } from './src/version.mjs';

const repo = 'https://github.com/JahonovAsilbek/Ktor-Monitor';
const site = 'https://jahonovasilbek.github.io';
const base = '/Ktor-Monitor';
// Drawn by scripts/make-og-image.mjs.
const ogImage = `${site}${base}/og.png`;

export default defineConfig({
  site,
  base,
  markdown: {
    processor: unified({ remarkPlugins: [[remarkVersion, { version }]] }),
  },
  integrations: [
    starlight({
      title: 'Ktor Monitor',
      description:
        'See every HTTP call your Ktor client makes, inside the app. For Android and Kotlin Multiplatform, with a native UI on each platform.',
      favicon: '/favicon.svg',
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: ogImage } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: ogImage } },
      ],
      social: [{ icon: 'github', label: 'GitHub', href: repo }],
      editLink: { baseUrl: `${repo}/edit/master/website/` },
      customCss: ['./src/styles/theme.css'],
      components: { PageTitle: './src/components/PageTitle.astro' },
      sidebar: [
        { label: 'Getting started', items: [{ autogenerate: { directory: 'getting-started' } }] },
        { label: 'Guides', items: [{ autogenerate: { directory: 'guides' } }] },
        { label: 'How it works', link: '/how-it-works/' },
        { label: 'API reference', link: '/api/' },
        {
          label: 'Help',
          items: [
            { autogenerate: { directory: 'help' } },
            { label: 'Changelog', link: `${repo}/releases`, attrs: { target: '_blank' } },
          ],
        },
      ],
    }),
  ],
});
