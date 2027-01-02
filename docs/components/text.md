# Text

## Purpose

Text roles, from a hero line to a source note. A role sets font, size, weight, line height and letter spacing
together, so the same kind of text looks the same everywhere. CSS only, no React component.

Why roles and not single sizes: [decision 0006](../decisions/0006-text-roles.md).

## Roles

Class: `ds-text-<role>`. Sizes on a phone (320 px wide) and on a desktop (from 1280 px).

| Role         | Phone   | Desktop | Weight | Line height | Letter spacing | Use for                                        |
| ------------ | ------- | ------- | ------ | ----------- | -------------- | ---------------------------------------------- |
| `display-lg` | 36 px   | 68 px   | 700    | 1.05        | -0.03 em       | One big statement, at most once in view        |
| `display-md` | 28 px   | 44 px   | 650    | 1.1         | -0.03 em       | Title of a page                                |
| `heading-lg` | 24.8 px | 32 px   | 650    | 1.2         | -0.025 em      | Section                                        |
| `heading-md` | 24 px   | 24 px   | 650    | 1.2         | -0.025 em      | Subsection, large card title, key figure       |
| `heading-sm` | 18 px   | 18 px   | 600    | 1.2         | -0.025 em      | Title of a card, dialog or sheet               |
| `heading-xs` | 16 px   | 16 px   | 600    | 1.2         | 0              | Entry in a list                                |
| `body-lg`    | 18 px   | 18 px   | 400    | 1.5         | 0              | Introduction                                   |
| `body-md`    | 16 px   | 16 px   | 400    | 1.5         | 0              | Running text, text fields                      |
| `body-sm`    | 14 px   | 14 px   | 400    | 1.5         | 0              | Secondary text, descriptions                   |
| `label-md`   | 14 px   | 14 px   | 500    | 1.2         | 0              | Name of a control or a value                   |
| `label-sm`   | 12 px   | 12 px   | 500    | 1.2         | 0              | The same where space is tight                  |
| `eyebrow`    | 12 px   | 12 px   | 500    | 1.2         | 0.06 em        | Short line above a title or value, in capitals |
| `caption`    | 12 px   | 12 px   | 400    | 1.5         | 0              | Source, date, note                             |

## CSS only

```html
<p class="ds-text-eyebrow">Case study</p>
<h1 class="ds-text-display-md">A design system for small products</h1>
<p class="ds-text-body-lg">What it is about, in one or two sentences.</p>
```

- **Choose the element by structure and the role by looks.** An `h2` can be `ds-text-heading-sm` if the section is small.
- A role sets no margins, no colour and no maximum width. These belong to the product.
- The display roles balance their line breaks (`text-wrap: balance`).
- If none of the roles fits, take the nearest. If that happens often, the role is missing here; do not rebuild it
  in the product.

### Key figure

There is no component for it, as the roles are all it needs:

```html
<div>
  <p class="ds-text-heading-lg">12</p>
  <p class="ds-text-body-sm">Interviews</p>
  <p class="ds-text-caption">Own survey, December 2026</p>
</div>
```

- Use `ds-text-heading-md` for the value if several figures stand close together.
- Keep value and label next to each other in this order, so they are read out together. Do not use a heading element for
  the value.
- Say in words if a figure is an estimate, in the label or the note.

## Rules

1. **Only large text grows with the window:** the display roles and `heading-lg`. Text for reading has the same size
   everywhere.
2. **Nothing is smaller than 12 px,** and 12 px is for short text only.
3. **Controls keep their own sizes.** Button, Badge and Chip start from `label-md`; larger steps belong to the
   [height scale](../sizes.md). Chip has the regular weight (400), as it can hold whole sentences.

## Tokens

- Size: `--ds-text-<role>`, e.g. `--ds-text-heading-sm`. The components use the same tokens, so a change reaches them too.
- Font: `--ds-font-display` for display and heading roles, also in the titles of Card, Dialog and Sheet, and
  `--ds-font-sans` for everything else. Both are the system font by default.
- Letter spacing: `--ds-tracking-display`, `--ds-tracking-heading`, `--ds-tracking-eyebrow`. Line height of the display
  roles: `--ds-leading-display-lg`, `--ds-leading-display-md`.

A product sets them on `:root`, for example a headline font:

```css
:root {
  --ds-font-display: 'My Headline Font', var(--ds-font-sans);
  --ds-tracking-heading: -0.02em;
}
```

The steps `--ds-text-xs` to `--ds-text-3xl` stay available for text that has no role.

## Accent interface

None. The text takes the colour of its surroundings.

## Accessibility

- A class does not make a heading. Use `h1` to `h6` without skipping a level, whatever the role.
- Sizes are in rem and follow the text size of the browser. The growing sizes double at a browser zoom of at most
  380 % (WCAG 1.4.4).
- `eyebrow` changes only the look. Write the text in normal case, not in capitals.
- For muted text use `--muted-foreground`, which has enough contrast at every size here.
