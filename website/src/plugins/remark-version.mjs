import { visit } from 'unist-util-visit';

const TOKEN = /\{\{version\}\}/g;

/**
 * Replaces `{{version}}` with the library's version in text, inline code and code blocks, so a
 * page can write `uz.jahonov:ktor-monitor:{{version}}` and always show the released version.
 *
 * @param {{ version: string }} options
 */
export default function remarkVersion({ version }) {
  return (tree) => {
    visit(tree, ['text', 'inlineCode', 'code'], (node) => {
      if ('value' in node && typeof node.value === 'string') {
        node.value = node.value.replace(TOKEN, version);
      }
    });
  };
}
