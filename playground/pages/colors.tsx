import { useId, useState, type ReactNode } from 'react';
import { defaultTheme, LIGHTNESS, overlays, roleNames, surfaces } from '../../src/colors.js';
import { CalendarDays } from '../../src/icons.js';
import { Badge } from '../../src/ui/badge.js';
import { Button } from '../../src/ui/button.js';
import { Card, CardDescription, CardHeader, CardTitle } from '../../src/ui/card.js';
import { Checkbox } from '../../src/ui/checkbox.js';
import { Chip } from '../../src/ui/chip.js';
import { Field } from '../../src/ui/field.js';
import { Icon } from '../../src/ui/icon.js';
import { Input } from '../../src/ui/input.js';
import { Label } from '../../src/ui/label.js';
import { Link } from '../../src/ui/link.js';
import { RadioGroup, RadioGroupItem } from '../../src/ui/radio-group.js';
import { SegmentedControl } from '../../src/ui/segmented-control.js';
import { Select } from '../../src/ui/select.js';
import { Switch } from '../../src/ui/switch.js';
import { Comparison, Demo } from '../layout.js';

// Written out, as the code of an example is taken from the source (demo-source.ts)
const ROLES = ['neutral', 'primary', 'accent', 'info', 'success', 'warning', 'critical'];
const COLORS = Object.keys(defaultTheme.colors);
const MATERIALS = [...Object.keys(surfaces), ...Object.keys(overlays)];
const STEPS = LIGHTNESS.map((_, step) => step);

const rolesOf = (color: string) => roleNames.filter((role) => defaultTheme.roles[role] === color);

/** All steps of a colour, and the two forms that are not steps. */
function Palette({ color }: { color: string }) {
  const roles = rolesOf(color);
  return (
    <div className="pg-palette" data-ds-color={color}>
      <div className="pg-palette-head">
        <h4 className="pg-palette-name">{color}</h4>
        {roles.length > 0 && <span className="pg-tone-soft">{roles.join(', ')}</span>}
        <span className="pg-palette-form" data-ds-color={color} data-ds-material="origin">
          origin
        </span>
        <span className="pg-palette-form" data-ds-color={color} data-ds-material="vibrant">
          vibrant
        </span>
      </div>
      <div className="pg-palette-steps">
        {STEPS.map((step) => (
          <span
            key={step}
            style={{
              background: `var(--ds-color-${step})`,
              color: `var(--ds-color-${step < 8 ? 14 : 0})`,
            }}
          >
            {step}
          </span>
        ))}
      </div>
    </div>
  );
}

type AreaProps = {
  title: string;
  color: string;
  material: string;
  children: (area: { color: string; material: string }) => ReactNode;
  /** Below the area, e.g. to compare */
  more?: (color: string) => ReactNode;
};

