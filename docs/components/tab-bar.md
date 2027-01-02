# TabBar

## Purpose

Bottom navigation building block. It does **not** position itself: the product decides whether and where
it appears (e.g. `position: sticky; bottom: 0` in its own layout). The TabBar adds only the bottom
safe-area padding (`max(--ds-space-2, --ds-safe-bottom)`) and the side safe areas.

No router dependency: the active entry is a prop, links come from the product.

## Props

`TabBar` (`<nav class="ds-tab-bar">`):

| Prop         | Type                                                               | Default       | Notes                                             |
| ------------ | ------------------------------------------------------------------ | ------------- | ------------------------------------------------- |
| `aria-label` | `string`                                                           | required      | Name of the navigation landmark                   |
| `items`      | `{ id: string; label: string; icon?: ReactNode; href?: string }[]` |               | Convenience API; `href` renders a link            |
| `activeId`   | `string`                                                           |               | Entry with `aria-current="page"`                  |
| `onSelect`   | `(id: string) => void`                                             |               | Called on activation (click, Enter, Space)        |
| `appearance` | `'text' \| 'icon-text'`                                            | `'icon-text'` | `text` hides icons                                |
| `className`  | `string`                                                           |               | Merged with `ds-tab-bar ds-tab-bar--<appearance>` |

Without `items`, compose the parts as children:

- `TabBarList` (`<ul class="ds-tab-bar-list">`)
- `TabBarItem` (`<li class="ds-tab-bar-item">` with a `<button class="ds-tab-bar-action">`): `active`,
  `icon`, `asChild` (renders your link element, e.g. a router link, instead of the button), `className`
  and `ref` go to the button or link.

Usage tokens on `.ds-tab-bar`: `--ds-tab-bar-item-height`, `--ds-tab-bar-icon-size`,
`--ds-tab-bar-indicator-height`.

## Colours

Takes the colour and material of the area it is in and can be read on every surface. There is no `color` of its own. The
background is that of the surface, also inside an overlay, as content scrolls below it.

## Accessibility

- `<nav>` landmark with a required name; entries in a list.
- The current entry has `aria-current="page"`, an indicator bar and a heavier weight (Requirement 6.3).
- Icons are decorative (`aria-hidden`); the label is always rendered.
- Entries are at least `--ds-control-lg` high.

## Example

```tsx
import { TabBar, TabBarItem, TabBarList } from '@leape/design-system/ui/tab-bar';

// Convenience API
<TabBar aria-label="Main" items={items} activeId={current} onSelect={navigate} />

// Router links
<TabBar aria-label="Main">
  <TabBarList>
    <TabBarItem asChild active={path === '/'} icon={<HomeIcon />}>
      <Link to="/">Today</Link>
    </TabBarItem>
  </TabBarList>
</TabBar>
```
