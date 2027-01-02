import type { Material } from '../../src/colors.js';
import { Button, type ButtonSize, type ButtonVariant } from '../../src/ui/button.js';
import { Comparison, Demo } from '../layout.js';

const variants: ButtonVariant[] = ['default', 'filled', 'primary', 'destructive', 'ghost', 'link'];
const materials: Material[] = [
  'outlined',
  'semi-transparent',
  'filled-1',
  'inverted',
  'vibrant',
  'origin',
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
      <Comparison title="Materials, with and without a colour">
        {[undefined, 'turquoise'].map((color) => (
          <div key={color ?? 'none'} className="pg-row">
            {materials.map((material) => (
              <Button key={material} color={color} material={material}>
                {material}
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
        <Button asChild>
          <a href="#button">Link styled as button</a>
        </Button>
      </Demo>
    </>
  );
}
