# Colours

How to colour an area so that text, lines and surfaces fit together and can be read, in light and dark.

The design system components do not use these tokens yet. They can be used in product CSS now.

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

| Token                                          | For                                            | Contrast |
| ---------------------------------------------- | ---------------------------------------------- | -------- |
| `--ds-color-bg`, `--ds-color-bg-hover`         | Background                                     |          |
| `--ds-color-text`                              | Text, also on hover                            | 4.5:1    |
| `--ds-color-accent`, `--ds-color-accent-hover` | Text in the colour. Use the hover one on hover | 4.5:1    |
| `--ds-color-icon`                              | Icons and field borders, not on hover          | 3:1      |
| `--ds-color-line`                              | Decorative lines and borders                   | none     |

These are complete colours, so use them without `hsl()`. The steps `--ds-color-0` (dark) to `--ds-color-14` (light) are
there for special cases. They do not change between light and dark.

## Roles

| Role       | Default | Use                                     |
| ---------- | ------- | --------------------------------------- |
| `neutral`  | gray    | Everything without a meaning of its own |
| `primary`  | violet  | The colour of the product               |
| `info`     | blue    | Hints                                   |
| `success`  | green   | Done, valid                             |
| `warning`  | orange  | Needs attention                         |
| `critical` | red     | Errors, deleting                        |

Use the role where there is a meaning, and the name of a colour (`gray`, `yellow`, `orange`, `red`, `pink`, `violet`,
`blue`, `turquoise`, `green`) where it is only about the look.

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

An overlay has no surface of its own. It keeps the text, icon and line colours of the surface below.

## Limits

- On `origin`, an element inside an overlay that changes only the colour gets the wrong text colour. Set a material on it
  as well.
- Overlays inside overlays add up their tint. The contrast is tested for one overlay on a surface.
- Very light colours hardly stand out from a light page as `origin`, and very dark ones from a dark page. Keep the line.
- Dialogs, popovers and other layers at the top of the page do not inherit from the area that opened them.

## Extending

The colours, roles and materials are in `src/colors.ts`. Run `npm run colors` after a change.
`tests/tokens/colors.test.ts` checks the contrast, also for many colours that are not part of the design system. Do not
correct a single colour by hand: if one does not work, the rule has to change.

Why it is this way: [decision 0007](decisions/0007-colours-by-role-and-material.md).
