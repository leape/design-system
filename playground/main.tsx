import '../styles/components.css';
import './playground.css';
import content from 'virtual:playground-content';
import { StrictMode, useSyncExternalStore, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { SkipLink } from '../src/ui/skip-link.js';
import { PageSection } from './layout.js';
import { groups, pages } from './registry.js';
import { StartPage } from './start.js';
import { Toolbar } from './toolbar.js';

function subscribeHash(onChange: () => void): () => void {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

let route = '';
/** Current hash; `#main` is the target of the skip link and keeps the page. */
function readHash(): string {
  const hash = window.location.hash.slice(1);
  if (hash !== 'main') route = hash;
  return route;
}

function useHash(): string {
  return useSyncExternalStore(subscribeHash, readHash, () => '');
}

const listed = pages.filter((page) => !page.hidden);

/**
 * Hash routing: #<id> (or #<id>/<section> for a docs heading) shows one page, #all every listed
 * page, anything else the start page.
 */
function App() {
  const route = useHash().split('/')[0];
  const current = pages.find((page) => page.id === route);

  return (
    <div className="pg-app">
      <SkipLink href="#main">Skip to content</SkipLink>
      <header className="pg-header">
        <h1 className="pg-title">@leape/design-system</h1>
        <Toolbar />
      </header>
      <div className="pg-layout">
        <nav className="pg-nav" aria-label="Pages">
          <ul>
            <NavItem href="#" current={!current && route !== 'all'}>
              Overview
            </NavItem>
            <NavItem href="#all" current={route === 'all'}>
              All on one page
            </NavItem>
          </ul>
          {groups.map((group) => (
            <div key={group}>
              <h2 id={`nav-${group}`} className="pg-nav-title">
                {group}
              </h2>
              <ul aria-labelledby={`nav-${group}`}>
                {listed
                  .filter((page) => page.group === group)
                  .map((page) => (
                    <NavItem key={page.id} href={`#${page.id}`} current={page === current}>
                      {page.title}
                    </NavItem>
                  ))}
              </ul>
            </div>
          ))}
          <ul>
            <NavItem href="./csp.html">Strict CSP page</NavItem>
          </ul>
        </nav>
        <main id="main" className="pg-main" tabIndex={-1}>
          {current ? (
            <PageSection
              key={current.id}
              page={current}
              code={content.code[current.id]}
              docs={content.docs[current.id]}
            />
          ) : route === 'all' ? (
            listed.map((page) => (
              <PageSection key={page.id} page={page} code={content.code[page.id]} />
            ))
          ) : (
            <StartPage summaries={content.summaries} />
          )}
        </main>
      </div>
    </div>
  );
}

type NavItemProps = { href: string; current?: boolean; children: ReactNode };

function NavItem({ href, current = false, children }: NavItemProps) {
  return (
    <li>
      <a href={href} aria-current={current ? 'page' : undefined}>
        {children}
      </a>
    </li>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
