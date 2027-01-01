import { Link } from '../src/ui/link.js';
import { previews } from './previews.js';
import { groups, pages } from './registry.js';

/** Start page: every component as a tile with a preview, grouped by purpose. */
export function StartPage({ summaries }: { summaries: Record<string, string> }) {
  return (
    <div className="pg-start" data-start>
      {groups.map((group) => (
        <section key={group} className="pg-group" aria-labelledby={`group-${group}`}>
          <h2 id={`group-${group}`} className="pg-page-title">
            {group}
          </h2>
          <ul className="pg-tiles">
            {pages
              .filter((page) => page.group === group)
              .map(({ id, title }) => (
                <li key={id} className="pg-tile">
                  {/* Picture of the component: not focusable, not read out */}
                  <div className="pg-tile-stage" inert>
                    {previews[id]}
                  </div>
                  <div className="pg-tile-text">
                    <h3>
                      <Link href={`#${id}`} className="pg-tile-link">
                        {title}
                      </Link>
                    </h3>
                    {summaries[id] && <p className="pg-note">{summaries[id]}</p>}
                  </div>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
