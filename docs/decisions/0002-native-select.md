# 0002: Native select instead of Radix Select

- Status: accepted
- Date: 2027-01-01
- Affects: [Select](../components/select.md)

## Context

Most interactive components are built on Radix. Radix Select inserts `<style>` elements, one of them through
`react-remove-scroll`. Neither can be switched off, and a policy with `style-src 'self'` blocks both. For Dialog and Sheet
the same problem could be avoided by leaving out one part, see [0001](0001-own-overlay-and-scroll-lock.md).

## Decision

Select is a native `<select>` that looks like Input. Its list is styled by the design system in browsers with
`appearance: base-select` when used with a mouse or trackpad. Everywhere else the system's own list opens.

## Alternatives

- **Radix Select:** does not work under the strict policy.

## Consequences

- Select also works without React, as markup with the `ds-select` classes.
- Keyboard use, typing ahead and screen reader output come from the browser.
- The open list does not look the same in every browser.
- Search and multiple choice are not supported.
