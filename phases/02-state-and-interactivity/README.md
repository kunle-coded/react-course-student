# Phase 2 — State and Interactivity

Learn how React components respond to user actions and keep UI data synchronized. The lessons introduce events, state, conditional rendering, list rendering, and lifting state to shared parents.

## Learning outcomes

By the end of this phase, you should be able to:

- Connect handlers to React events and explain how browser events are passed to components.
- Add state with `useState` and update the UI by replacing values instead of mutating state.
- Render different UI with JavaScript conditions and explain why state should drive those decisions.
- Render lists of components with `map`, keys, and stable item identity.
- Identify the closest shared parent for state and lift state and callbacks between components.
- Build the Travel List project as a small stateful React application.

## Suggested sequence

1. Handling events
2. Adding state with `useState`
3. Conditional rendering
4. Rendering lists and keys
5. Lifting state up

Work through the lesson guides in that order. Use the Phase 2 React playground for live demos and practice code rather than writing app code in lesson folders.

| Lesson                                                              | Main topic                             | Practice focus                              |
| ------------------------------------------------------------------- | -------------------------------------- | ------------------------------------------- |
| [01 — Handling Events](./lessons/01-handling-events.md)             | Synthetic events and handler functions | Buttons, click handlers, and callback props |
| [02 — Adding State with useState](./lessons/02-usestate.md)         | Component memory and re-rendering      | Counters and item state                     |
| [03 — Conditional Rendering](./lessons/03-conditional-rendering.md) | Conditions that control UI             | Empty, sold-out, and loading-like states    |
| [04 — Rendering Lists and Keys](./lessons/04-rendering-lists.md)    | Mapping data into components           | Stable keys and list updates                |
| [05 — Lifting State Up](./lessons/05-lifting-state-up.md)           | Sharing state between components       | Parent-owned state and callback props       |

Work through the matching exercises after each related lesson:

| After learning about         | Practice                                                                             |
| ---------------------------- | ------------------------------------------------------------------------------------ |
| Handling events              | [Exercise 1 — Event Handlers](./exercises/01-event-handlers/README.md)               |
| Adding state with `useState` | [Exercise 2 — State Counter](./exercises/02-usestate-counter/README.md)              |
| Conditional rendering        | [Exercise 3 — Conditional Rendering](./exercises/03-conditional-rendering/README.md) |
| Rendering lists and keys     | [Exercise 4 — Rendering Lists and Keys](./exercises/04-rendering-lists/README.md)    |
| Lifting state up             | [Exercise 5 — Lifting State Up](./exercises/05-lifting-state-up/README.md)           |

## Set up your practice app

Create a React playground in this phase's `demos` folder:

```bash
npm create vite@latest phases/02-state-and-interactivity/demos/react-playground -- --template react
cd phases/02-state-and-interactivity/demos/react-playground
npm install
npm run dev
```

Open the local address printed by Vite and keep one small practice app running as you progress through the lessons.

## Mini-project: Travel List

Bring the phase concepts together in the [Travel List project](./project-travel-list/README.md). Build an app that lets the student add items, mark items as packed, sort or filter the list, and clear completed items.

The project should include:

- A stateful form or controls for new items.
- A list rendered from an array of item objects.
- Unique, stable keys for each item.
- Conditional UI for empty and complete states.
- State owned by the closest shared parent.
- Callback props that let child components request updates.

## Phase completion check

Before moving on, make sure you can explain why state updates cause a re-render, why state values should be replaced rather than mutated, and how a child requests a state update without owning the shared state. The Travel List should allow items to be added and updated while the UI stays derived from state.

Continue to [Phase 3 — Effects and Data Fetching](../03-effects-and-data-fetching/README.md) when you are ready to synchronize React with external systems.
