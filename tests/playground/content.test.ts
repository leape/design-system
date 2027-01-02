// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { format } from 'prettier';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import { configs, initialValues, type Config, type Values } from '../../playground/configs.js';
import { readSummaries, renderDoc } from '../../playground/content-plugin.js';
import { demoSources } from '../../playground/demo-source.js';
import { createCodeRenderer } from '../../playground/highlight.js';
import { codeText, printExample } from '../../playground/jsx-code.js';
import { pages } from '../../playground/registry.js';

const plain = (code: string) => code;
const root = resolve(import.meta.dirname, '../..');
const pagesDir = join(root, 'playground/pages');
const files = readdirSync(pagesDir).filter((file) => file !== 'fixtures.tsx');

/** Typechecks in-memory files against the public package paths. */
function typeErrors(examples: Map<string, string>): string[] {
  const options: ts.CompilerOptions = {
    jsx: ts.JsxEmit.ReactJSX,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    target: ts.ScriptTarget.ES2022,
    lib: ['lib.es2023.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts'],
    paths: { '@leape/design-system/*': [join(root, 'src/*')] },
    types: ['node'],
    strict: true,
    noUnusedLocals: true,
    skipLibCheck: true,
    noEmit: true,
  };
  // The examples exist only in memory
  const host = ts.createCompilerHost(options);
  const { fileExists, readFile, getSourceFile } = host;
  host.fileExists = (name) => examples.has(name) || fileExists(name);
  host.readFile = (name) => examples.get(name) ?? readFile(name);
  host.getSourceFile = (name, ...rest) => {
    const source = examples.get(name);
    return source === undefined
      ? getSourceFile(name, ...rest)
      : ts.createSourceFile(name, source, options.target!, true);
  };
  const program = ts.createProgram([...examples.keys()], options, host);
  return ts
    .getPreEmitDiagnostics(program)
    .map(
      (error) =>
        `${error.file?.fileName}: ${ts.flattenDiagnosticMessageText(error.messageText, ' ')}`,
    );
}

describe('playground examples', () => {
  it('are self-contained and typecheck against the public package paths', async () => {
    const examples = new Map<string, string>();
    for (const file of files) {
      const page = readFileSync(join(pagesDir, file), 'utf8');
      const demos = Object.values(await demoSources(page));
      expect(demos.length, file).toBe(page.match(/<Demo\b/g)?.length ?? 0);
      demos.flat().forEach(({ source }, index) => {
        expect(source).not.toMatch(/\.\.\/|\bDemo\b|pg-(?!tone)/);
        examples.set(join(root, 'playground', `__${index}-${file}`), source);
      });
    }

    expect(typeErrors(examples)).toEqual([]);
  }, 60_000);

  it('write out loops, one example per variant', async () => {
    const popover = await demoSources(readFileSync(join(pagesDir, 'popover.tsx'), 'utf8'));
    const top = popover.Placement!.find(({ label }) => label === 'top')!;
    expect(top.source).toContain('<Button>Popover top</Button>');
    expect(top.source).toContain('<PopoverContent side="top" aria-label="Placed top">');
    expect(top.source).not.toMatch(/SIDES|\.map|key=/);
  });

  it('include hooks and the component around the demo', async () => {
    const toast = await demoSources(readFileSync(join(pagesDir, 'toast.tsx'), 'utf8'));
    expect(toast.Variants![0]!.source).toContain('useState<Shown[]>');
    expect(toast.Variants![0]!.source).toContain('<ToastViewport />');
  });
});

/** Names of colours and materials differ only in length for the printed code. */
function sample(name: string, options: readonly string[]): readonly string[] {
  if (name !== 'color' && name !== 'material') return options;
  const byLength = options.slice(1).sort((a, b) => a.length - b.length);
  return [...new Set([options[0]!, byLength[0]!, byLength.at(-1)!, 'outlined'])].filter((option) =>
    options.includes(option),
  );
}

/** Every combination of choices and switches, with a short and a long text. */
function combinations(config: Config): Values[] {
  return Object.entries(config.controls).reduce<Values[]>(
    (all, [name, control]) => {
      const options =
        control.type === 'choice'
          ? sample(name, control.options)
          : control.type === 'switch'
            ? [false, true]
            : [
                control.initial,
                'Some much longer text that needs a line of its own',
                'a < b',
                `Say "it's"`,
                'Say "hi"',
                '',
              ];
      return all.flatMap((values) => options.map((option) => ({ ...values, [name]: option })));
    },
    [{}],
  );
}

describe.each(Object.entries(configs))('configurator: %s', (id, config) => {
  const sources = [
    ...new Set(combinations(config).map((values) => codeText(printExample(config.build(values))))),
  ];

  it('prints every combination the way Prettier does', async () => {
    const formatted = await Promise.all(
      sources.map((source) => format(source, { parser: 'typescript', singleQuote: true })),
    );
    expect(sources).toEqual(formatted.map((source) => source.trim()));
  }, 30_000);

  it('prints code that typechecks', () => {
    const files = sources.map(
      (source, index) => [join(root, 'playground', `__${id}-${index}.tsx`), source] as const,
    );
    expect(typeErrors(new Map(files))).toEqual([]);
  }, 60_000);

  it('shows only the required props at the start', () => {
    const start = codeText(printExample(config.build(initialValues(config))));
    expect(start).not.toMatch(/variant|size|color|material|disabled|appearance/);
  });
});

describe('playground docs', () => {
  it('has a summary in the README for every component page', () => {
    const summaries = readSummaries(readFileSync(join(root, 'README.md'), 'utf8'));
    const ids = pages
      .filter((page) => !page.hidden && page.group !== 'Theming')
      .map((page) => page.id);
    expect(Object.keys(summaries).sort()).toEqual(ids.sort());
  });

  it('drops the title, shifts headings and points links at playground routes', () => {
    const html = renderDoc('link', '# Link\n\n## CSS only\n\n[a](button.md) [b](#css-only)', plain);
    expect(html).not.toContain('<h1');
    expect(html).toContain('<h4 id="link/css-only">CSS only</h4>');
    expect(html).toContain('href="#button"');
    expect(html).toContain('href="#link/css-only"');
  });

  it('highlights and escapes code blocks', async () => {
    const html = renderDoc('x', '```tsx\n<Link>\n```', await createCodeRenderer());
    expect(html).toContain('class="pg-code"');
    expect(html).not.toContain('<Link');
    expect(html).toMatch(/style="color:#F4F4A8">Link/i);
  });
});
