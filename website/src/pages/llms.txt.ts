import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { APIRoute } from 'astro';
import { markdownPages, markdownUrl, siteRoot } from '../docs-markdown';
import { repositoryRoot } from '../version.mjs';

/**
 * The setup steps for coding agents, the same file as llms.txt at the repository root, followed by
 * the documentation pages as Markdown, in the llms.txt format (https://llmstxt.org).
 */
export const GET: APIRoute = async ({ site }) => {
  const root = siteRoot(site);
  const guide = readFileSync(resolve(repositoryRoot, 'llms.txt'), 'utf8').trimEnd();
  const pages = (await markdownPages())
    .map((page) => {
      const description = page.data.description ? `: ${page.data.description}` : '';
      return `- [${page.data.title}](${markdownUrl(root, page)})${description}`;
    })
    .join('\n');
  const docs = `## Documentation\n\nEvery page as Markdown. All of them in one file: ${root}llms-full.txt\n\n${pages}\n`;
  return new Response(`${guide}\n\n${docs}`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
