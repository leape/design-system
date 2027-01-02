# Field

## Purpose

Label, help text and error message for one form control. Field creates the ids and connects everything
for screen readers.

## Props

| Prop        | Type        | Default   | Notes                                                                           |
| ----------- | ----------- | --------- | ------------------------------------------------------------------------------- |
| `label`     | `ReactNode` |           | Visible label. Leave it out for a single Checkbox, which brings its own         |
| `hint`      | `ReactNode` |           | Help text below the control                                                     |
| `error`     | `ReactNode` |           | Error message; while set, the control is `invalid`. Empty or `false` shows none |
| `group`     | `boolean`   | `false`   | Set it for RadioGroup and CheckboxGroup, so the label names the group           |
| `controlId` | `string`    | generated | `id` of the control. Set it here, not on the control                            |
| `children`  | `ReactNode` |           | One form control                                                                |
| `className` | `string`    |           | Merged with `ds-field`                                                          |

All other `<div>` props and `ref` are passed through.

Works with [Input](input.md), [Textarea](textarea.md), [Select](select.md), [Checkbox](checkbox.md),
`CheckboxGroup`, [RadioGroup](radio-group.md) and [Switch](switch.md). Use one Field per control. Other
controls inside a Field are not connected.

Parts: `ds-field-label`, `ds-field-hint`, `ds-field-status`, `ds-field-error`, `ds-field-error-icon`,
`ds-field-error-text`. Usage tokens on `.ds-field`: `--ds-field-gap`, `--ds-field-hint-color`,
`--ds-field-error-color`.

## Colours

Takes the colour and material of the area it is in and can be read on every surface. There is no `color` of its own. Errors
use the role `critical`; on `origin` they have the text colour there, and the icon and text show the error.

## Accessibility

- The label names the control (`for`, or `aria-labelledby` for groups). Hint and error describe it
  (`aria-describedby`), in addition to a description of its own.
- An error that appears later is announced (`aria-live="polite"`). After a failed submit, also move the focus to
  the first invalid control.
- The error has an icon, so it is not recognisable by colour alone. Replace it via `IconProvider`
  (`error`, see [Icon](icon.md)).
- Mark the exception in the label text, e.g. "Phone (optional)", and set `required` on required controls.

## Example

```tsx
import { Checkbox } from '@leape/design-system/ui/checkbox';
import { Field } from '@leape/design-system/ui/field';
import { Input } from '@leape/design-system/ui/input';
import { RadioGroup, RadioGroupItem } from '@leape/design-system/ui/radio-group';

<Field label="Email" hint="For replies only." error={!valid && 'Enter a valid email address.'}>
  <Input type="email" />
</Field>

<Field group label="Reminder">
  <RadioGroup defaultValue="evening">
    <RadioGroupItem value="morning">Morning</RadioGroupItem>
    <RadioGroupItem value="evening">Evening</RadioGroupItem>
  </RadioGroup>
</Field>

<Field error={!agreed && 'Agree to continue.'}>
  <Checkbox>I agree</Checkbox>
</Field>
```
