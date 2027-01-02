# RadioGroup

## Purpose

Choose exactly one of a few options (Radix RadioGroup).

## Parts and props

`RadioGroup` (`ds-radio-group`): `value` / `defaultValue`, `onValueChange(value)`, `disabled`, `name`,
`required`, `invalid`, `orientation`, `className`, `ref`. Give it an accessible name with a [Field](field.md),
`aria-label` or `aria-labelledby`.

`RadioGroupItem` (`ds-radio-group-item`): `value` (required), `disabled`, `id`, `className`, `ref`
(both go to the radio button itself).

**Label pattern:** `children` of `RadioGroupItem` become its visible label. The item then renders a
wrapper `ds-radio-group-option` with the radio and a `<label class="ds-radio-group-label">` linked by
`id`/`htmlFor` (an `id` is generated when none is given). Without children only the radio is rendered;
give it an `aria-label` or your own label.

Parts: `ds-radio-group-option`, `ds-radio-group-item`, `ds-radio-group-indicator`, `ds-radio-group-label`.
Usage tokens: `--ds-radio-group-gap` on `.ds-radio-group`, `--ds-radio-size` and `--ds-radio-border-color`
on `.ds-radio-group-item`.

## Colours

Takes the colour and material of the area it is in and can be read on every surface. There is no `color` of its own. The
selected circle uses `--ds-color-strong-line`, the border `--ds-color-icon`.

## Accessibility

- `role="radiogroup"` with `role="radio"` items and `aria-checked`.
- Tab moves into the group; arrow keys move focus and selection.
- The 20 px circle has an invisible hit area of `--ds-hit-area` (44 px on touch devices); the label is clickable as well.
- Selected state is shown by the dot, not only by colour.

## Example

```tsx
import { RadioGroup, RadioGroupItem } from '@leape/design-system/ui/radio-group';

<RadioGroup aria-label="Reminder" value={time} onValueChange={setTime}>
  <RadioGroupItem value="morning">Morning</RadioGroupItem>
  <RadioGroupItem value="evening">Evening</RadioGroupItem>
</RadioGroup>;
```
