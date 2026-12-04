// Checks every link between pages of the built site (dist/): that the page exists and, for a link
// with a fragment, that the page has an element with that id. Run after `npm run build`.
//
// The API reference under /api/ is checked as a target, not as a source: Dokka writes its own links.
// A local build has no API reference (the website workflow copies it in), so links to it are only
// checked when it is there.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const base = '/Ktor-Monitor/';
const origin = 'https://site.invalid';

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === 'api' && dir === dist.replace(/\/$/, '') ? [] : htmlFiles(path);
    return name.endsWith('.html') ? [path] : [];
  });
}

const ids = new Map();
const idsOf = (file) => {
  if (!ids.has(file)) ids.set(file, new Set([...readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return ids.get(file);
};

function targetFile(pathname) {
  const path = join(dist, decodeURIComponent(pathname.slice(base.length)));
  if (existsSync(path) && statSync(path).isDirectory()) return join(path, 'index.html');
  return existsSync(path) ? path : null;
}

const hasApi = existsSync(join(dist, 'api'));
const broken = [];
const pages = htmlFiles(dist.replace(/\/$/, ''));
for (const file of pages) {
  const pageUrl = new URL(base + relative(dist, file).split(sep).join('/').replace(/index\.html$/, ''), origin);
  const html = readFileSync(file, 'utf8');
  for (const [, href] of html.matchAll(/\shref="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(href)) continue;
    const url = new URL(href.replaceAll('&amp;', '&'), pageUrl);
    if (url.origin !== origin) continue;
    if (!url.pathname.startsWith(base)) {
      broken.push(`${pageUrl.pathname}: ${href} (outside ${base})`);
      continue;
    }
    if (!hasApi && url.pathname.startsWith(`${base}api/`)) continue;
    const target = targetFile(url.pathname);
    if (!target) {
      broken.push(`${pageUrl.pathname}: ${href} (no such page)`);
    } else if (url.hash.length > 1 && target.endsWith('.html') && !idsOf(target).has(decodeURIComponent(url.hash.slice(1)))) {
      broken.push(`${pageUrl.pathname}: ${href} (no such anchor)`);
    }
  }
}

if (broken.length) {
  console.error(`Broken links:\n${[...new Set(broken)].map((line) => `  ${line}`).join('\n')}`);
  process.exit(1);
}
console.log(`Links: ${pages.length} pages checked, none broken${hasApi ? '' : ' (no API reference in this build)'}.`);
