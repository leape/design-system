# Sizes

How heights, hit areas and the `size` prop work across components, and how to add to them.

- Building a product with the design system: [Use](#use), then [Scale](#scale) and [Hit area](#hit-area) for details.
- Changing the design system: also [Rules](#rules) and [Extending](#extending).

The values live in `styles/tokens/semantic.css`, the steps of a component in its size type in `src/ui/<name>.tsx`.
`tests/tokens/sizes.test.ts` fails if the scale table on this page differs from them.

## Use

1. Leave `size` out first. The default fits most cases.
2. For elements in one row, give all of them the same `size`. Pick a step that every one of them has.
3. Keep the distance from [Distance between small controls](#distance-between-small-controls) around `xs` and `sm`, to
   everything that can be pressed.
4. Use only the steps in the table. Other names are type errors in React and have no effect as a class.
5. If a step is missing, take the nearest one. If that does not fit, the step is added in the design system
   ([Extending](#extending)). Do not rebuild it in the product with an own height or a changed
   `--ds-control-*` token, as this breaks the common scale.

```tsx
// Same height: sm exists in all three
<Button variant="primary" size="sm">Save</Button>
<Chip size="sm" onClick={addTag}>Add tag</Chip>
<Badge size="sm">Draft</Badge>
```

```css
/* Small chips that wrap: 8 px between the rows */
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--ds-space-2);
}
```

## Rules

Why they are this way: [decision 0004](decisions/0004-height-scale-and-hit-area.md).

1. **Same name, same height.** `sm` is 36 px in every component that has it, so a Button, a Chip and a Badge of the
   same size line up in a row.
2. **Only the height is shared.** Font size and padding belong to the component: Input and Select use 16 px text, as
   iOS zooms in on smaller text fields, and round shapes need other padding than square ones.
3. **The default belongs to the component.** A Badge is smaller by default than a Button.
4. **A component offers only the steps it needs.** A step is added when a product needs it.
5. **The visible size is the same for mouse and touch.** Only the hit area grows on touch devices.

## Scale

| Step | Token             | Height | Badge   | Chip    | Button, IconButton |
| ---- | ----------------- | ------ | ------- | ------- | ------------------ |
| `xs` | `--ds-control-xs` | 28 px  | default | yes     |                    |
| `sm` | `--ds-control-sm` | 36 px  | yes     | default | yes                |
| `md` | `--ds-control-md` | 44 px  | yes     | yes     | default            |
| `lg` | `--ds-control-lg` | 52 px  |         |         | yes                |

The tokens are in rem, so heights grow with the text size of the browser. They are minimum heights: text on
several lines makes a component taller.

Components without a `size` prop:

- Input, Select and SegmentedControl are as high as `md`.
- TabBar entries are at least as high as `lg`.
- Switch (24 px), Checkbox and RadioGroup (20 px) have a size of their own.
- Textarea, Link, Label and all surfaces follow their content.

Icon and Loader also have `sm`, `md` and `lg`. These are sizes of a symbol (16, 20 and 24 px,
`--ds-icon-*`), not steps of this scale.

## Hit area

`--ds-hit-area` is the smallest area that reacts to a press: 36 px, and 44 px on touch devices. Where a control is
smaller, an invisible `::before` reaches beyond it on all sides. Button, IconButton, Chip, Switch, Checkbox and
RadioGroup have it. In Input, Select and SegmentedControl the visible surface is the hit area. Links in running text have
none.

"Touch devices" are those whose main input is a finger (`pointer: coarse`). A laptop with a touchscreen counts as a mouse
device and keeps 36 px.

### Distance between small controls

Hit areas of close neighbours overlap, and then the later element gets the press. To make sure that a press on a visible
control always reaches that control on touch devices, keep this distance, above all between wrapped rows:

| Step | Distance |
| ---- | -------- |
| `xs` | 8 px     |
| `sm` | 4 px     |

The same distance applies to everything else that can be pressed next to a small control, for example an Input or a Link
above a Chip, and to disabled controls.

In general: (`--ds-hit-area` − height) / 2. Twice that distance keeps the hit areas fully apart. The distance is the
product's job, as components do not position themselves.

A parent with `overflow` other than `visible` cuts the hit area off or may become scrollable by it. Give it the same
distance as padding.

### Smaller hit areas

Keeping the distance is the better solution. If small controls have to stand closer than that, for example icon links in
a footer, their hit areas cover each other on touch devices. Then set `--ds-hit-area` on these controls to their visible
height, but not below 24 px:

```css
/* Icon links of 24 px next to each other */
.footer-links .ds-button {
  --ds-button-height: 1.5rem;
  --ds-hit-area: 1.5rem;
}
```

Set it only on the controls that stand close, not for the whole page: everything else keeps the larger area.

WCAG 2.2, criterion 2.5.8 (AA), asks for
targets of at least 24 × 24 px. A smaller target is allowed if a circle of 24 px diameter around its centre touches
no other target and no such circle of another small target. For a low, wide chip this means:

- Side by side, the width is enough once it reaches 24 px.
- One above the other, only the distance counts: chips of 20 px need 4 px between the rows.

## Extending

### Add a step to a component

1. Add the name to the size type in `src/ui/<name>.tsx`.
2. Add `.ds-<name>:where(.ds-<name>--<step>)` with the height token to its partial, plus padding or font size if needed.
3. Add it to `tests/e2e/sizes.spec.ts`, the scale table, the component's doc, its playground page and its configurator in
   `playground/configs.ts`.
4. Add a line to `CHANGELOG.md` and run `npm run check`.

### Add a step to the scale

Names continue outwards: `2xs` below `xs`, `xl` above `lg`. Existing steps keep their height.

1. Add `--ds-control-<step>` to `styles/tokens/semantic.css`.
2. Add the height to `HEIGHTS` in `tests/e2e/sizes.spec.ts` and a row to the tables above.
3. Add the step to the components that need it, as described above.

### New component

If it can stand in a row with a Button, Chip or Badge, it takes its heights from this scale. If it can be pressed and
is lower than 44 px, it gets the hit area:

```css
.ds-example {
  position: relative;
}
.ds-example::before {
  content: '';
  position: absolute;
  inset: min(0px, calc((100% - var(--ds-hit-area)) / 2));
}
```

## Open

Not available yet. Decided when a product needs it, not in advance:

- `2xs` (20 px) for very small badges and chips. On touch it needs 12 px distance or a smaller hit area.
- `xs` for Button and IconButton.
- `sm` for Input and Select. Their visible surface is the hit area, so they would stay below 44 px on touch devices.
- The segments of SegmentedControl are 38 px high inside a control of 44 px.
