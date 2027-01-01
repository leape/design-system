import { Plus } from '../../src/icons.js';
import type { ButtonVariant } from '../../src/ui/button.js';
import { Icon } from '../../src/ui/icon.js';
import { IconButton, type IconButtonSize } from '../../src/ui/icon-button.js';
import { Comparison } from '../layout.js';

const variants: ButtonVariant[] = ['default', 'secondary', 'outline', 'ghost', 'destructive'];
const sizes: IconButtonSize[] = ['sm', 'md', 'lg'];

export default function IconButtonPage() {
  return (
    <>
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
      <Comparison title="All sizes">
        <div className="pg-row">
          {sizes.map((size) => (
            <IconButton key={size} size={size} variant="outline" label={`Add (${size})`}>
              <Icon as={Plus} />
            </IconButton>
          ))}
        </div>
      </Comparison>
    </>
  );
}
