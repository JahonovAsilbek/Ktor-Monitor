import type { APIRoute, GetStaticPaths } from 'astro';
import { markdownPages, siteRoot, toMarkdown } from '../docs-markdown';

/** Every docs page as Markdown, next to its HTML: `/guides/exports/` is also `/guides/exports.md`. */
export const getStaticPaths = (async () =>
  (await markdownPages()).map((page) => ({ params: { slug: page.id }, props: { page } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props, site }) =>
  new Response(toMarkdown(siteRoot(site), props.page), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
