import { readdir, readFile } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { marked, type Tokens } from 'marked';
import type { Plugin } from 'vite';
import { demoSources, type Example } from './demo-source.js';
import { createCodeRenderer } from './highlight.js';

/** Demo title → its examples, with the source to copy and as highlighted HTML */
export type PageCode = Record<string, (Example & { html: string })[]>;

/** Content the playground derives from the repository, so nothing is maintained twice. */
export type PlaygroundContent = {
  /** Page id → demo title → its examples in render order */
  code: Record<string, PageCode>;
  /** Page id → docs/components/<id>.md as HTML */
  docs: Record<string, string>;
  /** Page id → purpose from the components table in README.md */
  summaries: Record<string, string>;
};

const ID = 'virtual:playground-content';
const RESOLVED = `\0${ID}`;

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');

/** Renders component docs for a page that already shows the component name as its h2. */
export function renderDoc(
  id: string,
  markdown: string,
  renderCode: (code: string, lang?: string) => string,
): string {
  const renderer = new marked.Renderer();
  const table = renderer.table;
  renderer.heading = function ({ tokens, depth }: Tokens.Heading) {
    if (depth === 1) return '';
    const text = this.parser.parseInline(tokens);
    // "<page>/<section>" keeps section links apart from the page routes in the hash
    const name = slug(tokens.map((token) => token.raw).join(''));
    return `<h${depth + 2} id="${id}/${name}">${text}</h${depth + 2}>`;
  };
  renderer.link = function ({ href, tokens }: Tokens.Link) {
    const target = href.startsWith('#')
      ? `#${id}/${href.slice(1)}`
      : href
          .replace(/^([\w-]+)\.md$/, '#$1')
          // Pages outside docs/components are not part of the playground
          .replace(/^\.\.\//, 'https://github.com/leape/design-system/blob/main/docs/');
    return `<a class="ds-link" href="${target}">${this.parser.parseInline(tokens)}</a>`;
  };
  // Wide content scrolls in its own focusable box
  renderer.table = function (token: Tokens.Table) {
    return `<div class="pg-scroll" role="group" aria-label="Table" tabindex="0">${table.call(this, token)}</div>`;
  };
  renderer.code = ({ text, lang }: Tokens.Code) => renderCode(text, lang);
  return marked.parse(markdown, { renderer, async: false });
}

/** Reads the "Purpose" column of the components table. */
export function readSummaries(readme: string): Record<string, string> {
  const rows = readme.matchAll(
    /^\| \[[^\]]+\]\(docs\/components\/([\w-]+)\.md\)\s*\|\s*(.+?)\s*\|$/gm,
  );
  return Object.fromEntries([...rows].map(([, id, purpose]) => [id, purpose]));
}

/** Provides `virtual:playground-content`; changes to the source files reload the page. */
export function playgroundContent(root: string): Plugin {
  const pagesDir = join(root, 'playground/pages');
  const docsDir = join(root, 'docs/components');
  const readme = join(root, 'README.md');
  return {
    name: 'playground-content',
    resolveId: (id) => (id === ID ? RESOLVED : undefined),
    load: (id) => (id === RESOLVED ? '' : undefined),
    async transform(_, id) {
      if (id !== RESOLVED) return;
      const read = (file: string) => {
        this.addWatchFile(file);
        return readFile(file, 'utf8');
      };
      const collect = async <T>(dir: string, ext: string, map: (id: string, text: string) => T) => {
        const files = (await readdir(dir)).filter((file) => file.endsWith(ext)).sort();
        return Object.fromEntries(
          await Promise.all(
            files.map(async (file) => {
              const name = basename(file, ext);
              return [name, await map(name, await read(join(dir, file)))] as const;
            }),
          ),
        ) as Record<string, Awaited<T>>;
      };
      const renderCode = await createCodeRenderer();
      const content: PlaygroundContent = {
        code: await collect(pagesDir, '.tsx', async (_name, text) => {
          const demos = Object.entries(await demoSources(text));
          return Object.fromEntries(
            demos.map(([title, examples]) => [
              title,
              examples.map((example) => ({ ...example, html: renderCode(example.source, 'tsx') })),
            ]),
          );
        }),
        docs: await collect(docsDir, '.md', (name, text) => renderDoc(name, text, renderCode)),
        summaries: readSummaries(await read(readme)),
      };
      return { code: `export default ${JSON.stringify(content)};`, map: null };
    },
  };
}
