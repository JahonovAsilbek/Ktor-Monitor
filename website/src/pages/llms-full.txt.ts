import type { APIRoute } from 'astro';
import { markdownPages, pageUrl, siteRoot, toMarkdown } from '../docs-markdown';

/** The whole documentation as one Markdown file, in sidebar order, for an agent to read at once. */
export const GET: APIRoute = async ({ site }) => {
  const root = siteRoot(site);
  const pages = (await markdownPages()).map((page) => `<!-- ${pageUrl(root, page)} -->\n\n${toMarkdown(root, page)}`);
  const intro =
    '# Ktor Monitor documentation\n\n' +
    '> See every HTTP call your Ktor client makes, inside the app. For Android and Kotlin Multiplatform, with a native UI on each platform.\n\n' +
    `Setup steps for coding agents: ${root}llms.txt\n`;
  return new Response([intro, ...pages].join('\n---\n\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
