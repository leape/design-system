# Colours

How to colour an area so that text, lines and surfaces fit together and can be read, in light and dark.

All components use these tokens, so they can be read in every area. Button, IconButton, Badge, Chip and Card also take a
`color` and a `material` of their own, Link a `color`.

## Use

Set a colour, a material or both. Everything inside reads the tokens:

```html
<section class="module" data-ds-color="turquoise" data-ds-material="filled-1">
  <h2>Sleep</h2>
  <div class="box" data-ds-material="filled-2">Still turquoise, one level up</div>
</section>
```

```css
.module,
.box {
  background: var(--ds-color-bg);
  color: var(--ds-color-text);
  border: 1px solid var(--ds-color-line);
}
```

Colour and material are inherited separately: an element that sets only one of them keeps the other from around it. An
element that sets either has to paint `--ds-color-bg` and `--ds-color-text`, as both may have changed. Without any
attribute the colour is `neutral` and the material `filled-1`.

## Tokens

| Token                                                | For                                                                           | Contrast |
| ---------------------------------------------------- | ----------------------------------------------------------------------------- | -------- |
| `--ds-color-bg`, `--ds-color-bg-hover`               | Background                                                                    |          |
| `--ds-color-text`                                    | Text, also on hover                                                           | 4.5:1    |
| `--ds-color-text-soft`, `--ds-color-text-soft-hover` | Softer text in the colour, grey in a neutral area. Use the hover one on hover | 4.5:1    |
| `--ds-color-on-text-soft`                            | Text on `--ds-color-text-soft` as a background                                | 4.5:1    |
| `--ds-color-strong`, `--ds-color-strong-hover`       | Background that stands out, e.g. for something selected                       |          |
| `--ds-color-on-strong`                               | Text on `--ds-color-strong`, also on hover                                    | 4.5:1    |
| `--ds-color-raised`, `--ds-color-raised-hover`       | Background one step away from the surface                                     |          |
| `--ds-color-on-raised`                               | Text on `--ds-color-raised`, also on hover                                    | 4.5:1    |
| `--ds-color-icon`                                    | Icons and field borders, not on hover                                         | 3:1      |
| `--ds-color-critical`                                | Errors, always in the colour of the role `critical`                           | 4.5:1    |
| `--ds-color-strong-line`                             | Edge of `--ds-color-strong` where nothing else shows the shape                | 3:1      |
| `--ds-color-opaque`                                  | The surface itself, for something that covers content                         |          |
| `--ds-color-line`                                    | Decorative lines and borders                                                  | none     |

`--ds-color-strong` is the colour itself on `filled-1` and `filled-2`. On the other surfaces that could look like the
surface, so there it is a light or dark tone.

The focus ring (`--ds-focus-outline`) has the text colour of the surface around the element.

These are complete colours, so use them without `hsl()`. For a see-through one use
`color-mix(in srgb, var(--ds-color-text) 40%, transparent)`. The steps `--ds-color-0` (dark) to `--ds-color-14` (light) are
there for special cases. They do not change between light and dark.

### On components

```tsx
<Badge color="success" material="semi-transparent">Done</Badge>
<Chip color="turquoise" defaultPressed>Sleep</Chip>
```

Materials belong to components with a surface. Plain text and icons, such as Link, only have a `color`. Without `color` a
component takes the colour of the area it is in.

## Roles

Only the theme decides which colour a role has. Variants that stand for a role, such as a `primary` or `destructive`
Button, therefore do not take a `color`.

| Role       | Default | Use                                                              |
| ---------- | ------- | ---------------------------------------------------------------- |
| `neutral`  | gray    | Everything without a meaning of its own                          |
| `primary`  | brand   | The main action, e.g. a `primary` Button                         |
| `accent`   | violet  | Highlights and character: links, badges, single areas or buttons |
| `info`     | blue    | Hints                                                            |
| `success`  | green   | Done, valid                                                      |
| `warning`  | yellow  | Needs attention                                                  |
| `critical` | red     | Errors, deleting                                                 |

