# SegmentedControl

## Purpose

Switch between a few views or ranges with equal-width segments and a sliding indicator
(Radix ToggleGroup, `type="single"`). It is an offer: the product decides where to use it.

## Props

| Prop                     | Type                                                        | Default  | Notes                                                                     |
| ------------------------ | ----------------------------------------------------------- | -------- | ------------------------------------------------------------------------- |
| `items`                  | `{ value: string; label: ReactNode; disabled?: boolean }[]` | required | One segment per item, all equal width                                     |
| `value` / `defaultValue` | `string`                                                    |          | Controlled / uncontrolled                                                 |
| `onValueChange`          | `(value: string) => void`                                   |          | Never called with an empty value: a selected segment cannot be deselected |
| `aria-label`             | `string`                                                    | required | Name of the group                                                         |
| `disabled`               | `boolean`                                                   | `false`  | Disables all segments                                                     |
| `className`              | `string`                                                    |          | Merged with `ds-segmented-control`                                        |

Other `<div>` props and `ref` are passed through. Parts: `ds-segmented-control-indicator`,
`ds-segmented-control-item`. The component sets `--ds-segment-count` and `--ds-segment-index` through
`style`; the indicator moves with `translateX(index × 100%)`, so nothing is measured. When the
root is `dir="rtl"` (Radix `DirectionProvider`), the indicator sets `--ds-segment-direction: -1` and moves the other way.

Usage tokens on `.ds-segmented-control`: `--ds-segmented-control-height`, `--ds-segmented-control-padding`,
`--ds-segmented-control-radius`.

## Colours

Takes the colour and material of the area it is in and can be read on every surface. There is no `color` of its own. The track
is one step away from the surface, like a `filled` Button.

## Accessibility

- Exposed as `role="radiogroup"` with `role="radio"` segments and `aria-checked` (Radix).
- Tab moves into the group; arrow keys move focus; Enter or Space selects.
- The selected segment has the indicator surface and a heavier weight besides the colour (Requirement 6.3).
- The indicator slides with the spring curve only at motion level `full`; at `reduced`/`off` it jumps.

## Example

```tsx
import { SegmentedControl } from '@leape/design-system/ui/segmented-control';

<SegmentedControl
  aria-label="Range"
  items={[
    { value: 'day', label: 'Day' },
    { value: 'week', label: 'Week' },
  ]}
  value={range}
  onValueChange={setRange}
/>;
```
