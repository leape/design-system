import '../styles/components.css';
import './playground.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { PageSection } from './layout.js';
import { pages } from './registry.js';
import { Toolbar } from './toolbar.js';

/**
 * Strict CSP page (csp.html sets default-src 'self'; script-src 'self'; style-src 'self').
 * Renders every registry page, including hidden fixtures, so tests/e2e/csp.spec.ts covers all.
 */
function CspApp() {
  return (
    <div className="pg-app">
      <header className="pg-header">
        <h1 className="pg-title">@leape/design-system under strict CSP</h1>
        <Toolbar />
      </header>
      <main className="pg-main" data-pages={pages.map((page) => page.id).join(' ')}>
        {pages.map((page) => (
          <PageSection key={page.id} page={page} />
        ))}
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CspApp />
  </StrictMode>,
);