Use the role where there is a meaning, and the name of a colour (`gray`, `brand`, `yellow`, `orange`, `red`, `pink`, `violet`,
`blue`, `turquoise`, `green`) where it is only about the look.

`brand` is black in light and white in dark, so the design system looks neutral until a product sets its own colour. As a
tint or as text it is grey, hardly different from `neutral`. Use `accent` where colour should show.

`accent` has no Button variant, as `primary` marks the main action. For a button in that colour use
`<Button color="accent" material="origin">`, without React `data-ds-color="accent" data-ds-material="origin"`.

### Status

Never show a status by colour alone. With red-green colour blindness, `critical` and `success` look almost the same, and as
text so do all three, `warning` included.

- **Areas** (notifications, Badges, Chips): the text says what it is, e.g. "Failed" and not only a name or a number.
- **Text** (hints, messages): put an icon in front of it.

## Own colours

A product defines its own colours and points roles at them in one file, for example `colors.config.js`. Only what differs
from the design system goes in:

```js
/** @type {import('@leape/design-system/colors').ProductColors} */
export default {
  colors: {
    ocean: '#0a6e8a', // new colour
    yellow: '#ffc400', // another yellow
    night: { light: '#1b2a4a', dark: '#8fa8e0' }, // another value in the dark theme
  },
  roles: { accent: 'ocean' }, // `primary` stays black and white
};
```

`ds-colors` turns it into CSS. Run it before the build, for example in `package.json`:

```json
{
  "scripts": {
    "colors": "ds-colors colors.config.js src/styles/colors.css"
  }
}
```

Load the file after the design system:

```ts
import '@leape/design-system/styles/components.css';
import './styles/colors.css';
```

After that `data-ds-color="ocean"` works like every other colour. All steps, the hover and the text on the colour are
calculated, so there is nothing to check by hand.

- All roles have to exist, but each has a default. The command stops if a role points at a colour that is missing.
- A colour cannot have the name of a role. Names of colours are lower case, with digits and hyphens.
- Name a colour after what it is. If green becomes blue, add a new colour instead of changing `green`.
- The command says so if a colour hardly stands out from the page.

## Materials

| Surface    | Look                                                                 |
| ---------- | -------------------------------------------------------------------- |
| `filled-1` | Page and cards                                                       |
| `filled-2` | One level up                                                         |
| `inverted` | Dark in light, light in dark                                         |
| `vibrant`  | The most vivid form that black text can be read on                   |
| `origin`   | The colour itself, text black or white, whichever can be read better |

| Overlay            | Look                          |
| ------------------ | ----------------------------- |
| `outlined`         | A line, tinted only on hover  |
| `semi-transparent` | Slightly tinted               |
| `transparent`      | Nothing, tinted only on hover |

Lines are the text colour, see-through: 16 % on light and 24 % on dark backgrounds, as thin lines look weaker there.

An overlay has no surface of its own. It keeps the text, icon and line colours of the surface below.

## Limits

- Something inside a selected chip or a `filled` button, such as a Badge, does not know that fill. Use plain text and
  icons there.
- On `origin`, an element inside an overlay that changes only the colour gets the wrong text colour. Set a material on it
  as well.
- Overlays inside overlays add up their tint. The contrast is tested for one overlay on a surface.
- Very light colours hardly stand out from a light page as `origin`, and very dark ones from a dark page. Keep the line.
- On `origin`, errors have the text colour, as red cannot be read on every colour. Always say what is wrong as text.
- Dialogs, sheets, popovers, tooltips and toasts are always `neutral` and `filled-1`, whatever area opened them.

## Extending

The colours, roles and materials are in `src/colors.ts`. Run `npm run colors` after a change.
`tests/tokens/colors.test.ts` checks the contrast, also for many colours that are not part of the design system. Do not
correct a single colour by hand: if one does not work, the rule has to change.

Why it is this way: [decision 0007](decisions/0007-colours-by-role-and-material.md).
