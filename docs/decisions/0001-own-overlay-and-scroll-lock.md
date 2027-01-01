# 0001: Own overlay and scroll lock for Dialog and Sheet

- Status: accepted
- Date: 2026-12-19
- Affects: [Dialog](../components/dialog.md), [Sheet](../components/sheet.md)

## Context

The design system has to work under a strict Content Security Policy with `style-src 'self'`. Radix Dialog locks page
scrolling with `react-remove-scroll`, which inserts a `<style>` element. That policy blocks it. In the Radix version
checked (`@radix-ui/react-dialog` 1.3.6), the lock is rendered only inside `Dialog.Overlay`.

## Decision

The design system never renders `Dialog.Overlay`. Dialog and Sheet bring their own overlay (`.ds-overlay`) and their own
scroll lock, which sets the class `ds-scroll-locked` on `<html>`. The lock counts open layers and ends with the last one.

## Alternatives

- **Loosen the policy** so that the inserted styles are allowed: not necessary with an own lock.

## Consequences

- Products keep `style-src 'self'`.
- On iOS Safari the page behind can still bounce while scrolling. This is accepted.
- The overlay and the lock are maintained here, not by Radix. `tests/e2e/csp.spec.ts` checks them under the strict policy.