/** An area whose colour and material can be chosen. */
function Area({ title, color: firstColor, material: firstMaterial, children, more }: AreaProps) {
  const id = useId();
  const [color, setColor] = useState(firstColor);
  const [material, setMaterial] = useState(firstMaterial);
  return (
    <Comparison title={title}>
      <div className="pg-area-controls" role="group" aria-label={`Area: ${title}`}>
        <div className="pg-config-field">
          <Label htmlFor={`${id}-color`}>color</Label>
          <Select
            id={`${id}-color`}
            value={color}
            onChange={(event) => setColor(event.target.value)}
          >
            <optgroup label="Roles">
              {roleNames.map((role) => (
                <option key={role}>{role}</option>
              ))}
            </optgroup>
            <optgroup label="Colours">
              {COLORS.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </optgroup>
          </Select>
        </div>
        <div className="pg-config-field">
          <Label htmlFor={`${id}-material`}>material</Label>
          <Select
            id={`${id}-material`}
            value={material}
            onChange={(event) => setMaterial(event.target.value)}
          >
            <optgroup label="Surfaces">
              {Object.keys(surfaces).map((name) => (
                <option key={name}>{name}</option>
              ))}
            </optgroup>
            <optgroup label="Overlays">
              {Object.keys(overlays).map((name) => (
                <option key={name}>{name}</option>
              ))}
            </optgroup>
          </Select>
        </div>
      </div>
      <div className="pg-tone-surface pg-area" data-ds-color={color} data-ds-material={material}>
        {children({ color, material })}
      </div>
      {more?.(color)}
    </Comparison>
  );
}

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
      <Comparison title="Palette">
        {COLORS.map((color) => (
          <Palette key={color} color={color} />
        ))}
        <p className="pg-note">
          Steps 0 (dark) to 14 (light) are the same in light and dark. origin is the colour itself.
        </p>
      </Comparison>
      <Area
        title="Materials"
        color="turquoise"
        material="filled-1"
        more={(color) => (
          <div className="pg-examples">
            {MATERIALS.map((name) => (
              <div
                key={name}
                className="pg-tone-surface"
                data-ds-color={color}
                data-ds-material={name}
              >
                {name}
                <span className="pg-tone-soft">text-soft</span>
                <Icon as={CalendarDays} className="pg-tone-icon" />
              </div>
            ))}
          </div>
        )}
      >
        {() => (
          <>
            <p>
              text, for everything to read <span className="pg-tone-ratio">4.5:1</span>
            </p>
            <p className="pg-tone-soft">
              text-soft, text in the colour <span className="pg-tone-ratio">4.5:1</span>
            </p>
            <p className="pg-tone-critical">
              critical, for errors <span className="pg-tone-ratio">4.5:1</span>
            </p>
            <p className="pg-tone-with-icon">
              <Icon as={CalendarDays} className="pg-tone-icon" />
              icon, an icon in the colour <span className="pg-tone-ratio">3:1</span>
            </p>
            <div className="pg-row">
              <span className="pg-tone-fill pg-tone-fill--raised">raised</span>
              <span className="pg-tone-fill pg-tone-fill--strong">strong</span>
              <span className="pg-tone-fill">line</span>
            </div>
          </>
        )}
      </Area>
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
      <Area title="Components in an area" color="neutral" material="filled-1">
        {() => (
          <>
            <p>
              Text with <Link href="#link">a link</Link> and{' '}
              <Link href="#link" color="accent">
                one in accent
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
          </>
        )}
      </Area>
      <Area title="Cards and fields in an area" color="turquoise" material="filled-2">
        {({ color }) => (
          <div className="pg-stack">
            <div className="pg-row">
              <Card>
                <CardHeader>
                  <CardTitle>Default</CardTitle>
                  <CardDescription>A line, no background</CardDescription>
                </CardHeader>
              </Card>
              <Card material="filled-1">
                <CardHeader>
                  <CardTitle>filled-1</CardTitle>
                  <CardDescription>A surface of its own</CardDescription>
                </CardHeader>
              </Card>
            </div>
            <Field label="Name" hint="As on the door bell">
              <Input placeholder="Placeholder" />
            </Field>
            <Field label="Email" error="Enter an email address">
              <Input defaultValue="lea" />
            </Field>
            <Field label="Fruit">
              <Select defaultValue="pear">
                <option value="apple">Apple</option>
                <option value="pear">Pear</option>
              </Select>
            </Field>
            <div className="pg-row">
              <Checkbox defaultChecked>On</Checkbox>
              <Checkbox>Off</Checkbox>
              <Switch aria-label={`On, ${color}`} defaultChecked />
              <Switch aria-label={`Off, ${color}`} />
            </div>
            <RadioGroup aria-label={`Size, ${color}`} defaultValue="s">
              <RadioGroupItem value="s">Small</RadioGroupItem>
              <RadioGroupItem value="l">Large</RadioGroupItem>
            </RadioGroup>
            <SegmentedControl
              aria-label={`Period, ${color}`}
              defaultValue="day"
              items={[
                { value: 'day', label: 'Day' },
                { value: 'week', label: 'Week' },
              ]}
            />
          </div>
        )}
      </Area>
    </>
  );
}
