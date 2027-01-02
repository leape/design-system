import { createElement, type ElementType, type ReactNode } from 'react';
import { codeColors } from './code-colors.js';

/**
 * A small JSX description that can be rendered and printed. The configurator uses it, so the
 * preview and the code shown next to it always come from the same data.
 */
export type JsxNode = {
  component: ElementType;
  /** Exported name or HTML element */
  name: string;
  /** Module below `@leape/design-system/`; HTML elements have none */
  from?: string;
  /** `undefined` and `false` are left out */
  props?: Record<string, string | boolean | Reference | Item[] | undefined>;
  children?: (JsxNode | string)[] | undefined;
};

/** An object in a list prop, e.g. an entry of `items`. */
export type Item = Record<string, string | boolean | JsxNode>;

/** An imported value used as a prop, e.g. an icon. */
export type Reference = { value: unknown; name: string; from: string };

export type Token = { text: string; color: keyof typeof codeColors };

const WIDTH = 80;
type PropValue = string | true | Reference | Item[];
const isReference = (value: PropValue): value is Reference =>
  typeof value === 'object' && !Array.isArray(value);
const isNode = (value: Item[string]): value is JsxNode => typeof value === 'object';

function activeProps(node: JsxNode) {
  return Object.entries(node.props ?? {}).filter(
    (entry): entry is [string, PropValue] => entry[1] !== undefined && entry[1] !== false,
  );
}

export function renderJsx(node: JsxNode): ReactNode {
  const props = activeProps(node).map(([name, value]) => [
    name,
    Array.isArray(value) ? value.map(renderItem) : isReference(value) ? value.value : value,
  ]);
  const children = (node.children ?? []).map((child) =>
    typeof child === 'string' ? child : renderJsx(child),
  );
  return createElement(node.component, Object.fromEntries(props), ...children);
}

function renderItem(item: Item) {
  return Object.fromEntries(
    Object.entries(item).map(([key, value]) => [key, isNode(value) ? renderJsx(value) : value]),
  );
}

function collectImports(node: JsxNode, imports = new Map<string, Set<string>>()) {
  const add = ({ name, from }: { name: string; from: string }) =>
    imports.set(from, (imports.get(from) ?? new Set()).add(name));
  if (node.from) add({ name: node.name, from: node.from });
  for (const [, value] of activeProps(node)) {
    if (Array.isArray(value)) {
      for (const entry of value.flatMap((item) => Object.values(item))) {
        if (isNode(entry)) collectImports(entry, imports);
      }
    } else if (isReference(value)) add(value);
  }
  for (const child of node.children ?? []) {
    if (typeof child !== 'string') collectImports(child, imports);
  }
  return imports;
}

const text = (value: string): Token => ({ text: value, color: 'text' });
const newline = (indent: number) => text(`\n${' '.repeat(indent)}`);
const widthOf = (tokens: Token[]) => tokens.reduce((sum, token) => sum + token.text.length, 0);

/** Text that JSX would read as syntax, or whose outer spaces it would drop, becomes a string. */
function printText(value: string): Token[] {
  if (value && !/[{}<>&\\]/.test(value) && value === value.trim()) return [text(value)];
  return [text('{'), printString(value), text('}')];
}

/** A string literal with the quotes Prettier picks: single, unless that needs more escapes. */
function printString(value: string): Token {
  const count = (quote: string) => value.split(quote).length;
  const quote = count("'") > count('"') ? '"' : "'";
  const escaped = value.replace(/\\/g, '\\\\').replaceAll(quote, `\\${quote}`);
  return { text: quote + escaped + quote, color: 'string' };
}

