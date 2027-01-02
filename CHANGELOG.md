# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.6.0] - 2027-01-02

### Added

- Colour tokens: 10 colours with 15 steps each, 7 roles (`neutral`, `primary`, `accent`, `info`, `success`, `warning`, `critical`)
  and 8 materials. Set `data-ds-color` and `data-ds-material` on an element and use `--ds-color-bg`, `--ds-color-text`,
  `--ds-color-line` and others in it. Colour and material are inherited separately. Docs in `docs/colors.md`.
- `ds-colors`: command that turns a product's own colours and roles into CSS with the same steps and contrast. Types and
  functions are in `@leape/design-system/colors`. See "Own colours" in `docs/colors.md`.
- `color` and `material` on Button, IconButton, Badge, Chip and Card, `color` on Link. Every colour can be read on every surface.

### Changed

- **Breaking:** the accent interface is gone: `--ds-tone`, `--ds-tone-foreground` and the props `tone` and
  `toneForeground`. Define the colours of the product with `ds-colors` and use `color`.
- **Breaking:** Button and IconButton have new variants:

  | Before                 | Now                    |
  | ---------------------- | ---------------------- |
  | no variant (`default`) | `primary`              |
  | `outline`              | no variant (`default`) |
  | `secondary`            | `filled`               |

  `primary` has the colour `primary`, black in light and white in dark unless the product sets another one. For
  highlights there is the role `accent`, violet by default. `primary` and `destructive` take neither
  `color` nor `material`. Markup without React also needs `data-ds-material` and `data-ds-color`.

- **Breaking:** the old colour tokens are gone, `--ds-color-*` replaces them. The new ones are complete colours, so leave out
  `hsl()`. For a see-through colour use `color-mix(in srgb, var(--ds-color-text) 40%, transparent)`.

  | Before                                                      | Now                                                                     |
  | ----------------------------------------------------------- | ----------------------------------------------------------------------- |
  | `--background`, `--card`, `--popover`                       | `--ds-color-bg`                                                         |
  | `--foreground`, `--card-foreground`, `--popover-foreground` | `--ds-color-text`                                                       |
  | `--muted-foreground`                                        | `--ds-color-text-soft`                                                  |
  | `--muted`, `--secondary`, `--accent`                        | `--ds-color-raised`, on hover `--ds-color-raised-hover`                 |
  | `--secondary-foreground`, `--accent-foreground`             | `--ds-color-on-raised`                                                  |
  | `--primary`, `--primary-foreground`                         | `--ds-color-strong`, `--ds-color-on-strong`                             |
  | `--destructive` as text or border                           | `--ds-color-critical`                                                   |
  | `--destructive` as background, `--destructive-foreground`   | an area with `data-ds-color="critical"` and `data-ds-material="origin"` |
  | `--border`                                                  | `--ds-color-line` (see-through)                                         |
  | `--input`                                                   | `--ds-color-icon`                                                       |
  | `--ring`                                                    | `--ds-focus-color`                                                      |
  | `--ds-gray-50` to `--ds-gray-950`                           | `--ds-color-14` to `--ds-color-0` in a `neutral` area                   |
  | `--ds-red-500`, `--ds-red-600`                              | `--ds-color-origin` with `data-ds-color="red"`                          |
  | `--ds-white`                                                | `#fff`                                                                  |

  A product that changed the old tokens to colour components defines its colours with `ds-colors` instead.

- **Breaking:** `--ds-backdrop` is a complete colour including its opacity, not HSL channels.
- **Breaking:** Card is `outlined` by default and has no background of its own. For one, set `material="filled-1"`.
- **Breaking:** Popover and Tooltip without React also need `data-ds-color="neutral"` and `data-ds-material="filled-1"`; Card
  without React needs `data-ds-material`.
- **Breaking:** ToastClose has no `variant`, it is always `ghost`. ToastAction takes the new Button variants.
- **Breaking:** Badge and Chip: `material` replaces `appearance`. `outline` is now `outlined`, `soft` is `semi-transparent`
  and `solid` is `origin`. The classes `--outline`, `--soft` and `--solid` are gone; markup without React sets
  `data-ds-material`.
- **Breaking:** Badge is `outlined` by default instead of `soft`. For the previous look set `material="semi-transparent"`.
- Fields, Switch, SegmentedControl, TabBar and SkipLink take the colours of the area they are in, and so does the focus
  ring. Fields no longer have a background of their own.
