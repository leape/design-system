import type { ButtonVariant } from '../../src/ui/button.js';
import { IconButton } from '../../src/ui/icon-button.js';
import { CloseIcon, PlusIcon } from '../icons.js';
import { Demo } from '../layout.js';

const variants: ButtonVariant[] = ['default', 'secondary', 'outline', 'ghost', 'destructive'];

export default function IconButtonPage() {
  return (
    <>
      <Demo title="Variants">
        {variants.map((variant) => (
          <IconButton key={variant} variant={variant} label={`Add (${variant})`}>
            <PlusIcon />
          </IconButton>
        ))}
      </Demo>
      <Demo title="Disabled">
        {variants.map((variant) => (
          <IconButton key={variant} variant={variant} label={`Close (${variant})`} disabled>
            <CloseIcon />
          </IconButton>
        ))}
      </Demo>
    </>
  );
}
