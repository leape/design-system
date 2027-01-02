import { CalendarDays, ChartColumn, House, Plus } from '../src/icons.js';
import { Badge } from '../src/ui/badge.js';
import { Button } from '../src/ui/button.js';
import { Checkbox } from '../src/ui/checkbox.js';
import { Field } from '../src/ui/field.js';
import { Icon } from '../src/ui/icon.js';
import { IconButton } from '../src/ui/icon-button.js';
import { Input } from '../src/ui/input.js';
import { Link } from '../src/ui/link.js';
import { Loader } from '../src/ui/loader.js';
import { Chip } from '../src/ui/chip.js';
import { SegmentedControl } from '../src/ui/segmented-control.js';
import { Select } from '../src/ui/select.js';
import { Switch } from '../src/ui/switch.js';
import { TabBar } from '../src/ui/tab-bar.js';
import { Textarea } from '../src/ui/textarea.js';
import { Tooltip, TooltipContent, TooltipTrigger } from '../src/ui/tooltip.js';
import { defaultTheme, overlays, roleNames, surfaces } from '../src/colors.js';
import type { IconComponent } from '../src/ui/icon.js';
import type { Item, JsxNode } from './jsx-code.js';

/** A property in the configurator; a choice starts with `initial` or its first option. */
export type Control =
  | { type: 'choice'; label: string; options: readonly string[]; initial?: string }
  | { type: 'switch'; label: string }
  | { type: 'text'; label: string; initial: string };

export type Values = Record<string, string | boolean>;

export type Config = {
  controls: Record<string, Control>;
  /** For components that fill their container: gives the preview a width */
  wide?: boolean;
  build: (values: Values) => JsxNode;
};

/** Start values of all controls. */
export function initialValues(config: Config): Values {
  return Object.fromEntries(
    Object.entries(config.controls).map(([name, control]) => [
      name,
      control.type === 'choice'
        ? (control.initial ?? control.options[0]!)
        : control.type === 'switch'
          ? false
          : control.initial,
    ]),
  );
}

/** Leaves out a value that equals the component's default. */
const unless = (value: string | boolean | undefined, standard: string) =>
  value === standard ? undefined : value;

const color = {
  type: 'choice',
  label: 'color',
  options: ['none', ...roleNames, ...Object.keys(defaultTheme.colors)],
} as const;
const material = {
  type: 'choice',
  label: 'material',
  options: [...Object.keys(surfaces), ...Object.keys(overlays)],
  initial: 'outlined',
} as const;

/** Leaves out what a variant does not take: roles have their colour, only `default` a material. */
const buttonColors = (
  variant: unknown,
  color: string | boolean | undefined,
  material: string | boolean | undefined,
) => ({
  color: variant === 'primary' || variant === 'destructive' ? undefined : unless(color, 'none'),
  material: variant === 'default' ? unless(material, 'outlined') : undefined,
});

const icon = (value: IconComponent, name: string): JsxNode => ({
  component: Icon,
  name: 'Icon',
  from: 'ui/icon',
  props: { as: { value, name, from: 'icons' } },
});

/** Empty text fields leave the prop out. */
const optional = (value: string | boolean | undefined) => value || undefined;

const SEGMENTS: Item[] = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
];

const TABS = [
  { id: 'today', label: 'Today', icon: icon(House, 'House') },
  { id: 'calendar', label: 'Calendar', icon: icon(CalendarDays, 'CalendarDays') },
  { id: 'insights', label: 'Insights', icon: icon(ChartColumn, 'ChartColumn') },
];

const EXTERNAL = 'https://www.radix-ui.com/';

const option = (value: string, label: string): JsxNode => ({
  component: 'option',
  name: 'option',
  props: { value },
  children: [label],
});

