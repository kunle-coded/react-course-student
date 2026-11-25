import { useState } from "react";

function Item({ name, packed }) {
  return (
    <li>
      <span>
        {packed ? "✅" : ""} {name}
      </span>
      {packed && <small> Packed</small>}
    </li>
  );
}

function ItemList({ items }) {
  if (items.length === 0) {
    return <p>No travel items yet.</p>;
  }

  return (
    <ul>
      {items.map((item, indx) => (
        <Item key={indx} name={item.name} packed={item.packed} />
      ))}
    </ul>
  );
}

function PackingStatus({ packed }) {
  if (packed) {
    return <strong>Ready to go</strong>;
  }

  return <span>Still packing</span>;
}

function TripButton({ tripName, onChoose }) {
  return <button onClick={() => onChoose(tripName)}>{tripName}</button>;
}

function App() {
  const [destination, setDestination] = useState("");
  const [item, setItem] = useState({ name: "Socks", packed: false });

  const items = [
    { id: 0, name: "Socks", packed: false },
    { id: 1, name: "Towel", packed: true },
    { id: 2, name: "Toiletries", packed: true },
  ];

  function handleChoose(name) {
    setDestination(name);
    console.log(`Selected: ${name}`);
  }

  function handleToggle() {
    setItem((currentitem) => ({
      ...currentitem,
      packed: !currentitem.packed,
    }));
  }

  return (
    <main>
      <h1>Your Travel Essentials</h1>
      {/* <h3>{`You have selected: ${destination}`}</h3>
      <br />
      <h4>
        {item.name}: <PackingStatus packed={item.packed} />
      </h4>
      <button onClick={handleToggle}>Toggle pack</button> */}
      <hr />

      <ItemList items={items} />

      <TripButton tripName="Tokyo" onChoose={handleChoose} />
      <TripButton tripName="Libson" onChoose={handleChoose} />
    </main>
  );
}

export default App;
