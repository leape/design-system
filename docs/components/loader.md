# Loader

## Purpose

Shows that something is loading and how long it takes is unknown.

- `spinner`: content is loading or an action is running.
- `dots`: an answer is being written, e.g. in a chat.

Show it only for waits of about a second or more; for shorter ones it just flickers.

## Props

| Prop        | Type                   | Default     | Notes                                                                       |
| ----------- | ---------------------- | ----------- | --------------------------------------------------------------------------- |
| `variant`   | `'spinner' \| 'dots'`  | `'spinner'` |                                                                             |
| `size`      | `'sm' \| 'md' \| 'lg'` |             | Icon sizes from tokens; without it the loader follows the font size (`1em`) |
| `children`  | `ReactNode`            |             | Visible text next to the indicator, with the right distance                 |
| `label`     | `string`               |             | Instead of `children`: text for screen readers only, adds `role="status"`   |
| `className` | `string`               |             | Merged with `ds-loader`                                                     |

Without `children` and `label` the loader is decorative (`aria-hidden`), e.g. in a button next to its text.

All other `<span>` props and `ref` are passed through.

Usage tokens on `.ds-loader`: `--ds-loader-size`, `--ds-loader-gap`, `--ds-loader-color`, `--ds-loader-stroke`,
`--ds-loader-duration`.

## Motion

| Level     | Spinner           | Dots              |
| --------- | ----------------- | ----------------- |
| `full`    | Turns             | Bounce and fade   |
| `reduced` | Fades, no turning | Fade, no movement |
| `off`     | Stands still      | Stand still       |

At `off` only the shape is left, so prefer visible text (`children`).

## CSS only

```html
<span class="ds-loader ds-loader--spinner">
  <span class="ds-loader-mark" aria-hidden="true"><span class="ds-loader-ring"></span></span>
  <span class="ds-loader-text">Loading entries …</span>
</span>

<span class="ds-loader ds-loader--dots" role="status">
  <span class="ds-loader-dot"></span><span class="ds-loader-dot"></span
  ><span class="ds-loader-dot"></span>
  <span class="ds-loader-label">Writing an answer</span>
</span>
```

Sizes: add `ds-loader--sm`, `ds-loader--md` or `ds-loader--lg`.

## Accent interface

None. The loader takes the text colour of its surroundings; set `color` or `--ds-loader-color` to change it.

## Accessibility

- Prefer visible text. Use `label` only where there is no room for it.
- Screen readers announce a status reliably only if its element was there before. When the loader appears
  later, keep a `role="status"` element on the page and put the loader with its text inside (see
  [Example](#example)).
- In a button, use `aria-disabled="true"` and ignore clicks while loading. `disabled` would drop the
  keyboard focus.
- Visible in forced colours (Windows high contrast).

## Example

```tsx
import { Loader } from '@leape/design-system/ui/loader';

<Loader size="lg" label="Loading entries" />

<div role="status">
  {saving && <Loader>Saving …</Loader>}
</div>
```
