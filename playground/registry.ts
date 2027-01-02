import type { ComponentType } from 'react';
import AccentPage from './pages/accent.js';
import BadgePage from './pages/badge.js';
import ButtonPage from './pages/button.js';
import CardPage from './pages/card.js';
import CheckboxPage from './pages/checkbox.js';
import ColorsPage from './pages/colors.js';
import DialogPage from './pages/dialog.js';
import FieldPage from './pages/field.js';
import FixturesPage from './pages/fixtures.js';
import IconPage from './pages/icon.js';
import IconButtonPage from './pages/icon-button.js';
import InputPage from './pages/input.js';
import LabelPage from './pages/label.js';
import LinkPage from './pages/link.js';
import LoaderPage from './pages/loader.js';
import ChipPage from './pages/chip.js';
import PopoverPage from './pages/popover.js';
import RadioGroupPage from './pages/radio-group.js';
import SegmentedControlPage from './pages/segmented-control.js';
import SelectPage from './pages/select.js';
import SheetPage from './pages/sheet.js';
import SkipLinkPage from './pages/skip-link.js';
import SwitchPage from './pages/switch.js';
import TabBarPage from './pages/tab-bar.js';
import TextPage from './pages/text.js';
import TextareaPage from './pages/textarea.js';
import ToastPage from './pages/toast.js';
import TooltipPage from './pages/tooltip.js';
import VisuallyHiddenPage from './pages/visually-hidden.js';

/** Sections of the start page and the navigation, in this order. */
export const groups = [
  'Actions',
  'Forms',
  'Navigation',
  'Overlays',
  'Feedback',
  'Content',
  'Theming',
] as const;

export type PlaygroundPage = {
  /** Hash route and `data-page` value */
  id: string;
  title: string;
  /** Section on the start page; only hidden pages have none */
  group?: (typeof groups)[number];
  Component: ComponentType;
  /** Test fixtures: reachable via #<id>, not listed in the navigation or in #all */
  hidden?: boolean;
};

// One line per page. The start page shows its preview from previews.tsx.
export const pages: PlaygroundPage[] = [
  { id: 'button', title: 'Button', group: 'Actions', Component: ButtonPage },
  { id: 'link', title: 'Link', group: 'Actions', Component: LinkPage },
  { id: 'icon', title: 'Icon', group: 'Content', Component: IconPage },
  { id: 'icon-button', title: 'IconButton', group: 'Actions', Component: IconButtonPage },
  { id: 'field', title: 'Field', group: 'Forms', Component: FieldPage },
  { id: 'input', title: 'Input', group: 'Forms', Component: InputPage },
  { id: 'textarea', title: 'Textarea', group: 'Forms', Component: TextareaPage },
  { id: 'select', title: 'Select', group: 'Forms', Component: SelectPage },
  { id: 'label', title: 'Label', group: 'Forms', Component: LabelPage },
  { id: 'text', title: 'Text', group: 'Content', Component: TextPage },
  { id: 'badge', title: 'Badge', group: 'Content', Component: BadgePage },
  { id: 'card', title: 'Card', group: 'Content', Component: CardPage },
  {
    id: 'visually-hidden',
    title: 'VisuallyHidden',
    group: 'Content',
    Component: VisuallyHiddenPage,
  },
  { id: 'chip', title: 'Chip', group: 'Forms', Component: ChipPage },
  { id: 'switch', title: 'Switch', group: 'Forms', Component: SwitchPage },
  { id: 'checkbox', title: 'Checkbox', group: 'Forms', Component: CheckboxPage },
  { id: 'radio-group', title: 'RadioGroup', group: 'Forms', Component: RadioGroupPage },
  {
    id: 'segmented-control',
    title: 'SegmentedControl',
    group: 'Navigation',
    Component: SegmentedControlPage,
  },
  { id: 'skip-link', title: 'SkipLink', group: 'Navigation', Component: SkipLinkPage },
  { id: 'tab-bar', title: 'TabBar', group: 'Navigation', Component: TabBarPage },
  { id: 'dialog', title: 'Dialog', group: 'Overlays', Component: DialogPage },
  { id: 'sheet', title: 'Sheet', group: 'Overlays', Component: SheetPage },
  { id: 'toast', title: 'Toast', group: 'Feedback', Component: ToastPage },
  { id: 'loader', title: 'Loader', group: 'Feedback', Component: LoaderPage },
  { id: 'popover', title: 'Popover', group: 'Overlays', Component: PopoverPage },
  { id: 'tooltip', title: 'Tooltip', group: 'Overlays', Component: TooltipPage },
  { id: 'colors', title: 'Colours', group: 'Theming', Component: ColorsPage },
  { id: 'accent', title: 'Accent (product example)', group: 'Theming', Component: AccentPage },
  { id: 'fixtures', title: 'Fixtures', Component: FixturesPage, hidden: true },
];
