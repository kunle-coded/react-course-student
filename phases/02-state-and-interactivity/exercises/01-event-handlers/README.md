# Exercise 1 — Event Handlers

Practice attaching React event handlers and passing behavior from a parent to a child.

## Goal

Build a small set of trip controls that respond to button clicks.

## Where to work

Use the React project in the [Phase 2 demos folder](../../demos/). In `src/App.jsx`, replace the starter content with this exercise. If needed, follow the phase setup instructions to create `react-playground`.

## Task

Create a `TripControls` component with back and forward buttons. The parent should decide what happens when each button is clicked.

## Requirements

- Add `onClick` handlers to both buttons.
- Use a named handler for at least one button.
- Use an inline arrow function for at least one button.
- Pass a callback prop from `App` to `TripControls`.
- Pass a different string argument for back and forward.
- Log or display the selected direction in `App`.
- Do not call an event handler with `()` inside its JSX `onClick` prop.

## Optional hints

- An inline arrow function can delay the call: `onClick={() => onChoose("forward")}`.
- Pass the event handling behavior into the child; keep the selected direction in `App`.

## Done when

Both buttons respond, each button requests a different value, and you can explain the difference between passing `handleClick` and calling `handleClick()` during render.
