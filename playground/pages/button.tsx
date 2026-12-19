import { Button, type ButtonSize, type ButtonVariant } from '../../src/ui/button.js';
import { PlusIcon } from '../icons.js';
import { Demo } from '../layout.js';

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
      <Demo title="Variants">
        {variants.map((variant) => (
          <Button key={variant} variant={variant}>
            {variant}
          </Button>
        ))}
      </Demo>
      <Demo title="Disabled">
        {variants.map((variant) => (
          <Button key={variant} variant={variant} disabled>
            {variant}
          </Button>
        ))}
      </Demo>
      <Demo title="Sizes">
        {sizes.map((size) => (
          <Button key={size} size={size}>
            Size {size}
          </Button>
        ))}
        <Button size="icon" aria-label="Add">
          <PlusIcon />
        </Button>
      </Demo>
      <Demo title="With icon">
        <Button>
          <PlusIcon />
          New entry
        </Button>
        <Button variant="outline">
          <PlusIcon />
          New entry
        </Button>
      </Demo>
      <Demo title="asChild (link)">
        <Button asChild variant="outline">
          <a href="#button">Link styled as button</a>
        </Button>
      </Demo>
    </>
  );
}