- Switch: off is a line instead of a grey fill, so it differs from on without relying on the colour.
- Dialog and Sheet: the backdrop is darker (70 % instead of 50 %).
- SegmentedControl: labels that are not selected have the full text colour.
- Button, Badge and Chip: the outline is a light line.
- Toast: `destructive` uses the role `critical`.
- Chip: a selected chip stands out on coloured surfaces too.
- Link: the underline keeps the colour of the text on hover. For another one set `--ds-link-hover-underline-color`.
- Chip: regular weight (400) instead of medium (500), as chips can hold whole sentences. Set `--ds-chip-font-weight` for
  another weight.

### Fixed

- SkipLink: no underline in products without a CSS reset.

## [0.5.0] - 2027-01-02

### Added

- Text roles: 13 roles from `display-lg` to `caption` that set font, size, weight, line height and letter spacing
  together, as classes (`.ds-text-*`) and size tokens (`--ds-text-*`). Docs in `docs/components/text.md`, with an example
  for key figures.
- `--ds-font-display`: font for headings and the titles of Card, Dialog and Sheet, the system font by default.
- `--ds-weight-bold` (700).
- Popover without React: `.ds-popover` with the browser's `popover` attribute, placed next to its `popovertarget` button
  with CSS anchor positioning. Works without a script; older browsers show it centred.
- Popover: `openOnHover` also opens it while the mouse is over the trigger, a click keeps it open. For markup without
  React: `data-popover-hover` and `hoverPopovers` from `@leape/design-system/dom/popover`.
- SkipLink (`@leape/design-system/ui/skip-link`): link to the main content, visible only with focus. Also as CSS-only
  markup (`.ds-skip-link`). Docs in `docs/components/skip-link.md`.
- Chip: `asChild` renders a link as the chip.

### Changed

- The titles of Card, Dialog and Sheet set their font. If your product gives `h2` or `h3` its own font, set
  `--ds-font-display` to it as well, or these titles fall back to the system font.
- All optional props accept `undefined`, so products with `exactOptionalPropertyTypes` can pass values that may be
  missing.
- Docs: the contrast an accent needs for `soft` Badges and Chips, `soft` on coloured surfaces, and when to set a smaller
  `--ds-hit-area`.

## [0.4.0] - 2027-01-01

### Added

- Badge (`@leape/design-system/ui/badge`): static label, `outline`, `soft` or `solid`, in three sizes, with an
  optional `number` in a circle and the accent interface. Also as CSS-only markup (`.ds-badge`). Docs in
  `docs/components/badge.md`.
- Chip: `appearance="soft"`, `check` for a check mark while selected, and a visible selection in forced colours.
- Shared height scale with the new step `xs` (`--ds-control-xs`, 28 px): the same `size` name means the same height in
  every component. Described in `docs/sizes.md`, with how to extend it.
- The package contains `docs/`, so the documentation matches the installed version.
- `size` on IconButton (`sm`, `md`, `lg`).
- `--ds-hit-area`: smallest area that reacts to a press, 36 px and 44 px on touch devices.

### Changed

- **Breaking:** Pill is now Chip (`@leape/design-system/ui/chip`, `Chip`, `ChipProps`, `.ds-chip*`, `--ds-chip-*`).
  The old names are gone. `appearance="filled"` is now `appearance="solid"`.
- **Breaking:** Chip is selectable only with `pressed`, `defaultPressed` or `onPressedChange`. Without them it is a
  plain button for an action, without `aria-pressed`. For the previous behaviour set `defaultPressed={false}`.
- **Breaking:** Chip has no `asChild`.
- **Breaking:** Chip is `sm` (36 px) by default instead of `md` (44 px), and also comes in `xs`.
- **Breaking:** `--ds-control-sm` stays 36 px on touch devices. Small buttons and chips no longer grow there; an
  invisible hit area of 44 px takes their place. Keep some distance between them, see `docs/sizes.md`.

### Fixed

- The hit area of Checkbox and RadioGroup was 2 px smaller than documented.

## [0.3.0] - 2027-01-01

### Added

- Link (`@leape/design-system/ui/link`): underlined text link; external targets open in a new tab with
  a screen reader hint (`ownOrigin`, `newTabLabel`), underline in the accent colour on hover, optional
  arrow (`icon`). Docs in `docs/components/link.md`.
- CSS-only Link (`.ds-link`, `.ds-link-icon`, `.ds-link-hint`) for markup without React, with
  `isExternal()` and `externalAttrs()` in `@leape/design-system/dom/link`.
- Popover (`@leape/design-system/ui/popover`) on Radix Popover (`@radix-ui/react-popover` 1.5.1,
  pinned): non-modal surface on click or tap, also as toggletip. Docs in `docs/components/popover.md`.
