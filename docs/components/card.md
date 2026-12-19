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

| Prop        | Type      | Default | Notes                                                                       |
| ----------- | --------- | ------- | --------------------------------------------------------------------------- |
| `asChild`   | `boolean` | `false` | `Card` and `CardTitle`: render the child element (e.g. `<article>`, `<h2>`) |
| `className` | `string`  |         | Merged with the part class                                                  |

All other props of the element and `ref` are passed through.

Usage tokens on `.ds-card`: `--ds-card-padding`, `--ds-card-radius`.

## Accent interface

None.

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
