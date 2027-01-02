// Writes styles/tokens/color.css from src/colors.ts. tests/tokens/colors.test.ts fails if it is outdated.
import { writeFileSync } from 'node:fs';
import { format } from 'prettier';
import { defaultTheme, themeCss } from '../src/colors.ts';

const file = new URL('../styles/tokens/color.css', import.meta.url);
writeFileSync(
  file,
  await format(themeCss(defaultTheme), { parser: 'css', singleQuote: true, printWidth: 100 }),
);
console.log('Wrote styles/tokens/color.css');