- Select (`@leape/design-system/ui/select`): native `<select>` with `placeholder` and `invalid`. The list
  is styled where the browser supports `appearance: base-select` and the system's own elsewhere. Also
  as CSS-only markup (`.ds-select`). Docs in `docs/components/select.md`.
- Loader (`@leape/design-system/ui/loader`): loading indicator as `spinner` or `dots`, in the text
  colour, with visible text or a screen reader `label`. Follows the motion levels. Also as CSS-only markup
  (`.ds-loader`). Docs in `docs/components/loader.md`.
- Checkbox (`@leape/design-system/ui/checkbox`) on Radix Checkbox (`@radix-ui/react-checkbox` 1.4.8,
  pinned): with label, `indeterminate` and `invalid`, and `CheckboxGroup` for several. Docs in
  `docs/components/checkbox.md`.
- Field (`@leape/design-system/ui/field`): label, help text and error message for one form control,
  connected for screen readers. Input, Textarea, Select, Checkbox, CheckboxGroup, RadioGroup and Switch
  pick it up. Docs in `docs/components/field.md`.
- `invalid` on RadioGroup.
- Named icons `arrowRight`, `arrowUpRight`, `minus` and `error`.
- Tokens `--ds-shadow-popover` and `--ds-layer-popover` (50, same level as modal layers).

### Changed

- Playground: overview page with previews, a configurator with live code for most components,
  highlighted source to copy for every other example, and the component docs on each page (`marked` and
  `shiki` as development dependencies).
- `@radix-ui/react-dialog` and `@radix-ui/react-toast` to 1.3.8, so all overlays share one copy of
  Radix' layer handling.

## [0.2.0] - 2026-12-30

### Added

- Tooltip (`@leape/design-system/ui/tooltip`) on Radix Tooltip (`@radix-ui/react-tooltip` 1.5.3,
  pinned): popover surface, placement on all four sides with collision handling,
  delays `none`, `fast`, `slow`, no arrow. Docs in `docs/components/tooltip.md`.
- CSS-only Tooltip variant (`.ds-tooltip-anchor` with `.ds-tooltip`, `data-side`, `data-align`,
  `data-delay`) for markup without React, and `dismissableTooltips()` in
  `@leape/design-system/dom/tooltip` for Escape. New package entry `./dom/*` for framework-free
  helpers.
- Layer token `--ds-layer-tooltip` (70), above modal and toast.

## [0.1.0] - 2026-12-20

### Added

- Design tokens as CSS custom properties in three layers: base scales (`styles/tokens/base.css`),
  semantic tokens with light and dark themes via system preference, `data-theme` or `.light`/`.dark`
  (`styles/tokens/semantic.css`), and motion tokens (`styles/tokens/motion.css`).
- Accent interface `--ds-tone` / `--ds-tone-foreground` and `tone` / `toneForeground` props for
  product colours.
- Motion levels `full`, `reduced` and `off` via `data-motion` (falling back to
  `prefers-reduced-motion`), and `motionLevel()` / `useMotionLevel()` in `@leape/design-system/motion`.
- Components: Button, Icon, IconButton, Input, Textarea, Label, Card, VisuallyHidden, Pill, Switch,
  RadioGroup, SegmentedControl, TabBar, Dialog, Sheet, Toast, each with docs in `docs/components/`.
- Icons: Lucide (`lucide-react` 1.94.0, pinned, ISC) as default set, re-exported from
  `@leape/design-system/icons` so products use the same version; `Icon` (`@leape/design-system/ui/icon`)
  with size tokens (`sm`, `md`, `lg`, or the container's size) and a stroke token; named
  design-system icons (`check`, `close`, `chevronDown`, `chevronLeft`, `chevronRight`) used by Pill and
  ToastClose, replaceable via `IconProvider`.
- Playground with one page per component, theme and motion switches, and an accent example.
- Compatibility with a strict Content Security Policy (`default-src 'self'; script-src 'self';
style-src 'self'`): no injected `<style>` elements, no CDN or font loading, inline SVG icons; Dialog
  and Sheet use the `ds-scroll-locked` class instead of Radix's style-injecting scroll lock. Checked by
  a playground page under that policy.
- Hover and pressed states for all interactive components, including press feedback on touch
  devices.
- Automated checks: contrast of semantic colour pairs, motion level resolution, axe in light and dark,
  keyboard and overlay behaviour in every motion level, 200 % text size, accent isolation.

### Not included

- Tabs, Select, Collapsible (added on demand).
