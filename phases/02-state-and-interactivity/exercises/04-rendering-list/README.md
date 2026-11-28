# Exercise 4 — Rendering Lists and Keys

Practice rendering arrays as components and updating list items immutably.

## Goal

Create an editable packing list from an array of item objects.

## Where to work

Continue in `src/App.jsx` in the Phase 2 React playground.

## Task

Start with an array of travel items, each containing a unique `id`, `description`, and `packed` boolean. Render the items as a list.

## Requirements

- Store the array in state with `useState`.
- Render it with `items.map(...)`.
- Pass the item object to a reusable `Item` component.
- Use `item.id` as the React `key`.
- Add a packed checkbox or button to each item.
- Add a remove button to each item.
- Toggle items with `map` and remove items with `filter`; replace array objects rather than mutating state.
- Keep item IDs stable while items are reordered or updated.

## Optional hints

- A checkbox can call `onToggle(item.id)` from an `onChange` handler.
- Creating a new object with `{ ...item, packed: !item.packed }` changes only the item being updated.

## Done when

The list renders from state, duplicate keys are not reported, and toggling or removing an item updates the correct stable item.
