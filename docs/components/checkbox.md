# Checkbox

## Purpose

Choose any number of options, or agree to something (Radix Checkbox).

- Takes effect at once, like a setting: [Switch](switch.md).
- Exactly one of a few options: [RadioGroup](radio-group.md).

## Parts and props

`Checkbox` (`ds-checkbox`):

| Prop                         | Type                                            | Default | Notes                                                 |
| ---------------------------- | ----------------------------------------------- | ------- | ----------------------------------------------------- |
| `children`                   | `ReactNode`                                     |         | Visible label, see below                              |
| `checked` / `defaultChecked` | `boolean \| 'indeterminate'`                    |         | Controlled / uncontrolled                             |
| `onCheckedChange`            | `(checked: boolean \| 'indeterminate') => void` |         |                                                       |
| `invalid`                    | `boolean`                                       | `false` | Sets `aria-invalid="true"` and the destructive border |
| `disabled`                   | `boolean`                                       | `false` |                                                       |
| `name`, `value`, `required`  |                                                 |         | For native form submission                            |
| `id`, `className`, `ref`     |                                                 |         | Go to the checkbox itself, `className` is merged      |

**Label pattern:** `children` become the visible label. The component then renders a wrapper
`ds-checkbox-option` with the checkbox and a `<label class="ds-checkbox-label">` linked by `id`/`htmlFor`
(an `id` is generated when none is given). Without children only the checkbox is rendered; give it an
`aria-label` or your own label.

`CheckboxGroup` (`ds-checkbox-group`): a `div` with `role="group"` and even spacing. Needs a
[Field](field.md) with a label, `aria-label` or `aria-labelledby`; reported in development if missing. `invalid`
gives all checkboxes the destructive border. Every checkbox keeps its own state.

Parts: `ds-checkbox-option`, `ds-checkbox`, `ds-checkbox-indicator`, `ds-checkbox-check`,
`ds-checkbox-minus`, `ds-checkbox-label`. Usage tokens: `--ds-checkbox-group-gap` on `.ds-checkbox-group`,
`--ds-checkbox-size`, `--ds-checkbox-radius` and `--ds-checkbox-border-color` on `.ds-checkbox`.

## Indeterminate

For a checkbox that stands for several others, e.g. "All days": set `checked="indeterminate"` while only
some of them are checked. A click then reports `true`. The state is only shown; it is never the result of
a click.

## Colours

Takes the colour and material of the area it is in and can be read on every surface. There is no `color` of its own. Checked
uses `--ds-color-strong`, like a selected Chip, the border `--ds-color-icon`.

## Accessibility

- `role="checkbox"` with `aria-checked` (`true`, `false` or `mixed`); Space toggles.
- Every checkbox is its own tab stop.
- The 20 px box has an invisible hit area of `--ds-hit-area` (44 px on touch devices); the label is clickable as well.
- The state is shown by the icon, not only by colour. Replace the icons via `IconProvider` (`check`,
  `minus`, see [Icon](icon.md)).
- For an error message, put it in a [Field](field.md), which connects both. With `invalid` alone, connect the
  text with `aria-describedby`; colour is not the only cue.

## Example

```tsx
import { Checkbox, CheckboxGroup } from '@leape/design-system/ui/checkbox';

<Checkbox checked={agreed} onCheckedChange={(checked) => setAgreed(checked === true)}>
  I agree
</Checkbox>

<CheckboxGroup aria-label="Remind me by">
  <Checkbox name="channel" value="email">Email</Checkbox>
  <Checkbox name="channel" value="message">Message</Checkbox>
</CheckboxGroup>
```
