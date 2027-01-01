import { Plus } from '../../src/icons.js';
import type { ButtonVariant } from '../../src/ui/button.js';
import { Icon } from '../../src/ui/icon.js';
import { IconButton } from '../../src/ui/icon-button.js';
import { Comparison } from '../layout.js';

const variants: ButtonVariant[] = ['default', 'secondary', 'outline', 'ghost', 'destructive'];

export default function IconButtonPage() {
  return (
    <Comparison title="All variants, enabled and disabled">
      {[false, true].map((disabled) => (
        <div key={String(disabled)} className="pg-row">
          {variants.map((variant) => (
            <IconButton
              key={variant}
              variant={variant}
              label={`Add (${variant})`}
              disabled={disabled}
            >
              <Icon as={Plus} />
            </IconButton>
          ))}
        </div>
      ))}
    </Comparison>
  );
}
