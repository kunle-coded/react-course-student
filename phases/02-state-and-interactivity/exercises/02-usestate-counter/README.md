# Exercise 2 — State Counter

Practice storing component memory with `useState` and updating it in response to events.

## Goal

Create a counter whose displayed value changes as state changes.

## Where to work

Continue in `src/App.jsx` in the Phase 2 React playground.

## Task

Build a counter with increase, decrease, and reset buttons.

## Requirements

- Import `useState` from `react`.
- Create a count state initialized to `0`.
- Increase and decrease the count from named event handlers.
- Reset the count to `0`.
- Render the current count in the JSX.
- Use functional updates for increase and decrease so the next value uses the latest state.
- Do not mutate a local copy of the state value.

## Optional challenge

Prevent the count from dropping below `0`.

## Optional hints

- State setter calls schedule a re-render; they do not assign a normal variable.
- Use `setCount((currentCount) => currentCount + 1)` for updates based on the previous value.

## Done when

The buttons update the displayed count immediately and the render cycle can be explained from event to setter to re-render.
