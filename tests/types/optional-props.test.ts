// @vitest-environment node
/**
 * Products with `exactOptionalPropertyTypes` can pass `undefined` to every optional prop, e.g.
 * `number={label.number}`. `npm run typecheck` checks it; the test below keeps the list complete.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import type { BadgeProps } from '../../src/ui/badge.js';
import type { ButtonBaseProps, ButtonProps } from '../../src/ui/button.js';
import type {
  CardContentProps,
  CardDescriptionProps,
  CardFooterProps,
  CardHeaderProps,
  CardProps,
  CardTitleProps,
} from '../../src/ui/card.js';
import type { CheckboxGroupProps, CheckboxProps } from '../../src/ui/checkbox.js';
import type { ChipProps } from '../../src/ui/chip.js';
import type {
  DialogCloseProps,
  DialogContentProps,
  DialogDescriptionProps,
  DialogFooterProps,
  DialogHeaderProps,
  DialogProps,
  DialogTitleProps,
  DialogTriggerProps,
} from '../../src/ui/dialog.js';
import type { FieldProps } from '../../src/ui/field.js';
import type { IconButtonProps } from '../../src/ui/icon-button.js';
import type { IconProps, IconProviderProps } from '../../src/ui/icon.js';
import type { InputProps } from '../../src/ui/input.js';
import type { LabelProps } from '../../src/ui/label.js';
import type { LinkProps } from '../../src/ui/link.js';
import type { LoaderProps } from '../../src/ui/loader.js';
import type {
  PopoverAnchorProps,
  PopoverCloseProps,
  PopoverContentProps,
  PopoverProps,
  PopoverTriggerProps,
} from '../../src/ui/popover.js';
import type { RadioGroupItemProps, RadioGroupProps } from '../../src/ui/radio-group.js';
import type {
  SegmentedControlItem,
  SegmentedControlProps,
} from '../../src/ui/segmented-control.js';
import type { SelectProps } from '../../src/ui/select.js';
import type {
  SheetCloseProps,
  SheetContentProps,
  SheetDescriptionProps,
  SheetFooterProps,
  SheetHeaderProps,
  SheetProps,
  SheetTitleProps,
  SheetTriggerProps,
} from '../../src/ui/sheet.js';
import type { SkipLinkProps } from '../../src/ui/skip-link.js';
import type { SwitchProps } from '../../src/ui/switch.js';
import type {
  TabBarEntry,
  TabBarItemProps,
  TabBarListProps,
  TabBarProps,
} from '../../src/ui/tab-bar.js';
import type { TextareaProps } from '../../src/ui/textarea.js';
import type {
  ToastActionProps,
  ToastCloseProps,
  ToastDescriptionProps,
  ToastProps,
  ToastProviderProps,
  ToastTitleProps,
  ToastViewportProps,
} from '../../src/ui/toast.js';
import type {
  TooltipContentProps,
  TooltipProps,
  TooltipTriggerProps,
} from '../../src/ui/tooltip.js';
import type { VisuallyHiddenProps } from '../../src/ui/visually-hidden.js';

/** Names of the optional props that do not accept `undefined`. */
type Strict<P> = P extends unknown
  ? {
      [K in keyof P]-?: object extends Pick<P, K>
        ? Record<K, undefined> extends Pick<P, K>
          ? never
          : K
        : never;
    }[keyof P]
  : never;

type Checked = [
  BadgeProps,
  ButtonBaseProps,
  ButtonProps,
  CardContentProps,
  CardDescriptionProps,
  CardFooterProps,
  CardHeaderProps,
  CardProps,
  CardTitleProps,
  CheckboxGroupProps,
  CheckboxProps,
  ChipProps,
  DialogCloseProps,
  DialogContentProps,
  DialogDescriptionProps,
  DialogFooterProps,
  DialogHeaderProps,
  DialogProps,
  DialogTitleProps,
  DialogTriggerProps,
  FieldProps,
  IconButtonProps,
  IconProps,
  IconProviderProps,
  InputProps,
  LabelProps,
  LinkProps,
  LoaderProps,
  PopoverAnchorProps,
  PopoverCloseProps,
  PopoverContentProps,
  PopoverProps,
  PopoverTriggerProps,
  RadioGroupItemProps,
  RadioGroupProps,
  SegmentedControlItem,
  SegmentedControlProps,
  SelectProps,
  SheetCloseProps,
  SheetContentProps,
  SheetDescriptionProps,
  SheetFooterProps,
  SheetHeaderProps,
  SheetProps,
  SheetTitleProps,
  SheetTriggerProps,
  SkipLinkProps,
  SwitchProps,
  TabBarEntry,
  TabBarItemProps,
  TabBarListProps,
  TabBarProps,
  TextareaProps,
  ToastActionProps,
  ToastCloseProps,
  ToastDescriptionProps,
  ToastProps,
  ToastProviderProps,
  ToastTitleProps,
  ToastViewportProps,
  TooltipContentProps,
  TooltipProps,
  TooltipTriggerProps,
  VisuallyHiddenProps,
];

/** An error here names the props that need `| undefined` in their type. */
type Failures = { [I in keyof Checked]: Strict<Checked[I]> }[number];
const failures: [Failures] extends [never] ? [] : [Failures] = [];

it('covers every exported props type', () => {
  expect(failures).toEqual([]);
  const folder = new URL('../../src/ui/', import.meta.url);
  const exported = readdirSync(folder).flatMap((file) =>
    [
      ...readFileSync(new URL(file, folder), 'utf8').matchAll(
        /^export type (\w+(?:Props|Item|Entry))\b/gm,
      ),
    ].map((match) => match[1]),
  );
  const list = /type Checked = \[([^\]]+)\]/.exec(
    readFileSync(new URL(import.meta.url), 'utf8'),
  )?.[1];
  const checked = list?.match(/\w+/g) ?? [];
  expect([...checked].sort()).toEqual([...exported].sort());
});
