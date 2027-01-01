import { SkipLink } from '../../src/ui/skip-link.js';
import { Demo } from '../layout.js';

export default function SkipLinkPage() {
  return (
    <Demo title="Shown as with focus">
      <SkipLink href="#main" className="pg-shown">
        Skip to content
      </SkipLink>
      <p className="pg-note">
        Hidden until it has focus. This page has one: reload it and press Tab once to see it at the
        top.
      </p>
    </Demo>
  );
}
