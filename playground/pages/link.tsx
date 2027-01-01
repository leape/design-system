import { externalAttrs } from '../../src/dom/link.js';
import { Icon } from '../../src/ui/icon.js';
import { Link } from '../../src/ui/link.js';
import { Demo } from '../layout.js';

const NEW_TAB = 'opens in a new tab';
const RADIX = 'https://www.radix-ui.com/';

export default function LinkPage() {
  return (
    <>
      <Demo title="In running text">
        <p>
          Links take colour and size from the text around them, with an arrow for{' '}
          <Link href="#button" icon>
            internal targets
          </Link>{' '}
          or without one for an{' '}
          <Link href={RADIX} newTabLabel={NEW_TAB}>
            external link
          </Link>{' '}
          that opens in a new tab.
        </p>
      </Demo>
      <Demo title="CSS only (no React)">
        <p>
          The same look with a class:{' '}
          <a className="ds-link" href="#card">
            internal
          </a>{' '}
          and{' '}
          <a className="ds-link" href={RADIX} {...externalAttrs(RADIX)}>
            external
            <span className="ds-link-icon" aria-hidden="true">
              {'\u2060'}
              <Icon name="arrowUpRight" />
            </span>
            <span className="ds-link-hint"> ({NEW_TAB})</span>
          </a>
          .
        </p>
      </Demo>
    </>
  );
}
