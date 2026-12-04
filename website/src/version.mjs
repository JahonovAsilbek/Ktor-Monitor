import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

/** The repository root. The site is always built from website/, so it is one level up. */
export const repositoryRoot = resolve(process.cwd(), '..');

/**
 * The version the docs install: the one being released, read from the library's own build, so no
 * page names it by hand.
 */
export const version = readFileSync(resolve(repositoryRoot, 'gradle.properties'), 'utf8')
  .match(/^VERSION_NAME=(.+)$/m)?.[1]
  ?.trim();

if (!version) throw new Error('VERSION_NAME not found in gradle.properties');

/** Replaces `{{version}}` in Markdown source. */
export const withVersion = (text) => text.replaceAll('{{version}}', version);
