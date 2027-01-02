# Select

## Purpose

Choice of one option from a list (native `<select>`), for about five options or more.

- Two to four short options that should stay visible: [SegmentedControl](segmented-control.md) or
  [RadioGroup](radio-group.md).
- No search and no multiple choice.

The field looks the same everywhere. The open list depends on the browser:

| Browser                                                      | List                          |
| ------------------------------------------------------------ | ----------------------------- |
| With `appearance: base-select` (Chromium), mouse or trackpad | Styled by the design system   |
| All others, and all touch devices                            | The system's own, native list |

Radix Select is not used: it injects `<style>` elements, which a strict Content Security Policy blocks.
See [decision 0002](../decisions/0002-native-select.md).

## Props

| Prop                                  | Type      | Default | Notes                                                                     |
| ------------------------------------- | --------- | ------- | ------------------------------------------------------------------------- |
| `value` / `defaultValue` / `onChange` |           |         | Controlled / uncontrolled, as on `<select>`                               |
| `placeholder`                         | `string`  |         | Shown while the value is `''`; cannot be chosen. Works with `required`    |
| `invalid`                             | `boolean` | `false` | Sets `aria-invalid="true"` and the destructive border                     |
| `className` / `style`                 |           |         | Go to the surrounding `ds-select`, e.g. to set the width (default `100%`) |

Children are `<option>` and `<optgroup>`. All other `<select>` props and `ref` go to the `<select>`
(`ds-select-control`). `multiple` and `size` are not supported.

For a choice that can be cleared again, add an option such as `<option value="">Any</option>` instead of
`placeholder`.

Usage tokens on `.ds-select`: `--ds-select-height`, `--ds-select-border-color`, `--ds-select-icon-size`.

## CSS only

```html
<span class="ds-select">
  <select class="ds-select-control" aria-label="Sort by">
    <option value="newest">Newest first</option>
    <option value="oldest">Oldest first</option>
  </select>
  <svg class="ds-icon ds-select-icon" aria-hidden="true">…</svg>
</span>
```

In Astro, `<Icon name="chevronDown" className="ds-select-icon" />` from `@leape/design-system/ui/icon`
renders the SVG at build time. A placeholder is
`<option value="" disabled hidden selected data-placeholder>`.

## Colours

Takes the colour and material of the area it is in and can be read on every surface. There is no `color` of its own. The
list of options has the same surface as the field.

## Accessibility

- Give every select a visible [Label](label.md) (`htmlFor`/`id`) or an `aria-label`. The placeholder does
  not replace it.
- Keyboard, typing ahead and screen reader output come from the browser.
- Escape closes the open list only, not a dialog around it.
- For an error message, put it in a [Field](field.md), which connects both. With `invalid` alone, connect the
  text with `aria-describedby`; colour is not the only cue.
- Font size is `1rem`, so iOS does not zoom into the field.
- Replace the arrow via `IconProvider` (`chevronDown`, see [Icon](icon.md)).

## Example

```tsx
import { Label } from '@leape/design-system/ui/label';
import { Select } from '@leape/design-system/ui/select';

<Label htmlFor="sort">Sort by</Label>
<Select id="sort" value={sort} onChange={(event) => setSort(event.target.value)}>
  <option value="newest">Newest first</option>
  <option value="oldest">Oldest first</option>
</Select>
```
