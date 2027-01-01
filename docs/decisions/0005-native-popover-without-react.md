# 0005: Native popover for pages without React

- Status: accepted
- Date: 2027-01-01
- Affects: [Popover](../components/popover.md)

## Context

Static pages need toggletips and small panels too. The Popover needed React, so a product without it had to build
opening, placement and closing itself. Products also asked for opening on hover with the mouse, which the component
left out because touch devices have no hover.

## Decision

- Without React, `.ds-popover` is an element with the browser's `popover` attribute, opened by a `popovertarget` button
  and placed with CSS anchor positioning. It works without a script.
- With React, Popover stays on Radix.
- Hover is an opt-in extra for the mouse in both versions (`openOnHover`, or `data-popover-hover` with the helper
  `hoverPopovers`). A click keeps the popover open. Touch and keyboard always press the trigger.

## Alternatives

- **Radix everywhere:** static pages would have to load React for a short text.
- **Own positioning script:** would place the surface in older browsers too, but has to be maintained, and nothing opens
  before it has loaded.
- **Native popover in React as well:** one implementation, but products would lose the placement in older browsers, the
  exit animation and the fit inside Dialog and Sheet.
- **Hover with `interestfor`:** the browser's own solution, but when this was decided only Chromium browsers had it.

## Consequences

- Browsers without anchor positioning show the native popover in the middle of the viewport, without hover.
- Two implementations share the styles and the hover timing. Changes in behaviour have to be made and tested in both.
- Once `interestfor` works in all browsers, the helper can be replaced.
