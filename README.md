# Design System

A small, reusable design system for personal web apps: design tokens as CSS custom properties and
accessible React components on [Radix](https://www.radix-ui.com/) primitives, styled with plain CSS.

- Components derived from [shadcn/ui](https://ui.shadcn.com/), without Tailwind
- Plain CSS with semantic `ds-*` classes, no CSS-in-JS, works under a strict Content Security Policy
- Mobile first, light and dark themes, three motion levels
- Consumed by apps as a package pinned to a fixed version

**Playground:** [leape.github.io/design-system](https://leape.github.io/design-system/) shows all components
of the latest release with live examples and code to copy.

## Building blocks, not products

The design system provides tokens and components. Products decide which components appear where,
in which colour and in which layout.

- **Products own colours.** Module or category colours live in the product. Components that carry a
  product colour expose the accent interface `--ds-tone` / `--ds-tone-foreground` (HSL channels) and
  the `tone` / `toneForeground` props, which set only these two variables. The accent never changes
  size, spacing or typography.
- **Products own layout and navigation.** Which navigation a product uses (TabBar, SegmentedControl,
  Chips) and where it sits is decided in the product and can change there without touching the design
  system. No component positions itself on the page (for example, `TabBar` adds bottom safe-area
  padding but is not `position: fixed`); only the toast viewport places itself.
- **Products can override tokens** globally (`:root { --radius: 0.75rem; }`) or for a subtree
  (`.my-module { --ds-tone: 262 48% 42%; }`).
- **Colours and materials** as tokens: `data-ds-color` and `data-ds-material` colour an area and everything in it that
  reads `--ds-color-*`, with tested contrast. See [docs/colors.md](docs/colors.md). The components do not use them yet.
- **Product CSS wins.** Every design system rule has the specificity of exactly one class
  (`.ds-button`, with variants and states inside `:where()`). A product rule with one class loaded
  after the design system CSS overrides it; element resets such as `button { … }` do not.

## Installation

The package is installed from its Git repository, pinned to a release tag. Release tags contain the
built `dist/` folder, so no build step runs on install.

```json
{
  "dependencies": {
    "@leape/design-system": "github:leape/design-system#v0.5.0"
  }
}
```

Peer dependencies: `react` and `react-dom` `^19`.

## Usage

### CSS

Load the design system CSS once, before the product CSS:

```ts
import '@leape/design-system/styles/components.css'; // tokens + all components
import './app.css'; // product CSS afterwards
```

`styles/components.css` includes `styles/tokens.css`. To use only the tokens, import
`@leape/design-system/styles/tokens.css`.

### Components

Each component has its own entry point:

```tsx
import { Button } from '@leape/design-system/ui/button';
import { Chip } from '@leape/design-system/ui/chip';

<Button variant="outline">Save</Button>
<Chip tone="196 80% 28%" toneForeground="0 0% 100%" defaultPressed>Food</Chip>
```

All components accept `className` (merged with the `ds-*` classes) and `ref` (React 19 ref as prop).
Components rendering a single element offer `asChild` where it is useful (for example a `Button` that
renders a router link).

Some components also work without React, as markup with the `ds-*` classes (Badge, Link, Loader, Popover, Select, SkipLink, Text, Tooltip). Some have
framework-free helpers under `@leape/design-system/dom/*`, for example
`import { dismissableTooltips } from '@leape/design-system/dom/tooltip';`.

### Icons

The default icon set is [Lucide](https://lucide.dev/), pinned with the design system. Import icons from
the package so products use the same version, and render them with `Icon`:

```tsx
import { CalendarDays } from '@leape/design-system/icons';
import { Icon, IconProvider } from '@leape/design-system/ui/icon';

<Icon as={CalendarDays} size="md" label="History" />;

// Replace the icons the design system's components use (names in docs/components/icon.md):
<IconProvider icons={{ close: MyCloseIcon }}>
  <App />
</IconProvider>;
```

Details in [docs/components/icon.md](docs/components/icon.md).

### Themes

Without any setting the theme follows `prefers-color-scheme`. Force a theme with
`data-theme="light"` / `data-theme="dark"` on `<html>`, or with the classes `.light` / `.dark` on
`<html>` or on any subtree.

### Motion levels

Set `data-motion` on `<html>`:

| Value     | Effect                                                     |
| --------- | ---------------------------------------------------------- |
| `full`    | Full motion (default)                                      |
| `reduced` | Fades only, no movement, scaling or blur                   |
| `off`     | No animation (durations `0ms`)                             |
| (absent)  | `reduced` if `prefers-reduced-motion: reduce`, else `full` |

All animations read the motion tokens, so components follow the level automatically. For motion in
product code, read the same level in JavaScript:

```tsx
import { motionLevel, useMotionLevel } from '@leape/design-system/motion';

motionLevel(); // 'full' | 'reduced' | 'off', read once
const level = useMotionLevel(); // React hook, updates on attribute or media query changes
```

### Content Security Policy

The package injects no `<style>` elements and loads nothing from a CDN, so it works with
`style-src 'self'`. Dialog and Sheet lock page scrolling by adding the class `ds-scroll-locked` to
`<html>` while open (instead of Radix's style-injecting scroll lock). Select is a
native `<select>` for the same reason.

## Components

| Component                                                | Purpose                                            |
| -------------------------------------------------------- | -------------------------------------------------- |
| [Button](docs/components/button.md)                      | Action button with variants and sizes              |
| [Link](docs/components/link.md)                          | Text link, external targets open in a new tab      |
| [Icon](docs/components/icon.md)                          | Icon with size tokens, Lucide default, overridable |
| [IconButton](docs/components/icon-button.md)             | Square button with an icon and required label      |
| [Field](docs/components/field.md)                        | Label, help text and error for a form control      |
| [Input](docs/components/input.md)                        | Single-line text field                             |
| [Textarea](docs/components/textarea.md)                  | Multi-line text field                              |
| [Select](docs/components/select.md)                      | Choice of one option from a list, native control   |
| [Label](docs/components/label.md)                        | Form label                                         |
| [Text](docs/components/text.md)                          | Text roles from display to caption, CSS only       |
| [Badge](docs/components/badge.md)                        | Static label, only read, optionally numbered       |
| [Card](docs/components/card.md)                          | Surface with header, content and footer parts      |
| [VisuallyHidden](docs/components/visually-hidden.md)     | Content for assistive technology only              |
| [Chip](docs/components/chip.md)                          | Small round button, to select or for an action     |
| [Switch](docs/components/switch.md)                      | On/off switch                                      |
| [Checkbox](docs/components/checkbox.md)                  | Any number of options, also as a group             |
| [RadioGroup](docs/components/radio-group.md)             | Single choice from a list                          |
| [SegmentedControl](docs/components/segmented-control.md) | Single choice with a sliding indicator             |
| [SkipLink](docs/components/skip-link.md)                 | Link to the main content, visible with focus       |
| [TabBar](docs/components/tab-bar.md)                     | Bottom navigation building block, router-free      |
| [Dialog](docs/components/dialog.md)                      | Modal dialog                                       |
| [Sheet](docs/components/sheet.md)                        | Modal sheet sliding in from the bottom             |
| [Toast](docs/components/toast.md)                        | Short, temporary feedback message                  |
| [Loader](docs/components/loader.md)                      | Loading indicator, spinner or dots                 |
| [Popover](docs/components/popover.md)                    | Non-modal surface on click, optionally on hover    |
| [Tooltip](docs/components/tooltip.md)                    | Short description on hover and focus, no arrow     |

Not included yet: Tabs, Collapsible (added when needed).

## Conventions and extension

The design system is modular: every component is a self-contained module, and adding or changing one
does not require touching unrelated modules.

### Module contract

A component `<name>` (kebab-case) consists of:

- [ ] `src/ui/<name>.tsx`: the React component(s) and their prop types; optional props accept `undefined`
      (add the types to `tests/types/optional-props.test.ts`)
- [ ] `styles/components/<name>.css`: its styles, starting with its usage tokens
- [ ] `tests/ui/<name>.test.tsx`: unit tests (roles, states, keyboard)
- [ ] `tests/e2e/<name>.spec.ts`: what only a real browser shows (layout, focus, motion), if needed
- [ ] `docs/components/<name>.md`: purpose, props, accent interface, accessibility, example
- [ ] `playground/pages/<name>.tsx`: playground page
- [ ] one entry in `playground/registry.ts` (import plus list entry with its group; the accessibility tests pick it up)
- [ ] one preview in `playground/previews.tsx`, shown on the overview
- [ ] for components with several independent props: a configurator in `playground/configs.ts`
- [ ] for a variant without React that needs scripting: a helper in `src/dom/<name>.ts`
- [ ] one `@import './components/<name>.css';` line in `styles/components.css`
- [ ] one row in the components table above and a `CHANGELOG.md` entry

The package exports `./ui/*` and `./dom/*` cover new components automatically.

### Naming and states

- Classes: `ds-<name>` for the root, `ds-<name>--<variant>` for variants, `ds-<name>-<part>` for parts.
- States are attributes, not classes: `[data-state]`, `[aria-pressed]`, `[aria-checked]`,
  `[aria-current]`, `[aria-invalid]`, `[data-disabled]` / `:disabled`.
- Specificity is exactly one class: the base rule is `.ds-x`; variants, states and parts are appended
  inside `:where()`, e.g. `.ds-button:where(.ds-button--ghost)` or `.ds-chip:where([aria-pressed='true'])`.
- Focus uses `var(--ds-focus-outline)` on `:focus-visible`; transitions use motion tokens only.

### Token layers

1. `styles/tokens/base.css`: raw colour scales (gray, red) and the type, space and radius scales.
   Components never use the raw colour steps directly.
2. `styles/tokens/semantic.css`: meaning (shadcn names such as `--background`, `--primary`, as HSL
   channels), light and dark, accent interface, text roles, focus, control heights, hit area, shadows, safe area, layers.
3. `styles/tokens/color.css`: colour steps, roles and materials, generated from `src/colors.ts` with `npm run colors`
   ([docs/colors.md](docs/colors.md)).
4. `styles/tokens/motion.css`: durations, easings, reveal values and the `data-motion` levels.
5. Component usage tokens (`--ds-button-height`, `--ds-chip-border-color`, …) at the top of each
   component partial, derived from semantic and motion tokens. Products can override them per
   component.

Colours in components come only from semantic tokens; durations and easings only from motion tokens.

The accent defaults (`--ds-tone`, `--ds-tone-foreground`) are declared on `:root`, `.light` and
`.dark`, so a themed subtree derives them from its own colours. As a consequence, a `.light` or
`.dark` element inside a product tone scope resets the accent to neutral. Set the tone on the
themed element itself or on an element inside it (for example `.dark .mood { … }` or
`<div class="dark mood">`).

### Sizes

`size` has the same names and heights in every component. The scale, the hit areas on touch devices and how to add
a step are described in [docs/sizes.md](docs/sizes.md). The package contains `docs/`, so the pages for the installed
version are in `node_modules/@leape/design-system/docs/`.

### Text

Components take their type from the text roles (`--ds-text-body-sm`, `--ds-text-label-md`, …), not from the base steps.
The roles and when to use which are in [docs/components/text.md](docs/components/text.md).

### Decisions

Why things are the way they are is recorded in [docs/decisions](docs/decisions/README.md), with the rules for adding
a decision.

### Extending

- **New component:** add the files of the module contract. Nothing else changes.
- **New form control:** also read its `id`, `aria-describedby` and `invalid` through `useFieldControl` (groups:
  `useFieldGroup`) from `src/lib/field.ts`, so it works inside a Field.
- **New variant:** extend the variant type in `src/ui/<name>.tsx`, add a
  `.ds-<name>:where(.ds-<name>--<variant>)` rule in the component's partial, and update its test, doc
  and playground page.
- **New token:** add a raw value to `base.css` only if no step fits, then the semantic token to
  `semantic.css` (light and dark). Contrast-relevant pairs belong in `tests/tokens/contrast.test.ts`.
  A token used by one component only is a usage token in that component's partial.
- **Colours, roles, materials:** change `src/colors.ts`, run `npm run colors` and commit the new `color.css` with it.
- **New named icon:** add the name and its Lucide default in `src/lib/icon-registry.ts`, use it via
  `<Icon name="…" />`, and list it in `docs/components/icon.md`. Never import Lucide directly in a
  component.
- **Shared code:** TypeScript helpers used by more than one component live in `src/lib/` (`cx`, tone
  style, dev warnings, scroll lock, modal root and overlay, field context, icon registry); shared CSS (overlay, scroll lock,
  keyframes) lives in `styles/components/_shared.css`.

## Development

Requires Node 24 and npm 11.

| Script                       | Purpose                                                                 |
| ---------------------------- | ----------------------------------------------------------------------- |
| `npm run typecheck`          | TypeScript check of sources, tests and playground                       |
| `npm run lint`               | ESLint and Prettier check                                               |
| `npm run colors`             | Writes `styles/tokens/color.css` from `src/colors.ts`                   |
| `npm run format`             | Format with Prettier                                                    |
| `npm test`                   | Unit, contrast, motion and playground code tests (Vitest)               |
| `npm run build`              | Library build to `dist/`                                                |
| `npm run playground:dev`     | Playground dev server                                                   |
| `npm run playground:build`   | Playground build to `dist-playground/`                                  |
| `npm run playground:preview` | Serve the built playground on port 4173                                 |
| `npm run test:e2e`           | Playwright: CSP, accessibility (axe), text zoom, components, playground |
| `npm run check`              | All of the above checks in order                                        |

The playground opens with an overview of all components. Components with many props have a configurator
with a live preview and matching code; every other example has its own source to show and copy. The
component's documentation follows below. Source and docs are taken from the page files and
`docs/components/` (`playground/content-plugin.ts`), so neither is maintained twice. There is also a
theme and motion switch, and `csp.html`, which renders the components under a strict Content Security
Policy.

## Release

1. Update `version` in `package.json` and add a `## [<version>] - <date>` section to `CHANGELOG.md`.
   Commit.
2. Check everything without writing to Git: `npm run release -- <version> --dry-run`.
3. Create the release: `npm run release -- <version>`. The script runs `npm run check`, commits the
   built `dist/` on a detached commit, creates the annotated tag `v<version>` and switches back to the
   branch. `dist/` is never committed on the branch itself.
4. Push the tag with the commands the script prints. Products then pin `#v<version>`. Once CI has passed for
   the tag, `.github/workflows/pages.yml` publishes its playground. To publish an existing tag again, run the
   workflow by hand.

## Credits and licences

- Components are derived from [shadcn/ui](https://github.com/shadcn-ui/ui) (MIT) and built on
  [Radix Primitives](https://github.com/radix-ui/primitives) (MIT).
- Default icons are [Lucide](https://lucide.dev/) (ISC), see
  [`licenses/LUCIDE-LICENSE`](licenses/LUCIDE-LICENSE).
- Motion token values are taken from the MDK by Tobias Oberpaul (MIT); the overall approach is adapted
  from his design system. Details in [`licenses/MDK-NOTICE.md`](licenses/MDK-NOTICE.md).

This package is licensed under [MIT](LICENSE). Third-party notices are in [`licenses/`](licenses/).
