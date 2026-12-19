import '../styles/components.css';
import './playground.css';
import { StrictMode, useSyncExternalStore } from 'react';
import { createRoot } from 'react-dom/client';
import { PageSection } from './layout.js';
import { pages } from './registry.js';
import { Toolbar } from './toolbar.js';

function subscribeHash(onChange: () => void): () => void {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

function useHash(): string {
  return useSyncExternalStore(
    subscribeHash,
    () => window.location.hash.slice(1),
    () => '',
  );
}

const listed = pages.filter((page) => !page.hidden);

/** Hash routing: #<id> shows one page, an empty hash or #all shows every listed page. */
function App() {
  const hash = useHash();
  const current = pages.find((page) => page.id === hash);
  const shown = current ? [current] : listed;

  return (
    <div className="pg-app">
      <header className="pg-header">
        <h1 className="pg-title">@leape/design-system</h1>
        <Toolbar />
      </header>
      <div className="pg-layout">
        <nav className="pg-nav" aria-label="Pages">
          <ul>
            <li>
              <a href="#all" aria-current={current ? undefined : 'page'}>
                All
              </a>
            </li>
            {listed.map((page) => (
              <li key={page.id}>
                <a href={`#${page.id}`} aria-current={current?.id === page.id ? 'page' : undefined}>
                  {page.title}
                </a>
              </li>
            ))}
            <li>
              <a href="./csp.html">Strict CSP page</a>
            </li>
          </ul>
        </nav>
        <main className="pg-main">
          {shown.map((page) => (
            <PageSection key={page.id} page={page} />
          ))}
        </main>
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