/** Configurators by page id. */
export const configs: Record<string, Config> = {
  button: {
    controls: {
      variant: {
        type: 'choice',
        label: 'variant',
        options: ['default', 'filled', 'primary', 'destructive', 'ghost', 'link'],
      },
      color,
      material,
      size: { type: 'choice', label: 'size', options: ['sm', 'md', 'lg'], initial: 'md' },
      icon: { type: 'switch', label: 'Icon' },
      disabled: { type: 'switch', label: 'disabled' },
      text: { type: 'text', label: 'Text', initial: 'New entry' },
    },
    build: ({ variant, color, material, size, icon: hasIcon, disabled, text }) => ({
      component: Button,
      name: 'Button',
      from: 'ui/button',
      props: {
        variant: unless(variant, 'default'),
        ...buttonColors(variant, color, material),
        size: unless(size, 'md'),
        disabled,
      },
      children: [...(hasIcon ? [icon(Plus, 'Plus')] : []), String(text)],
    }),
  },
  link: {
    controls: {
      target: { type: 'choice', label: 'Target', options: ['internal', 'external'] },
      icon: { type: 'switch', label: 'icon' },
      color,
      text: { type: 'text', label: 'Text', initial: 'Read more' },
    },
    build: ({ target, icon, color, text }) => ({
      component: Link,
      name: 'Link',
      from: 'ui/link',
      props: {
        href: target === 'external' ? EXTERNAL : '/work',
        newTabLabel: target === 'external' ? 'opens in a new tab' : undefined,
        icon,
        color: unless(color, 'none'),
      },
      children: [String(text)],
    }),
  },
  loader: {
    controls: {
      variant: { type: 'choice', label: 'variant', options: ['spinner', 'dots'] },
      size: { type: 'choice', label: 'size', options: ['1em', 'sm', 'md', 'lg'] },
      text: { type: 'text', label: 'Text', initial: 'Loading entries' },
      hidden: { type: 'switch', label: 'Text for screen readers only' },
    },
    build: ({ variant, size, text, hidden }) => ({
      component: Loader,
      name: 'Loader',
      from: 'ui/loader',
      props: {
        variant: unless(variant, 'spinner'),
        size: unless(size, '1em'),
        label: hidden ? optional(text) : undefined,
      },
      children: text && !hidden ? [String(text)] : undefined,
    }),
  },
  badge: {
    controls: {
      color,
      material,
      size: { type: 'choice', label: 'size', options: ['xs', 'sm', 'md'], initial: 'xs' },
      number: { type: 'text', label: 'number', initial: '' },
      text: { type: 'text', label: 'Text', initial: 'Discovery' },
    },
    build: ({ color, material, size, number, text }) => ({
      component: Badge,
      name: 'Badge',
      from: 'ui/badge',
      props: {
        color: unless(color, 'none'),
        material: unless(material, 'outlined'),
        size: unless(size, 'xs'),
        number: optional(number),
      },
      children: text ? [String(text)] : undefined,
    }),
  },
  chip: {
    controls: {
      color,
      material,
      size: { type: 'choice', label: 'size', options: ['xs', 'sm', 'md'], initial: 'sm' },
      defaultPressed: { type: 'switch', label: 'defaultPressed' },
      check: { type: 'switch', label: 'check' },
      disabled: { type: 'switch', label: 'disabled' },
      text: { type: 'text', label: 'Text', initial: 'Calm' },
    },
    build: ({ color, material, size, defaultPressed, check, disabled, text }) => ({
      component: Chip,
      name: 'Chip',
      from: 'ui/chip',
      props: {
        color: unless(color, 'none'),
        material: unless(material, 'outlined'),
        size: unless(size, 'sm'),
        defaultPressed,
        check,
        disabled,
      },
      children: [String(text)],
    }),
  },
  'icon-button': {
    controls: {
      variant: {
        type: 'choice',
        label: 'variant',
        options: ['default', 'filled', 'primary', 'destructive', 'ghost'],
      },
      color,
      material,
      size: { type: 'choice', label: 'size', options: ['sm', 'md', 'lg'], initial: 'md' },
      disabled: { type: 'switch', label: 'disabled' },
      label: { type: 'text', label: 'label', initial: 'Add' },
    },
    build: ({ variant, color, material, size, disabled, label }) => ({
      component: IconButton,
      name: 'IconButton',
      from: 'ui/icon-button',
      props: {
        variant: unless(variant, 'default'),
        ...buttonColors(variant, color, material),
        size: unless(size, 'md'),
        label,
        disabled,
      },
      children: [icon(Plus, 'Plus')],
    }),
  },
  field: {
    wide: true,
    controls: {
      label: { type: 'text', label: 'label', initial: 'Email' },
      hint: { type: 'text', label: 'hint', initial: 'For replies only.' },
      error: { type: 'text', label: 'error', initial: '' },
    },
    build: ({ label, hint, error }) => ({
      component: Field,
      name: 'Field',
      from: 'ui/field',
      props: { label: optional(label), hint: optional(hint), error: optional(error) },
      children: [{ component: Input, name: 'Input', from: 'ui/input', props: { type: 'email' } }],
    }),
  },
  input: {
    wide: true,
    controls: {
      type: {
        type: 'choice',
        label: 'type',
        options: ['text', 'email', 'number', 'password', 'search'],
      },
      invalid: { type: 'switch', label: 'invalid' },
      disabled: { type: 'switch', label: 'disabled' },
      label: { type: 'text', label: 'aria-label', initial: 'Name' },
      placeholder: { type: 'text', label: 'placeholder', initial: 'Your name' },
    },
    build: ({ type, invalid, disabled, label, placeholder }) => ({
      component: Input,
      name: 'Input',
      from: 'ui/input',
      props: {
        type: unless(type, 'text'),
        'aria-label': label,
        placeholder: optional(placeholder),
        invalid,
        disabled,
      },
    }),
  },
  textarea: {
    wide: true,
    controls: {
      invalid: { type: 'switch', label: 'invalid' },
      disabled: { type: 'switch', label: 'disabled' },
      label: { type: 'text', label: 'aria-label', initial: 'Note' },
      placeholder: { type: 'text', label: 'placeholder', initial: 'How was your day?' },
    },
    build: ({ invalid, disabled, label, placeholder }) => ({
      component: Textarea,
      name: 'Textarea',
      from: 'ui/textarea',
      props: { 'aria-label': label, placeholder: optional(placeholder), invalid, disabled },
    }),
  },
  select: {
    wide: true,
    controls: {
      placeholder: { type: 'text', label: 'placeholder', initial: 'Choose a mood' },
      invalid: { type: 'switch', label: 'invalid' },
      disabled: { type: 'switch', label: 'disabled' },
      label: { type: 'text', label: 'aria-label', initial: 'Mood' },
    },
    build: ({ placeholder, invalid, disabled, label }) => ({
      component: Select,
      name: 'Select',
      from: 'ui/select',
      props: { 'aria-label': label, placeholder: optional(placeholder), invalid, disabled },
      children: [option('calm', 'Calm'), option('tired', 'Tired'), option('restless', 'Restless')],
    }),
  },
  switch: {
    controls: {
      defaultChecked: { type: 'switch', label: 'defaultChecked' },
      disabled: { type: 'switch', label: 'disabled' },
      label: { type: 'text', label: 'aria-label', initial: 'Reminder' },
    },
    build: ({ defaultChecked, disabled, label }) => ({
      component: Switch,
      name: 'Switch',
      from: 'ui/switch',
      props: { 'aria-label': label, defaultChecked, disabled },
    }),
  },
  checkbox: {
    controls: {
      defaultChecked: {
        type: 'choice',
        label: 'defaultChecked',
        options: ['false', 'true', 'indeterminate'],
      },
      invalid: { type: 'switch', label: 'invalid' },
      disabled: { type: 'switch', label: 'disabled' },
      text: { type: 'text', label: 'Text', initial: 'Email' },
    },
    build: ({ defaultChecked, invalid, disabled, text }) => ({
      component: Checkbox,
      name: 'Checkbox',
      from: 'ui/checkbox',
      props: {
        defaultChecked: defaultChecked === 'true' || unless(defaultChecked, 'false'),
        invalid,
        disabled,
      },
      children: [String(text)],
    }),
  },
  'segmented-control': {
    wide: true,
    controls: {
      segments: { type: 'choice', label: 'Segments', options: ['2', '3'], initial: '3' },
      disabledSegment: { type: 'switch', label: 'Last segment disabled' },
      disabled: { type: 'switch', label: 'disabled' },
      label: { type: 'text', label: 'aria-label', initial: 'Range' },
    },
    build: ({ segments, disabledSegment, disabled, label }) => ({
      component: SegmentedControl,
      name: 'SegmentedControl',
      from: 'ui/segmented-control',
      props: {
        'aria-label': label,
        defaultValue: 'day',
        items: SEGMENTS.slice(0, Number(segments)).map((item, index, { length }) =>
          disabledSegment && index === length - 1 ? { ...item, disabled: true } : item,
        ),
        disabled,
      },
    }),
  },
  'tab-bar': {
    wide: true,
    controls: {
      appearance: { type: 'choice', label: 'appearance', options: ['icon-text', 'text'] },
      activeId: { type: 'choice', label: 'activeId', options: TABS.map(({ id }) => id) },
      label: { type: 'text', label: 'aria-label', initial: 'Main' },
    },
    build: ({ appearance, activeId, label }) => ({
      component: TabBar,
      name: 'TabBar',
      from: 'ui/tab-bar',
      props: {
        'aria-label': label,
        appearance: unless(appearance, 'icon-text'),
        activeId,
        items: TABS.map(({ id, label, icon }) => ({
          id,
          label,
          href: `/${id}`,
          ...(appearance === 'icon-text' && { icon }),
        })),
      },
    }),
  },
  tooltip: {
    controls: {
      side: { type: 'choice', label: 'side', options: ['bottom', 'top', 'left', 'right'] },
      align: {
        type: 'choice',
        label: 'align',
        options: ['start', 'center', 'end'],
        initial: 'center',
      },
      delay: { type: 'choice', label: 'delay', options: ['none', 'fast', 'slow'] },
      text: { type: 'text', label: 'Text', initial: 'Copies the link' },
    },
    build: ({ side, align, delay, text }) => ({
      component: Tooltip,
      name: 'Tooltip',
      from: 'ui/tooltip',
      props: { delay: unless(delay, 'none') },
      children: [
        {
          component: TooltipTrigger,
          name: 'TooltipTrigger',
          from: 'ui/tooltip',
          props: { asChild: true },
          children: [{ component: Button, name: 'Button', from: 'ui/button', children: ['Share'] }],
        },
        {
          component: TooltipContent,
          name: 'TooltipContent',
          from: 'ui/tooltip',
          props: { side: unless(side, 'bottom'), align: unless(align, 'center') },
          children: [String(text)],
        },
      ],
    }),
  },
};
