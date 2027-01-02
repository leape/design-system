# 0006: Text roles instead of single type steps

- Status: accepted
- Date: 2027-01-02
- Affects: [Text](../components/text.md) and the type of all components

## Context

Up to 0.4.0 there were sizes, weights, line heights and letter spacings as single tokens, and nothing about how they go
together. Products combined them on their own. In the first product this led to fixed numbers for large titles, to
several letter spacings for the same kind of label, and to `h1` and `h2` of the same size. A first idea was to add only
sizes for large titles, but small text has the same problem and is used far more often.

## Decision

- 13 roles from `display-lg` to `caption`. Each sets font, size, weight, line height and letter spacing.
- The role is separate from the HTML element.
- Roles are classes and size tokens. Components use the same tokens.
- Headlines can have their own font with `--ds-font-display`.
- `heading-md` has a fixed size. Growing from 20 px it was too close to `heading-sm` on phones.
- 12 px is the smallest size.

## Alternatives

- **Only add large sizes:** solves the titles, not the many small texts.
- **Style `h1` to `h6` directly:** ties the look to the structure and changes every page that loads the styles.
- **A React component for text:** would not reach pages without React. It can follow when a product needs it.
- **A third display step:** dropped, as the step between would differ by only a few pixels.

## Consequences

- A product with its own headline font sets `--ds-font-display`. The titles of Card, Dialog and Sheet use it, so a font
  set on `h2` or `h3` no longer reaches them.
- The old steps `--ds-text-xs` to `--ds-text-3xl` stay. Roles are based on them.
