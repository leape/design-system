import { Check, X } from '../../src/icons.js';
import type { Material } from '../../src/colors.js';
import { Badge, type BadgeSize } from '../../src/ui/badge.js';
import { Icon } from '../../src/ui/icon.js';
import { Comparison, Demo } from '../layout.js';

const materials: Material[] = [
  'outlined',
  'semi-transparent',
  'transparent',
  'filled-1',
  'filled-2',
  'inverted',
  'vibrant',
  'origin',
];
const sizes: BadgeSize[] = ['xs', 'sm', 'md'];

export default function BadgePage() {
  return (
    <>
      <Comparison title="All materials">
        {materials.map((material) => (
          <div key={material} className="pg-row">
            <Badge material={material}>{material}</Badge>
            <Badge color="primary" material={material}>
              primary
            </Badge>
            <Badge color="primary" material={material} number={1}>
              With number
            </Badge>
          </div>
        ))}
      </Comparison>
      <Comparison title="All sizes">
        <div className="pg-row">
          {sizes.map((size) => (
            <Badge key={size} size={size} number={1}>
              Size {size}
            </Badge>
          ))}
        </div>
      </Comparison>
      <Demo title="With an icon">
        <Badge>
          <Icon as={Check} />
          Do
        </Badge>
        <Badge>
          <Icon as={X} />
          Don’t
        </Badge>
      </Demo>
      <Demo title="In a heading">
        <h3 className="pg-badge-heading">
          <Badge size="sm" number={1}>
            Discovery
          </Badge>{' '}
          Twelve interviews
        </h3>
      </Demo>
      <Demo title="Number only">
        <Badge number={1} />
        <Badge number={12} />
        <Badge size="sm" number={128} />
      </Demo>
    </>
  );
}
