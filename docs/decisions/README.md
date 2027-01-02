# Decisions

Why the design system is the way it is. Each page records one decision: its context, the choice and what follows from it.

| Decision                                                                                      | Status   | Date       |
| --------------------------------------------------------------------------------------------- | -------- | ---------- |
| [0001: Own overlay and scroll lock for Dialog and Sheet](0001-own-overlay-and-scroll-lock.md) | accepted | 2026-12-19 |
| [0002: Native select instead of Radix Select](0002-native-select.md)                          | accepted | 2027-01-01 |
| [0003: Badge to read, Chip to press](0003-badge-and-chip.md)                                  | accepted | 2027-01-01 |
| [0004: One height scale, separate hit area](0004-height-scale-and-hit-area.md)                | accepted | 2027-01-01 |
| [0005: Native popover for pages without React](0005-native-popover-without-react.md)          | accepted | 2027-01-01 |
| [0006: Text roles instead of single type steps](0006-text-roles.md)                           | accepted | 2027-01-02 |
| [0007: Colours by role and material](0007-colours-by-role-and-material.md)                    | accepted | 2027-01-02 |

## When to add one

Add a decision if there was a real alternative and at least one of these applies:

- Products notice it, for example in the API, behaviour or browser support.
- It is expensive to change later.
- Someone reading the code would ask why.

Bug fixes, version pins and routine changes do not need one. What changed in a release is in the
[changelog](../../CHANGELOG.md).

## How to add one

1. Copy the template below to `<next number>-<short-name>.md`.
2. Add a row to the table above.
3. Link it from the docs of the components it affects.

Write only what is known. If the reason or an alternative was not recorded, say so or leave the section out.

```md
# <number>: <decision in a few words>

- Status: proposed
- Date: YYYY-MM-DD

## Context

## Decision

## Alternatives

## Consequences
```

## Status

- `proposed`: suggested, not decided yet.
- `accepted`: applies.
- `superseded by <link>`: replaced. The page stays, and the new decision links back to it.

Do not rewrite an accepted decision when the direction changes. Add a new one and mark the old one as superseded.
Corrections and links can be changed in place.
