import { Badge } from '../../src/ui/badge.js';
import { Button } from '../../src/ui/button.js';
import { Chip } from '../../src/ui/chip.js';
import { Link } from '../../src/ui/link.js';
import { Comparison, Demo } from '../layout.js';

const ROLES = ['neutral', 'primary', 'info', 'success', 'warning', 'critical'];
const MATERIALS = [
  'filled-1',
  'filled-2',
  'inverted',
  'vibrant',
  'origin',
  'outlined',
  'semi-transparent',
  'transparent',
];

const AREAS = [
  ['neutral', 'filled-1'],
  ['turquoise', 'filled-2'],
  ['yellow', 'vibrant'],
  ['violet', 'inverted'],
  ['blue', 'origin'],
];

/** Colour tokens (docs/colors.md). `.pg-tone-surface` in playground.css reads them. */
export default function ColorsPage() {
  return (
    <>
      <Demo title="Roles">
        {ROLES.map((role) => (
          <div
            key={role}
            className="pg-tone-surface"
            data-ds-color={role}
            data-ds-material="origin"
          >
            {role}
          </div>
        ))}
      </Demo>
      <Demo title="Materials">
        {MATERIALS.map((material) => (
          <div
            key={material}
            className="pg-tone-surface"
            data-ds-color="turquoise"
            data-ds-material={material}
          >
            {material}
            <span className="pg-tone-accent">Text in the colour</span>
          </div>
        ))}
      </Demo>
      <Demo title="Nesting">
        <div className="pg-tone-surface" data-ds-color="turquoise" data-ds-material="filled-1">
          <p>Turquoise area</p>
          <div className="pg-tone-surface" data-ds-material="filled-2">
            <p>Only the material changes, still turquoise</p>
            <div className="pg-tone-surface" data-ds-color="yellow">
              Only the colour changes, still filled-2
            </div>
          </div>
          <div className="pg-tone-surface" data-ds-color="blue" data-ds-material="origin">
            <p>Blue</p>
            <div
              className="pg-tone-surface"
              data-ds-color="yellow"
              data-ds-material="semi-transparent"
            >
              An overlay keeps the text of the surface
            </div>
          </div>
        </div>
        <p className="pg-note">The box reads --ds-color-bg, --ds-color-text and --ds-color-line.</p>
      </Demo>
      <Comparison title="Components in an area">
        {AREAS.map(([color, material]) => (
          <div
            key={`${color} ${material}`}
            className="pg-tone-surface"
            data-ds-color={color}
            data-ds-material={material}
          >
            <p>
              {color}, {material}: <Link href="#link">a link</Link> and{' '}
              <Link href="#link" color="primary">
                one in primary
              </Link>
            </p>
            <div className="pg-row">
              <Badge number={1}>Badge</Badge>
              <Badge material="semi-transparent" number={1}>
                Tinted
              </Badge>
              <Chip defaultPressed={false}>Chip</Chip>
              <Chip check defaultPressed>
                Selected
              </Chip>
            </div>
            <div className="pg-row">
              <Button>Default</Button>
              <Button variant="filled">Filled</Button>
              <Button variant="primary">Primary</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
            </div>
          </div>
        ))}
      </Comparison>
    </>
  );
}
