# Card

## Purpose

Surface that groups related content, with a fine border and no shadow.

## Parts

| Part              | Element         | Class                 |
| ----------------- | --------------- | --------------------- |
| `Card`            | `div` (asChild) | `ds-card`             |
| `CardHeader`      | `div`           | `ds-card-header`      |
| `CardTitle`       | `h3` (asChild)  | `ds-card-title`       |
| `CardDescription` | `p`             | `ds-card-description` |
| `CardContent`     | `div`           | `ds-card-content`     |
| `CardFooter`      | `div`           | `ds-card-footer`      |

## Props

| Prop        | Type        | Default    | Notes                                                                       |
| ----------- | ----------- | ---------- | --------------------------------------------------------------------------- |
| `asChild`   | `boolean`   | `false`    | `Card` and `CardTitle`: render the child element (e.g. `<article>`, `<h2>`) |
| `color`     | `ColorName` |            | `Card`: role or colour, without it that of the surroundings                 |
| `material`  | `Material`  | `outlined` | `Card`: surface, see [Colours](../colors.md)                                |
| `className` | `string`    |            | Merged with the part class                                                  |

All other props of the element and `ref` are passed through.

Usage tokens on `.ds-card`: `--ds-card-padding`, `--ds-card-radius`.

## Colours

`material` is `outlined` by default: a line, and the background of the area. Set a surface to make it stand out:

```tsx
<Card material="filled-2">…</Card>
<Card color="turquoise" material="filled-1">…</Card>
```

Everything inside follows, for example fields and Buttons. Markup without React sets `data-ds-material`, and
`data-ds-color` for a colour. See [Colours](../colors.md).

## Accessibility

- `CardTitle` is an `h3` by default; pick the level that fits the page with `asChild`.
- Use `asChild` with `<article>` or `<section>` when the card is a landmark-worthy unit.

## Example

```tsx
import { Card, CardContent, CardHeader, CardTitle } from '@leape/design-system/ui/card';

<Card>
  <CardHeader>
    <CardTitle>Today</CardTitle>
  </CardHeader>
  <CardContent>…</CardContent>
</Card>;
```
