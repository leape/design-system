import {
  Children,
  createContext,
  isValidElement,
  useContext,
  useId,
  useState,
  type ReactNode,
} from 'react';
import { Code } from '../src/icons.js';
import { Icon } from '../src/ui/icon.js';
import { IconButton } from '../src/ui/icon-button.js';
import { configs } from './configs.js';
import { Configurator } from './configurator.js';
import { CopyButton } from './copy-button.js';
import type { PageCode } from './content-plugin.js';
import type { PlaygroundPage } from './registry.js';

/** Examples of the current page; empty where no code is shown (CSP page). */
const CodeContext = createContext<PageCode>({});

type PageSectionProps = {
  page: PlaygroundPage;
  code?: PageCode | undefined;
  /** Rendered component docs (HTML from docs/components) */
  docs?: string | undefined;
};

/** One registry page as a labelled section. */
export function PageSection({ page, code = {}, docs }: PageSectionProps) {
  const { id, title, Component } = page;
  return (
    <section className="pg-page" data-page={id} aria-labelledby={`page-${id}`}>
      <h2 id={`page-${id}`} className="pg-page-title">
        {title}
      </h2>
      {configs[id] && <Configurator title={title} config={configs[id]} />}
      <CodeContext value={code}>
        <Component />
      </CodeContext>
      {docs && (
        <div className="pg-docs">
          <h3>Documentation</h3>
          {/* Own Markdown files, rendered at build time (content-plugin.ts) */}
          <div dangerouslySetInnerHTML={{ __html: docs }} />
        </div>
      )}
    </section>
  );
}

/** Variants side by side, to compare them. Their code comes from the configurator. */
export function Comparison({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="pg-demo">
      <h3 className="pg-demo-title">{title}</h3>
      {children}
    </div>
  );
}

const isNote = (child: ReactNode) =>
  isValidElement<{ className?: string }>(child) && child.props.className === 'pg-note';

/**
 * A titled group of examples. Every child is an example with its own source (see
 * demo-source.ts); children with the class `pg-note` are remarks.
 */
export function Demo({ title, children }: { title: string; children: ReactNode }) {
  const examples = useContext(CodeContext)[title];
  const panelId = useId();
  const [selected, setSelected] = useState<number>();
  const all = Children.toArray(children);
  const items = all.filter((child) => !isNote(child));
  const notes = all.filter(isNote);
  const open = selected === undefined ? undefined : examples?.[selected];

  return (
    <div className="pg-demo">
      <h3 className="pg-demo-title">{title}</h3>
      <div className={items.length > 1 ? 'pg-examples' : 'pg-examples pg-examples--single'}>
        {items.map((child, index) => (
          <div key={index} className="pg-example" data-example>
            <div className="pg-example-stage">{child}</div>
            {examples?.[index] && (
              <div className="pg-example-bar">
                {/* A single example carries the name of the demo above it */}
                <span>{items.length > 1 && examples[index].label}</span>
                <IconButton
                  className="pg-example-action"
                  variant="ghost"
                  label={`Show code: ${examples[index].label}`}
                  aria-expanded={selected === index}
                  aria-controls={selected === index ? panelId : undefined}
                  onClick={() => setSelected(selected === index ? undefined : index)}
                >
                  <Icon as={Code} />
                </IconButton>
                <CopyButton {...examples[index]} onFail={() => setSelected(index)} />
              </div>
            )}
          </div>
        ))}
      </div>
      {open && (
        <div id={panelId} className="pg-panel" role="group" aria-label={`Code: ${open.label}`}>
          {items.length > 1 && <p className="pg-panel-title">{open.label}</p>}
          {/* Own source, highlighted at build time (highlight.ts) */}
          <div dangerouslySetInnerHTML={{ __html: open.html }} />
        </div>
      )}
      {notes}
    </div>
  );
}
