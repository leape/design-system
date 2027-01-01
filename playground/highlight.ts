import { createHighlighter, type ThemeRegistrationRaw } from 'shiki';
import { codeColors } from './code-colors.js';

const c = codeColors;
const theme: ThemeRegistrationRaw = {
  name: 'playground',
  type: 'dark',
  colors: { 'editor.background': c.background, 'editor.foreground': c.text },
  settings: [
    { settings: { foreground: c.text, background: c.background } },
    { scope: ['comment'], settings: { foreground: c.comment } },
    { scope: ['string'], settings: { foreground: c.string } },
    {
      scope: ['keyword', 'storage', 'constant', 'support.type.primitive'],
      settings: { foreground: c.keyword },
    },
    {
      scope: ['keyword.operator', 'storage.type.function.arrow'],
      settings: { foreground: c.text },
    },
    { scope: ['entity.name.tag'], settings: { foreground: c.tag } },
    { scope: ['support.class.component'], settings: { foreground: c.component } },
    { scope: ['entity.other.attribute-name'], settings: { foreground: c.attribute } },
    {
      scope: ['meta.tag string', 'meta.tag string punctuation'],
      settings: { foreground: c.attributeValue },
    },
  ],
};

const LANGS = ['tsx', 'ts', 'html', 'css', 'astro'] as const;
let highlighter: ReturnType<typeof createHighlighter> | undefined;

/** Returns a function that renders code as a focusable, highlighted `<pre class="pg-code">`. */
export async function createCodeRenderer(): Promise<(code: string, lang?: string) => string> {
  highlighter ??= createHighlighter({ themes: [theme], langs: [...LANGS] });
  const shiki = await highlighter;
  return (code, lang = 'text') =>
    shiki.codeToHtml(code, {
      theme: 'playground',
      lang: (LANGS as readonly string[]).includes(lang) ? lang : 'text',
      transformers: [
        {
          pre(node) {
            node.properties.class = 'pg-code';
            node.properties.tabindex = '0';
          },
        },
      ],
    });
}
