# Mini-Project — Travel List

Build a small stateful React app for planning which items to take on a trip.

## Goal

Bring events, state, conditional rendering, list rendering, and lifted state together in one application.

## Start a project

From the course root:

```bash
npm create vite@latest phases/02-state-and-interactivity/project-travel-list/app -- --template react
cd phases/02-state-and-interactivity/project-travel-list/app
npm install
npm run dev
```

Open the local address printed by Vite.

## Features

Build a page that can:

- Add a travel item using a form.
- Assign each new item a stable unique ID.
- Render the item list from an array of objects.
- Mark items as packed or unpacked.
- Remove individual items.
- Sort items by description or packing status.
- Show an empty-state message when no items exist.
- Show progress such as `5 of 8 items packed`.
- Clear the complete list after confirming with the user.

## Suggested component structure

- `App` owns the shared `items` state and update callbacks.
- `Logo` or `Header` displays the application title.
- `AddItemForm` collects a description and requests an item addition.
- `PackingList` renders items and sorting controls.
- `Item` renders one travel item and exposes toggle/delete actions.
- `Stats` derives packed and total counts from items.

Use additional components when they improve clarity; this structure is a starting point, not a required file layout.

## Requirements

- Use `useState` for the source item list and any local form state that truly belongs in one component.
- Update arrays immutably with spread syntax, `map`, `filter`, or a state updater function.
- Render repeated items with `map` and use stable unique keys.
- Use callback props to let child components request additions, toggles, and removals.
- Derive sorting output and summary counts instead of storing duplicate state.
- Prevent an empty item description from being added.
- Display a useful message when the list is empty or every item is packed.
- Prevent form submission from reloading the page.

## Suggested implementation flow

1. Add an `AddItemForm` that collects text and calls `onAddItem`.
2. Create the initial `items` state in `App` and pass it to `PackingList`.
3. Render each item and add toggle and delete controls.
4. Implement toggle and delete callbacks in `App`.
5. Add sorting or filtering controls and derive the displayed array.
6. Add the packed-count summary and an empty-state branch.
7. Add a clear-list control and confirm the destructive action.

## Stretch ideas

- Save and restore the list with `localStorage`.
- Add a quantity field.
- Add separate filters for all, packed, and unpacked items.
- Sort without mutating the source state array.
- Add a `select-all` or `mark-all-unpacked` control.

## Done when

- Items can be added, packed/unpacked, and removed.
- The UI is derived from state; no DOM-only state is used.
- Shared state is owned by `App` or another appropriate common parent.
- The empty state and summary remain correct after every update.
- The app runs without React key warnings or console errors.
- A bug can be traced through the event, callback prop, parent setter, re-render, and updated child props.
