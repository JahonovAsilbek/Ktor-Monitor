// @ts-check
import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';
import remarkVersion from './src/plugins/remark-version.mjs';

// The version the docs install is the one being released, read from the build itself, so no page
// names it by hand.
const version = readFileSync(new URL('../gradle.properties', import.meta.url), 'utf8')
  .match(/^VERSION_NAME=(.+)$/m)?.[1]
  ?.trim();
if (!version) throw new Error('VERSION_NAME not found in gradle.properties');

const repo = 'https://github.com/JahonovAsilbek/Ktor-Monitor';

export default defineConfig({
  site: 'https://jahonovasilbek.github.io',
  base: '/Ktor-Monitor',
  markdown: {
    processor: unified({ remarkPlugins: [[remarkVersion, { version }]] }),
  },
  integrations: [
    starlight({
      title: 'Ktor Monitor',
      description:
        'See every HTTP call your Ktor client makes, inside the app. For Android and Kotlin Multiplatform, with a native UI on each platform.',
      favicon: '/favicon.svg',
      social: [{ icon: 'github', label: 'GitHub', href: repo }],
      editLink: { baseUrl: `${repo}/edit/master/website/` },
      customCss: ['./src/styles/theme.css'],
      sidebar: [
        { label: 'Getting started', items: [{ autogenerate: { directory: 'getting-started' } }] },
        { label: 'Guides', items: [{ autogenerate: { directory: 'guides' } }] },
        { label: 'How it works', link: '/how-it-works/' },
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
