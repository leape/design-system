import { format } from 'prettier';
import ts from 'typescript';

/**
 * Turns every child of a `<Demo title="…">` into a self-contained example: its JSX plus exactly
 * the imports, constants and hooks it uses, with the public package paths. Loops over variants
 * are written out, so each variant can be copied on its own.
 */

const PACKAGE = '@leape/design-system';
/** Playground layout classes that mean nothing in a product */
const LAYOUT_CLASS =
  /\s*\bpg-(?:stack|form|row|badge-heading|shown|note|inline|device(?:-screen)?)\b/g;

/** True for the `name` in `x.name`, `{ name: x }` and `<X name={x}>`. */
function isMemberName(node: ts.Identifier): boolean {
  const { parent } = node;
  return (
    (ts.isPropertyAccessExpression(parent) && parent.name === node) ||
    (ts.isPropertyAssignment(parent) && parent.name === node) ||
    ts.isJsxAttribute(parent)
  );
}

/** Identifiers a node refers to, without property and attribute names. */
function references(node: ts.Node): Set<string> {
  const names = new Set<string>();
  const visit = (current: ts.Node): void => {
    if (ts.isIdentifier(current) && !isMemberName(current)) names.add(current.text);
    ts.forEachChild(current, visit);
  };
  visit(node);
  return names;
}

function declaredNames(statement: ts.Statement): string[] {
  if (ts.isVariableStatement(statement)) {
    const names: string[] = [];
    const collect = (name: ts.BindingName): void => {
      if (ts.isIdentifier(name)) names.push(name.text);
      else
        for (const element of name.elements) {
          if (ts.isBindingElement(element)) collect(element.name);
        }
    };
    for (const declaration of statement.declarationList.declarations) collect(declaration.name);
    return names;
  }
  if (
    (ts.isFunctionDeclaration(statement) || ts.isTypeAliasDeclaration(statement)) &&
    statement.name
  ) {
    return [statement.name.text];
  }
  return [];
}

const publicPath = (path: string) => path.replace(/^(?:\.\.\/)+src\/(.+)\.js$/, `${PACKAGE}/$1`);

function demoTitle(node: ts.Node): string | undefined {
  if (!ts.isJsxElement(node) || node.openingElement.tagName.getText() !== 'Demo') return undefined;
  for (const attribute of node.openingElement.attributes.properties) {
    if (
      ts.isJsxAttribute(attribute) &&
      attribute.name.getText() === 'title' &&
      attribute.initializer &&
      ts.isStringLiteral(attribute.initializer)
    ) {
      return attribute.initializer.text;
    }
  }
  throw new Error('Demo needs a literal `title`, so its source can be found.');
}

/** The component around the demo, if the page wraps it in one (e.g. a provider). */
function wrapper(demo: ts.Node): ts.JsxElement | undefined {
  for (let node = demo.parent; node && !ts.isReturnStatement(node); node = node.parent) {
    if (ts.isJsxElement(node) && /^[A-Z]/.test(node.openingElement.tagName.getText())) return node;
  }
  return undefined;
}

function clean(jsx: string): string {
  return jsx.replace(/\sclassName="([^"]*)"/g, (_, value: string) => {
    const rest = value.replace(LAYOUT_CLASS, '').trim();
    return rest ? ` className="${rest}"` : '';
  });
}

/** One copyable example: a direct child of a `<Demo>`. */
export type Example = { label: string; source: string };

/** Playground remarks inside a demo are no examples (the same check runs in layout.tsx). */
const isNote = (node: ts.JsxElement | ts.JsxSelfClosingElement) =>
  /^<\w+ className="pg-note"/.test(node.getText());

/** The strings of `[…].map(…)` or of a page constant holding such an array. */
function arrayItems(expression: ts.Expression, statements: readonly ts.Statement[]): string[] {
  let node = expression;
  if (ts.isIdentifier(node)) {
    const { text } = node;
    const declaration = statements
      .filter(ts.isVariableStatement)
      .flatMap((statement) => [...statement.declarationList.declarations])
      .find(({ name }) => name.getText() === text);
    if (declaration?.initializer) node = declaration.initializer;
  }
  while (ts.isParenthesizedExpression(node) || ts.isAsExpression(node)) node = node.expression;
  if (!ts.isArrayLiteralExpression(node) || !node.elements.every(ts.isStringLiteral)) {
    throw new Error(`Demo: only arrays of strings can be mapped, found ${expression.getText()}.`);
  }
  return node.elements.map((element) => (element as ts.StringLiteral).text);
}

/** JSX of a `.map()` callback with the loop variable replaced by one value. */
function inline(jsx: ts.Node, variable: string, value: string): string {
  const start = jsx.getStart();
  const edits: { from: number; to: number; text: string }[] = [];
  const visit = (node: ts.Node): void => {
    if (ts.isJsxAttribute(node) && node.name.getText() === 'key') {
      edits.push({ from: node.getStart(), to: node.end, text: '' });
      return;
    }
    if (ts.isJsxExpression(node) && node.expression) {
      const { expression } = node;
      let text: string | undefined;
      if (ts.isIdentifier(expression) && expression.text === variable) text = value;
      if (
        ts.isTemplateExpression(expression) &&
        expression.templateSpans.every((span) => span.expression.getText() === variable)
      ) {
        text = expression.templateSpans.reduce(
          (result, span) => result + value + span.literal.text,
          expression.head.text,
        );
      }
      if (text !== undefined) {
        const isAttribute = ts.isJsxAttribute(node.parent);
        edits.push({ from: node.getStart(), to: node.end, text: isAttribute ? `"${text}"` : text });
        return;
      }
    }
    if (ts.isIdentifier(node) && node.text === variable && !isMemberName(node)) {
      edits.push({ from: node.getStart(), to: node.end, text: `'${value}'` });
    }
    ts.forEachChild(node, visit);
  };
  visit(jsx);
  return edits.reduceRight(
    (text, { from, to, text: replacement }) =>
      text.slice(0, from - start) + replacement + text.slice(to - start),
    jsx.getText(),
  );
}

