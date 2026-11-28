# Exercise 3 — Conditional Rendering

Practice choosing JSX with JavaScript conditions, ternaries, and short-circuit expressions.

## Goal

Create a packing status panel that changes its UI based on state.

## Where to work

Continue in `src/App.jsx` in the Phase 2 React playground.

## Task

Build a small item card with a `packed` state and controls that show different UI for packed and unpacked items.

## Requirements

- Store a boolean `packed` state with `useState`.
- Provide a button that flips the boolean using a functional update.
- Use an early return for at least one state, or use ternary rendering for the two alternatives.
- Use `&&` to render an optional packed message or icon.
- Include an empty-items state in a separate `PackingList` component.
- Derive all visible status UI from state or props rather than manually changing the DOM.

## Optional hints

- Replace objects and booleans with new values instead of mutating the current state.
- Extract a readable condition variable if a ternary becomes difficult to understand.

## Done when

The packed state can be toggled, the UI changes correctly, and an empty list displays a readable empty-state message instead of an empty list.
