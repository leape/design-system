import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { contrast, productCss, productTheme, roleNames, type ProductColors } from '../colors.js';

const KEYS = ['colors', 'roles'];

/** Reads the colour file of a product and writes its CSS. Returns what the command prints. */
export async function writeColors(input: string, output: string): Promise<string> {
  const module = (await import(/* @vite-ignore */ pathToFileURL(resolve(input)).href)) as {
    default?: ProductColors;
  };
  const product = module.default;
  if (typeof product !== 'object' || product === null) {
    throw new Error(`${input} needs a default export with "colors", "roles" or both.`);
  }
  const unknown = Object.keys(product).find((key) => !KEYS.includes(key));
  if (unknown) throw new Error(`"${unknown}" in ${input} is not known. Use "colors" and "roles".`);

  // Before anything is written, so a mistake leaves the old file as it is
  const css = productCss(product);
  const file = resolve(output);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, css);

  const { roles } = productTheme(product);
  const lines = roleNames.map((role) => `  ${role.padEnd(9)} ${roles[role]}`);
  return [`Wrote ${relative(process.cwd(), file)}`, 'Roles:', ...lines, ...faint(product)].join(
    '\n',
  );
}

/** Colours that hardly stand out from the page. The text on them can still be read. */
function faint(product: ProductColors): string[] {
  return Object.entries(product.colors ?? {}).flatMap(([name, value]) => {
    const { light, dark } = typeof value === 'string' ? { light: value, dark: value } : value;
    return [
      { theme: 'light', color: light, page: '#ffffff' },
      { theme: 'dark', color: dark, page: '#0e0e11' },
    ]
      .filter(({ color, page }) => contrast(color, page) < 1.2)
      .map(
        ({ theme, color }) =>
          `Note: ${name} (${color}) hardly stands out from a ${theme} page. ` +
          `Give it another value there: { light: '…', dark: '…' }.`,
      );
  });
}
