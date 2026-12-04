import { getCollection, type CollectionEntry } from 'astro:content';
import { withVersion } from './version.mjs';

type Page = CollectionEntry<'docs'>;

/** Sidebar order of the top-level sections; a page outside them goes last. */
const SECTIONS = ['getting-started', 'guides', 'how-it-works', 'help'];

/** Pages that are layout, not prose: the home page and the 404 page. */
const NOT_PROSE = new Set(['index', '404']);

/** The pages served as Markdown: every docs page but the home and 404 pages. */
export async function markdownPages(): Promise<Page[]> {
  const pages = (await getCollection('docs')).filter((page) => !NOT_PROSE.has(page.id));
  const section = (page: Page) => {
    const index = SECTIONS.indexOf(page.id.split('/')[0]);
    return index === -1 ? SECTIONS.length : index;
  };
  const order = (page: Page) => page.data.sidebar?.order ?? Number.MAX_SAFE_INTEGER;
  return pages.sort((a, b) => section(a) - section(b) || order(a) - order(b) || a.id.localeCompare(b.id));
}

/** The site's root URL, with the base path and a trailing slash. */
export function siteRoot(site: URL | undefined): string {
  if (!site) throw new Error('`site` must be set in astro.config.mjs');
  return new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/'), site).href;
}

/** The page's HTML URL, and its Markdown twin. */
export const pageUrl = (root: string, page: Page) => `${root}${page.id}/`;
export const markdownUrl = (root: string, page: Page) => `${root}${page.id}.md`;

/**
 * The page as standalone Markdown: its title and description on top, the version filled in, and
 * relative links made absolute, since the Markdown is read away from the page they were written for.
 */
export function toMarkdown(root: string, page: Page): string {
  const base = pageUrl(root, page);
  const body = withVersion(page.body ?? '').replace(
    /\]\((?!https?:|mailto:|#)([^)\s]+)\)/g,
    (_, href: string) => `](${new URL(href, base).href})`,
  );
  const description = page.data.description ? `> ${page.data.description}\n\n` : '';
  return `# ${page.data.title}\n\n${description}${body.trim()}\n`;
}
