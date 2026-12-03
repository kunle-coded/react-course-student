import { useState } from "react";

// function PackingStatus({ packed }) {
//   if (packed) {
//     return <strong>Ready to go</strong>;
//   }

//   return <span>Still packing</span>;
// }

// function TripButton({ tripName, onChoose }) {
//   return <button onClick={() => onChoose(tripName)}>{tripName}</button>;
// }

function ItemList({ items, onToggleItem, onDeleteItem }) {
  if (items.length === 0) {
    return <p>No travel items yet.</p>;
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          <input
            type="checkbox"
            checked={item.packed}
            onChange={() => onToggleItem(item.id)}
          />
          {item.description}
          <button onClick={() => onDeleteItem(item.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

function AddItem({ onAddItem }) {
  function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const description = form.elements.description.value.trim();

    if (!description) return;

    onAddItem({
      id: crypto.randomUUID(),
      description,
      packed: false,
    });

    form.reset();
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="description" type="text" aria-label="Item description" />
      <button type="submit">Add item</button>
    </form>
  );
}

function App() {
  const [items, setItems] = useState([]);

  function addItem(item) {
    // Do something;

    setItems((prevState) => [...prevState, item]);
  }

  function toggleItem(id) {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item,
      ),
    );
  }

  function deleteItem(id) {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id));
  }

  return (
    <main>
      <h1>Your Travel Essentials</h1>
      <hr />

      <AddItem onAddItem={addItem} />

      <br />

      <ItemList
        items={items}
        onToggleItem={toggleItem}
        onDeleteItem={deleteItem}
      />
    </main>
  );
}

export default App;
