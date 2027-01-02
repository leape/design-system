// @vitest-environment node
/** A token that does not exist makes a declaration invalid without any message. */
import { globSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

const root = new URL('../../', import.meta.url).pathname;
const read = (pattern: string) =>
  globSync(pattern, { cwd: root }).map((file) => ({
    file,
    css: readFileSync(root + file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''),
  }));

it('every token that is used without a fallback is declared', () => {
  const styles = read('styles/**/*.css');
  const all = [...styles, ...read('playground/*.css')];
  const names = (css: string) => [...css.matchAll(/(--[\w-]+)\s*:/g)].map((match) => match[1]!);
  const declared = new Set(styles.flatMap(({ css }) => names(css)));
  const missing = all.flatMap(({ file, css }) => {
    const own = new Set(names(css));
    return [...css.matchAll(/var\(\s*(--[\w-]+)\s*\)/g)]
      .map((match) => match[1]!)
      .filter((name) => !name.startsWith('--radix-') && !declared.has(name) && !own.has(name))
      .map((name) => `${file}: ${name}`);
  });
  expect(styles.length).toBeGreaterThan(20);
  expect([...new Set(missing)]).toEqual([]);
});