/** JSX attributes have no escapes, only entities. */
function printAttribute(value: string): string {
  const safe = value.replace(/&(?=#?\w+;)/g, '&amp;');
  // Like Prettier: the quote that needs fewer entities, double by default
  const count = (quote: string) => safe.split(quote).length;
  return count('"') > count("'")
    ? `'${safe.replaceAll("'", '&apos;')}'`
    : `"${safe.replaceAll('"', '&quot;')}"`;
}

/** `{ key: value }` on one line if it fits, otherwise one key per line. */
function printItem(item: Item, indent: number): Token[] {
  const entries = Object.entries(item).map(([key, value]) => [
    text(`${key}: `),
    ...(isNode(value)
      ? printNode(value, 0, 0)
      : typeof value === 'string'
        ? [printString(value)]
        : [{ text: String(value), color: 'keyword' } as const]),
  ]);
  const flat = [
    text('{ '),
    ...entries.flatMap((entry, index) => (index ? [text(', '), ...entry] : entry)),
    text(' }'),
  ];
  if (indent + widthOf(flat) + 1 <= WIDTH) return flat;
  return [
    text('{'),
    ...entries.flatMap((entry) => [newline(indent + 2), ...entry, text(',')]),
    newline(indent),
    text('}'),
  ];
}

/** `indent` is where the prop starts if it gets its own line; lists always do. */
function printProp([name, value]: [string, PropValue], indent: number): Token[] {
  const attribute: Token = { text: name, color: 'attribute' };
  if (value === true) return [attribute];
  if (Array.isArray(value)) {
    return [
      attribute,
      text('={['),
      ...value.flatMap((item) => [newline(indent + 2), ...printItem(item, indent + 2), text(',')]),
      newline(indent),
      text(']}'),
    ];
  }
  if (isReference(value)) return [attribute, text(`={${value.name}}`)];
  return [attribute, text('='), { text: printAttribute(value), color: 'attributeValue' }];
}

/** Prints like Prettier: on one line if it fits, otherwise one prop and one child per line. */
function printNode(node: JsxNode, indent: number, extra: number): Token[] {
  const tag: Token = { text: node.name, color: 'component' };
  // On its own lines the element moves into the parentheses after `return`
  const inner = extra ? indent + 2 : indent;
  const active = activeProps(node);
  const props = active.map((prop) => printProp(prop, inner + 2));
  const hasList = active.some(([, value]) => Array.isArray(value));
  const children = node.children ?? [];
  const onlyText = children.every((child) => typeof child === 'string');
  const end = children.length ? '>' : ' />';
  const close = [text('</'), tag, text('>')];

  const opening = [text('<'), tag, ...props.flatMap((prop) => [text(' '), ...prop]), text(end)];
  // Prettier breaks elements that have several props and children
  const flat =
    onlyText && !hasList && !(props.length > 1 && children.length)
      ? [
          ...opening,
          ...children.flatMap((child) => printText(child as string)),
          ...(children.length ? close : []),
        ]
      : undefined;
  if (flat && indent + widthOf(flat) + extra <= WIDTH) return flat;

  if (flat && inner + widthOf(flat) <= WIDTH) return flat;
  const head =
    !hasList && inner + widthOf(opening) <= WIDTH
      ? opening
      : [
          text('<'),
          tag,
          ...props.flatMap((prop) => [newline(inner + 2), ...prop]),
          newline(inner),
          text(end.trim()),
        ];
  if (!children.length) return head;
  return [
    ...head,
    ...children.flatMap((child) => [
      newline(inner + 2),
      ...(typeof child === 'string' ? printText(child) : printNode(child, inner + 2, 0)),
    ]),
    newline(inner),
    ...close,
  ];
}

function importNames(names: string[], from: string): string {
  const flat = ` { ${names.join(', ')} } `;
  const rest = `importfrom '@leape/design-system/${from}';`.length;
  return flat.length + rest <= WIDTH ? flat : ` {\n  ${names.join(',\n  ')},\n} `;
}

/** A complete example file as coloured tokens. */
export function printExample(node: JsxNode): Token[] {
  const keyword = (value: string): Token => ({ text: value, color: 'keyword' });
  const imports = [...collectImports(node)].sort(([a], [b]) => a.localeCompare(b));
  // "return " and ";" share the line with a short element
  const element = printNode(node, 2, 'return ;'.length);
  const multiline =
    element.some((token) => token.text.includes('\n')) ||
    '  return ;'.length + widthOf(element) > WIDTH;
  return [
    ...imports.flatMap(([from, names]) => [
      keyword('import'),
      text(importNames([...names], from)),
      keyword('from'),
      text(' '),
      { text: `'@leape/design-system/${from}'`, color: 'string' as const },
      text(';\n'),
    ]),
    text('\n'),
    keyword('export function'),
    text(' Example() {\n  '),
    keyword('return'),
    text(multiline ? ' (\n    ' : ' '),
    ...element,
    text(multiline ? '\n  );\n}' : ';\n}'),
  ];
}

export const codeText = (tokens: Token[]) => tokens.map((token) => token.text).join('');
