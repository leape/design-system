# Link

## Purpose

Underlined text link for navigation. External targets open in a new tab and say so to screen
readers. Two variants with the same look:

- **React** (`@leape/design-system/ui/link`)
- **CSS only** (`<a class="ds-link">`, for Astro or plain HTML), see [CSS only](#css-only).

Use Link to go somewhere and [Button](button.md) to do something. For a link that should look like a
button, use `<Button asChild>` with an `<a>`.

## Props

| Prop          | Type      | Default | Notes                                                                                                               |
| ------------- | --------- | ------- | ------------------------------------------------------------------------------------------------------------------- |
| `href`        | `string`  |         | http(s) URLs on another host are external and get `target="_blank"`                                                 |
| `ownOrigin`   | `string`  |         | Origin of the product, e.g. `"https://example.com"`. Without it, every absolute http(s) URL is external             |
| `newTabLabel` | `string`  |         | Screen reader hint in the page language. Required when the link opens a new tab; reported in development if missing |
| `target`      | `string`  |         | Wins over the detection: `_self` keeps an external link in the tab, `_blank` opens any link in a new one            |
| `rel`         | `string`  |         | Added to `noopener noreferrer` for links that open a new tab                                                        |
| `icon`        | `boolean` | `false` | Arrow after the text: `arrowRight` for internal, `arrowUpRight` for external targets                                |
| `color`       | `string`  |         | Role or colour for the text, e.g. `primary`. Without it, the colour of the text around it                           |
| `asChild`     | `boolean` | `false` | Render the child (e.g. a router link) with link styles                                                              |
| `className`   | `string`  |         | Merged with `ds-link`                                                                                               |

All other `<a>` props and `ref` are passed through. With `asChild`, the detection reads the `href` of
`Link`, not the one of the child.

Products usually wrap `Link` once to set `ownOrigin` and `newTabLabel`.

The Lucide set in `@leape/design-system/icons` also exports an icon named `Link`; rename one of them
when a file needs both.

Usage tokens on `.ds-link`: `--ds-link-underline-offset`, `--ds-link-underline-width`,
`--ds-link-hover-underline-width`, `--ds-link-hover-underline-color`, `--ds-link-icon-size`, `--ds-link-icon-gap`.

## CSS only

```astro
---
import { externalAttrs, isExternal } from '@leape/design-system/dom/link';
const ownOrigin = 'https://example.com';
---

<a class="ds-link" href={href} {...externalAttrs(href, ownOrigin)}>
  <slot />{isExternal(href, ownOrigin) && <span class="ds-link-hint"> (opens in a new tab)</span>}
</a>
```

- `isExternal(href, ownOrigin?)` and `externalAttrs(href, ownOrigin?)` need no browser and also run at
  build time.
- `.ds-link-hint` hides the hint visually and keeps it in the link's name.
- Optional arrow: after the text and before the hint, add
  `<span class="ds-link-icon" aria-hidden="true">&#x2060;<svg class="ds-icon">…</svg></span>`. The word
  joiner `&#x2060;` keeps the arrow on the line of the last word. In Astro, `<Icon name="arrowRight" />`
  from `@leape/design-system/ui/icon` renders the SVG at build time.
- The design system styles only `.ds-link`, never plain `<a>` elements. Product rules such as
  `a:hover { … }` have a higher specificity than `.ds-link` and override it.

## Colours

Without `color` a link has the colour of the text around it. With `color` the text takes that colour in a shade that can
be read on the surface, see [Colours](../colors.md). A link has no material. Without React set both attributes;
`transparent` keeps the surface around the link:

```html
<a class="ds-link" data-ds-color="primary" data-ds-material="transparent" href="/work">Work</a>
```

On the material `origin` only black or white can be read for sure, so there every link has the colour of the text.

## Accessibility

- Always underlined, so links in running text are not recognisable by colour alone (WCAG 1.4.1).
- The new-tab hint is part of the accessible name, e.g. "Source (opens in a new tab)".
- The arrow is decorative (`aria-hidden`) and follows the reading direction. It shows the destination
  (internal or external), not the tab. Replace it via `IconProvider` (see [Icon](icon.md)).
- Hover and press make the underline thicker.
- Focus shows the design system's focus ring.

## Example

```tsx
import { Link } from '@leape/design-system/ui/link';

<Link href="/work">Work</Link>
<Link href="https://www.radix-ui.com/" ownOrigin="https://example.com" newTabLabel="opens in a new tab">
  Radix
</Link>
```
