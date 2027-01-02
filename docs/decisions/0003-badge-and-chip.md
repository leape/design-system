# 0003: Badge to read, Chip to press

- Status: accepted
- Date: 2027-01-01
- Affects: [Badge](../components/badge.md), [Chip](../components/chip.md)

## Context

Up to 0.3.0 there was one small round component, Pill. It was always a toggle. Products also need static labels and small
buttons for an action.

## Decision

The function decides which component is used, not the look:

- **Badge** is only read.
- **Chip** replaces Pill and is pressed. It is selectable with `pressed`, `defaultPressed` or `onPressedChange`, and a
  plain button without them.

Both can have every material ([0007](0007-colours-by-role-and-material.md)) and are `outlined` by default. The design
system does not prescribe which material stands for what.

## Consequences

- Products set their own rules for the materials. Badge and Chip are easier to tell apart if they do not share one.
- A Chip for an action has no `aria-pressed`, so it is not announced as a toggle.
- The change is breaking: the Pill names are gone. See the [changelog](../../CHANGELOG.md).
