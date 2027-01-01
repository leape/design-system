import { Button } from '../../src/ui/button.js';
import { VisuallyHidden } from '../../src/ui/visually-hidden.js';
import { X } from '../../src/icons.js';
import { Icon } from '../../src/ui/icon.js';
import { Demo } from '../layout.js';

export default function VisuallyHiddenPage() {
  return (
    <Demo title="Screen-reader text inside an icon-only button">
      <Button variant="outline" size="icon">
        <Icon as={X} />
        <VisuallyHidden>Dismiss hint</VisuallyHidden>
      </Button>
      <p className="pg-note">The button above is announced as “Dismiss hint”.</p>
    </Demo>
  );
}
