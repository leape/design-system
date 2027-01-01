import { Check, X } from '../../src/icons.js';
import { Badge, type BadgeAppearance, type BadgeSize } from '../../src/ui/badge.js';
import { Icon } from '../../src/ui/icon.js';
import { Comparison, Demo } from '../layout.js';

const appearances: BadgeAppearance[] = ['outline', 'soft', 'solid'];
const sizes: BadgeSize[] = ['xs', 'sm', 'md'];

export default function BadgePage() {
  return (
    <>
      <Comparison title="All looks">
        {appearances.map((appearance) => (
          <div key={appearance} className="pg-row">
            <Badge appearance={appearance}>{appearance}</Badge>
            <Badge appearance={appearance} number={1}>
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
