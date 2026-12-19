# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project
adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-12-19

### Added

- Design tokens as CSS custom properties in three layers: base scales (`styles/tokens/base.css`),
  semantic tokens with light and dark themes via system preference, `data-theme` or `.light`/`.dark`
  (`styles/tokens/semantic.css`), and motion tokens (`styles/tokens/motion.css`).
- Accent interface `--ds-tone` / `--ds-tone-foreground` and `tone` / `toneForeground` props for
  product colours.
- Motion levels `full`, `reduced` and `off` via `data-motion` (falling back to
  `prefers-reduced-motion`), and `motionLevel()` / `useMotionLevel()` in `@leape/design-system/motion`.
- Components: Button, IconButton, Input, Textarea, Label, Card, VisuallyHidden, Pill, Switch,
  RadioGroup, SegmentedControl, TabBar, Dialog, Sheet, Toast, each with docs in `docs/components/`.
- Playground with one page per component, theme and motion switches, and an accent example.
- Compatibility with a strict Content Security Policy (`style-src 'self'`): no injected `<style>`
  elements; Dialog and Sheet use the `ds-scroll-locked` class for scroll locking.
- Automated checks: contrast of semantic colour pairs, motion level resolution, axe in light and dark,
  keyboard and overlay behaviour in every motion level, 200 % text size, accent isolation.

### Not included

- Tabs, Select, Collapsible (added on demand).