/** First visible text or label inside an example. */
function textLabel(node: ts.Node): string | undefined {
  if (ts.isJsxText(node) && !node.containsOnlyTriviaWhiteSpaces) {
    return node.text.trim().replace(/\s+/g, ' ');
  }
  if (
    ts.isJsxAttribute(node) &&
    /^(?:aria-)?label$/.test(node.name.getText()) &&
    node.initializer &&
    ts.isStringLiteral(node.initializer)
  ) {
    return node.initializer.text;
  }
  return ts.forEachChild(node, textLabel);
}

/** The demo's children in render order; `.map()` over strings becomes one entry per item. */
function demoChildren(demo: ts.JsxElement, statements: readonly ts.Statement[]) {
  const result: { jsx: string; label: string | undefined }[] = [];
  for (const child of demo.children) {
    if (ts.isJsxText(child) && child.containsOnlyTriviaWhiteSpaces) continue;
    if (ts.isJsxElement(child) || ts.isJsxSelfClosingElement(child)) {
      if (!isNote(child)) result.push({ jsx: child.getText(), label: textLabel(child) });
      continue;
    }
    const call = ts.isJsxExpression(child) ? child.expression : undefined;
    const callback = call && ts.isCallExpression(call) ? call.arguments[0] : undefined;
    if (
      !call ||
      !ts.isCallExpression(call) ||
      !ts.isPropertyAccessExpression(call.expression) ||
      call.expression.name.text !== 'map' ||
      !callback ||
      !ts.isArrowFunction(callback)
    ) {
      throw new Error(`Demo: unsupported child ${child.getText()}`);
    }
    let body: ts.Node = callback.body;
    while (ts.isParenthesizedExpression(body)) body = body.expression;
    const variable = callback.parameters[0]!.name.getText();
    for (const value of arrayItems(call.expression.expression, statements)) {
      result.push({ jsx: inline(body, variable, value), label: value });
    }
  }
  return result;
}

const parse = (text: string) =>
  ts.createSourceFile('page.tsx', text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);

/** Demo title → one example per child, for one page file. */
export async function demoSources(page: string): Promise<Record<string, Example[]>> {
  const file = parse(page);
  const component = file.statements.find(
    (statement): statement is ts.FunctionDeclaration =>
      ts.isFunctionDeclaration(statement) &&
      !!statement.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.DefaultKeyword),
  );
  const imports = file.statements.filter(ts.isImportDeclaration);
  const topLevel = file.statements.filter(
    (node) => node !== component && !ts.isImportDeclaration(node),
  );
  const locals = component?.body?.statements.filter((node) => !ts.isReturnStatement(node)) ?? [];

  const demos = new Map<string, ts.JsxElement>();
  const find = (node: ts.Node): void => {
    const title = demoTitle(node);
    if (title !== undefined) demos.set(title, node as ts.JsxElement);
    else ts.forEachChild(node, find);
  };
  if (component) find(component);

  const render = async (demo: ts.JsxElement, child: string): Promise<string> => {
    const outer = wrapper(demo);
    const jsx = outer
      ? page.slice(outer.getStart(), demo.getStart()) + child + page.slice(demo.end, outer.end)
      : child;

    // Follow references from the JSX through hooks and constants
    const used = references(parse(`(${jsx})`));
    const included = new Set<ts.Statement>();
    for (let before = -1; before !== included.size;) {
      before = included.size;
      for (const statement of [...locals, ...topLevel]) {
        // The only effect on the pages enables Escape for CSS-only tooltips
        const isUsed = ts.isExpressionStatement(statement)
          ? jsx.includes('ds-tooltip-anchor')
          : declaredNames(statement).some((name) => used.has(name));
        if (!isUsed || included.has(statement)) continue;
        included.add(statement);
        for (const name of references(statement)) used.add(name);
      }
    }

    const importLines = imports.flatMap((declaration) => {
      const bindings = declaration.importClause?.namedBindings;
      if (!bindings || !ts.isNamedImports(bindings)) return [];
      const names = bindings.elements.filter((element) => used.has(element.name.text));
      if (names.length === 0) return [];
      const from = publicPath((declaration.moduleSpecifier as ts.StringLiteral).text);
      const type = declaration.importClause?.isTypeOnly ? 'type ' : '';
      return `import ${type}{ ${names.map((name) => name.getText()).join(', ')} } from '${from}';`;
    });
    const textOf = (nodes: readonly ts.Statement[]) =>
      nodes.filter((node) => included.has(node)).map((node) => node.getText());
    const source = [
      importLines.join('\n'),
      ...textOf(topLevel),
      `export function Example() {\n${textOf(locals).join('\n')}\nreturn (${jsx});\n}`,
    ].join('\n\n');
    return (await format(clean(source), { parser: 'typescript', singleQuote: true })).trim();
  };

  const entries = [...demos].map(async ([title, demo]) => {
    const children = demoChildren(demo, file.statements);
    const seen = new Map<string, number>();
    const examples = children.map(async ({ jsx, label = title }) => {
      const count = (seen.get(label) ?? 0) + 1;
      seen.set(label, count);
      return {
        // A single example is named by the demo itself
        label: children.length === 1 ? title : count > 1 ? `${label} (${count})` : label,
        source: await render(demo, jsx),
      };
    });
    return [title, await Promise.all(examples)] as const;
  });
  return Object.fromEntries(await Promise.all(entries));
}
