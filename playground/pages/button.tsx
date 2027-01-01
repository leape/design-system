import { Button, type ButtonSize, type ButtonVariant } from '../../src/ui/button.js';
import { Comparison, Demo } from '../layout.js';

const variants: ButtonVariant[] = [
  'default',
  'secondary',
  'outline',
  'ghost',
  'destructive',
  'link',
];
const sizes: ButtonSize[] = ['sm', 'md', 'lg'];

export default function ButtonPage() {
  return (
    <>
      <Comparison title="All variants, enabled and disabled">
        {[false, true].map((disabled) => (
          <div key={String(disabled)} className="pg-row">
            {variants.map((variant) => (
              <Button key={variant} variant={variant} disabled={disabled}>
                {variant}
              </Button>
            ))}
          </div>
        ))}
      </Comparison>
      <Comparison title="All sizes">
        <div className="pg-row">
          {sizes.map((size) => (
            <Button key={size} size={size}>
              Size {size}
            </Button>
          ))}
        </div>
      </Comparison>
      <Demo title="asChild (link)">
        <Button asChild variant="outline">
          <a href="#button">Link styled as button</a>
        </Button>
      </Demo>
    </>
  );
}
