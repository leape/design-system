import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (path: string) => readFileSync(path, 'utf8');
const cells = (row: string) =>
  row
    .split('|')
    .slice(1, -1)
    .map((cell) => cell.trim().replaceAll('`', ''));

const page = read('docs/sizes.md');
const [header, , ...rows] = page
  .slice(page.indexOf('| Step | Token'))
  .split('\n\n')[0]!
  .split('\n');
const components = cells(header!).slice(3);
const steps = rows.map(cells);
const css = read('styles/tokens/semantic.css');

/** Steps and default as written in the component's source. */
function readSource(component: string) {
  const file = component.replace(/\B([A-Z])/g, '-$1').toLowerCase();
  const source = read(`src/ui/${file}.tsx`);
  const type = (name: string, text: string) =>
    text.match(new RegExp(`type ${name}Size = ([^;]+);`))![1]!;
  // IconButton takes its steps from Button
  const union = type(component, source).includes('ButtonSize')
    ? type('Button', read('src/ui/button.tsx'))
    : type(component, source);
  return {
    steps: [...union.matchAll(/'(\w+)'/g)].map(([, step]) => step!).filter((s) => s !== 'icon'),
    initial: source.match(/\bsize = '(\w+)'/)![1],
  };
}

describe('docs/sizes.md', () => {
  it('lists every step of the scale with its height', () => {
    const tokens = [...css.matchAll(/(--ds-control-\w+): ([\d.]+)rem;/g)];
    expect(steps.map(([step, token, height]) => [step, token, height])).toEqual(
      tokens.map(([, token, rem]) => [
        token!.replace('--ds-control-', ''),
        token,
        `${Number(rem) * 16} px`,
      ]),
    );
  });

  it.each(
    components.flatMap((names, index) =>
      names.split(', ').map((component) => [component, index + 3] as const),
    ),
  )('matches the steps and the default of %s', (component, column) => {
    const source = readSource(component);
    expect(steps.filter((row) => row[column]).map(([step]) => step)).toEqual(source.steps);
    expect(steps.find((row) => row[column] === 'default')![0]).toBe(source.initial);
  });
});
