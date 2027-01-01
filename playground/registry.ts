import type { ComponentType } from 'react';
import AccentPage from './pages/accent.js';
import ButtonPage from './pages/button.js';
import CardPage from './pages/card.js';
import DialogPage from './pages/dialog.js';
import FixturesPage from './pages/fixtures.js';
import IconPage from './pages/icon.js';
import IconButtonPage from './pages/icon-button.js';
import InputPage from './pages/input.js';
import LabelPage from './pages/label.js';
import LinkPage from './pages/link.js';
import PillPage from './pages/pill.js';
import PopoverPage from './pages/popover.js';
import RadioGroupPage from './pages/radio-group.js';
import SegmentedControlPage from './pages/segmented-control.js';
import SheetPage from './pages/sheet.js';
import SwitchPage from './pages/switch.js';
import TabBarPage from './pages/tab-bar.js';
import TextareaPage from './pages/textarea.js';
import ToastPage from './pages/toast.js';
import TooltipPage from './pages/tooltip.js';
import VisuallyHiddenPage from './pages/visually-hidden.js';

export type PlaygroundPage = {
  /** Hash route and `data-page` value */
  id: string;
  title: string;
  Component: ComponentType;
  /** Test fixtures: reachable via #<id>, not listed in the navigation or in #all */
  hidden?: boolean;
};

// One line per page.
export const pages: PlaygroundPage[] = [
  { id: 'button', title: 'Button', Component: ButtonPage },
  { id: 'link', title: 'Link', Component: LinkPage },
  { id: 'icon', title: 'Icon', Component: IconPage },
  { id: 'icon-button', title: 'IconButton', Component: IconButtonPage },
  { id: 'input', title: 'Input', Component: InputPage },
  { id: 'textarea', title: 'Textarea', Component: TextareaPage },
  { id: 'label', title: 'Label', Component: LabelPage },
  { id: 'card', title: 'Card', Component: CardPage },
  { id: 'visually-hidden', title: 'VisuallyHidden', Component: VisuallyHiddenPage },
  { id: 'pill', title: 'Pill', Component: PillPage },
  { id: 'switch', title: 'Switch', Component: SwitchPage },
  { id: 'radio-group', title: 'RadioGroup', Component: RadioGroupPage },
  { id: 'segmented-control', title: 'SegmentedControl', Component: SegmentedControlPage },
  { id: 'tab-bar', title: 'TabBar', Component: TabBarPage },
  { id: 'dialog', title: 'Dialog', Component: DialogPage },
  { id: 'sheet', title: 'Sheet', Component: SheetPage },
  { id: 'toast', title: 'Toast', Component: ToastPage },
  { id: 'popover', title: 'Popover', Component: PopoverPage },
  { id: 'tooltip', title: 'Tooltip', Component: TooltipPage },
  { id: 'accent', title: 'Accent (product example)', Component: AccentPage },
  { id: 'fixtures', title: 'Fixtures', Component: FixturesPage, hidden: true },
];
