// @vitest-environment node
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { productCss } from '../../src/colors.js';
import { writeColors } from '../../src/lib/write-colors.js';

let folder: string;
beforeEach(() => {
  folder = mkdtempSync(join(tmpdir(), 'ds-colors-'));
});
afterEach(() => {
  rmSync(folder, { recursive: true });
});

function config(content: string): string {
  const file = join(folder, 'colors.config.mjs');
  writeFileSync(file, content);
  return file;
}

describe('ds-colors', () => {
  it('writes the CSS, also into a new folder, and lists the roles', async () => {
    const output = join(folder, 'styles/colors.css');
    const product = { colors: { ocean: '#0a6e8a' }, roles: { primary: 'ocean' } };
    const message = await writeColors(config(`export default ${JSON.stringify(product)}`), output);
    expect(readFileSync(output, 'utf8')).toBe(productCss(product));
    expect(message).toMatch(/primary +ocean/);
    expect(message).toMatch(/critical +red/);
    expect(message).not.toContain('Note');
  });

  it('points out colours that hardly stand out from the page', async () => {
    const file = config(`export default { colors: { cream: '#fffbe6' } }`);
    const message = await writeColors(file, join(folder, 'colors.css'));
    expect(message).toMatch(/cream \(#fffbe6\) hardly stands out from a light page/);
    expect(message).not.toContain('dark page');
  });

  it.each([
    ['no default export', 'export const colors = {}', /needs a default export/],
    ['an unknown key', 'export default { colours: {} }', /"colours" .* is not known/],
    [
      'a missing colour',
      `export default { roles: { primary: 'ocean' } }`,
      /"primary" uses "ocean"/,
    ],
  ])('writes nothing with %s', async (_label, content, error) => {
    const output = join(folder, 'colors.css');
    await expect(writeColors(config(content), output)).rejects.toThrow(error);
    expect(existsSync(output)).toBe(false);
  });
});
