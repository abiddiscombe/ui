# UI

A collection of React and Tailwind CSS components for application interfaces.

> Starting from scratch?\
> See [shadcn/ui](link) for a more comprehensive library of React components for modern apps.

This repository contains:

- `/elements/core`\
  Foundational components for composing UIs. Each component is fully customizable and, as a rule, does not combine multiple React elements into one. This collection serves as a personal archive of reusable components and helps maintain a consistent design system. **These are a work-in-progress and will be subject to refactors as I change how I use them.**

- `/elements/main.css`\
  A Tailwind CSS theme with additional resets and presets. The components are designed to work with this theme. The default text size is intentionally set to `0.875rem`.

- ...and as a visual tool, `/demo`\
  A lightweight Vite + React SPA for demonstrating components. It automatically discovers demo files and could serve as a starting point for your own component library demonstrator.

## Golden Rules for Elements

Each element must:

1. Be independent of its siblings, with no cross-dependencies.
2. Avoid external margins that could be difficult to manage at the call site.
3. Pass through props, make sensible defaults optional, and allow customization of all inherited props from the underlying HTML element.
4. Provide a boolean `via` prop when it can be slotted into another element, following the Radix UI Slot pattern.
5. Follow the centrally defined universal sizing system, supporting at least `sm`, `md`, and `lg`.
6. Support light and dark themes as defined in the CSS theme. Use `dark:` selectors only for edge cases; prefer the theme’s token overrides.
