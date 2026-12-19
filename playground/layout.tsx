import type { ReactNode } from 'react';
import type { PlaygroundPage } from './registry.js';

/** One registry page as a labelled section. */
export function PageSection({ page }: { page: PlaygroundPage }) {
  const { id, title, Component } = page;
  return (
    <section className="pg-page" data-page={id} aria-labelledby={`page-${id}`}>
      <h2 id={`page-${id}`} className="pg-page-title">
        {title}
      </h2>
      <Component />
    </section>
  );
}

/** A titled group of examples inside a page. */
export function Demo({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="pg-demo">
      <h3 className="pg-demo-title">{title}</h3>
      <div className="pg-row">{children}</div>
    </div>
  );
}
