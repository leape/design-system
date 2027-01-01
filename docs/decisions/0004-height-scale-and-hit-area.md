# 0004: One height scale, separate hit area

- Status: accepted
- Date: 2027-01-01
- Affects: all components with a `size` prop, described in [Sizes](../sizes.md)

## Context

Button, Chip and Badge often stand in one row and should line up, on phones too. Up to 0.3.0 small buttons and pills grew
visibly on touch devices to be easier to press.

## Decision

- The same `size` name means the same height in every component. Only the height is shared, not font size or padding.
- Each component offers only the steps it needs and has its own default.
- The visible height is the same for mouse and touch. On touch devices only the invisible hit area grows
  (`--ds-hit-area`).

## Alternatives

- **Let small controls grow on touch devices,** as up to 0.3.0: replaced, because the visible height then depends on the
  device, and small chips would not be possible on phones.

## Consequences

- Elements of the same size line up on every device.
- Hit areas of close neighbours can overlap. Products have to keep the distance given in
  [Sizes](../sizes.md#distance-between-small-controls).
