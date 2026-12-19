import { Button } from '../../src/ui/button.js';
import { VisuallyHidden } from '../../src/ui/visually-hidden.js';
import { CloseIcon } from '../icons.js';
import { Demo } from '../layout.js';

export default function VisuallyHiddenPage() {
  return (
    <Demo title="Screen-reader text inside an icon-only button">
      <Button variant="outline" size="icon">
        <CloseIcon />
        <VisuallyHidden>Dismiss hint</VisuallyHidden>
      </Button>
      <p className="pg-note">The button above is announced as “Dismiss hint”.</p>
    </Demo>
  );
}
