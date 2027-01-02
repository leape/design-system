# SkipLink

## Purpose

Lets keyboard users jump over the navigation to the main content. It is visible only while it has focus.

Use it once per page, as the first element inside `<body>`, if there is something to skip, such as a navigation.

## Props

| Prop        | Type               | Default  | Notes                                                    |
| ----------- | ------------------ | -------- | -------------------------------------------------------- |
| `href`      | `` `#${string}` `` | required | Id of the main content, e.g. `"#main"`                   |
| `children`  | `ReactNode`        |          | Text in the language of the page, e.g. "Skip to content" |
| `className` | `string`           |          | Merged with `ds-skip-link`                               |

All other `<a>` props and `ref` are passed through.

Besides the toast viewport this is the only non-modal part that positions itself: fixed at the start of the top edge, inside the safe area.
Stacking: `--ds-layer-toast`.

Usage tokens on `.ds-skip-link`: `--ds-skip-link-offset`, `--ds-skip-link-height`, `--ds-skip-link-background`,
`--ds-skip-link-foreground`.

## CSS only

```html
<body>
  <a class="ds-skip-link" href="#main">Skip to content</a>
  <nav>…</nav>
  <main id="main" tabindex="-1">…</main>
</body>
```

No script is needed.

## Colours

Takes the colour and material of the area it is in and can be read on every surface. There is no `color` of its own.

## Accessibility

- Meets WCAG 2.4.1 (Bypass Blocks) together with a `<main>` that has the same id.
- Give the target `tabindex="-1"`, so it receives focus itself and screen readers continue there. Browsers may then draw a
  focus ring around the whole content; the product can remove it on this element, as it is not a control.
- No parent may have `transform`, `filter` or `overflow: hidden`, as these change or cut off its position.
- With a router that uses the hash for its routes, `#main` must not be treated as a route.
- It appears without animation.

## Example

```tsx
import { SkipLink } from '@leape/design-system/ui/skip-link';

<SkipLink href="#main">Skip to content</SkipLink>
<Navigation />
<main id="main" tabIndex={-1}>…</main>
```
