# Exercise 5 — Lifting State Up

Practice sharing state through a closest common parent with props and callback functions.

## Goal

Split a packing list into focused form, list, summary, and parent components.

## Where to work

Continue in `src/App.jsx` in the Phase 2 React playground.

## Task

Create `AddItem`, `ItemList`, and `PackingSummary` children. Have `App` own the shared item array and coordinate updates.

## Requirements

- Keep the `items` array in the closest common parent, `App`.
- Pass items down to `ItemList`.
- Pass add, toggle, and delete callback props down to the relevant children.
- Update state in `App` using immutable array operations.
- Derive packed and total counts in `PackingSummary` instead of storing them separately.
- Do not keep a duplicate copy of the item list in a child component.

## Optional hints

- Form submission is an `onSubmit` event and may need `event.preventDefault()`.
- Callbacks usually receive an item object or item ID rather than a state setter.

## Done when

Adding, toggling, and deleting items work through callback props, the summary changes with the list, and you can trace one update from child event to parent state to re-rendered children.
