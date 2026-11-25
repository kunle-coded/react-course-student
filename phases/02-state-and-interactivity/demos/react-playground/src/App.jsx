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
      <h1>Choose Your Travel Destination</h1>
      <h3>{`You have selected: ${destination}`}</h3>
      <br />
      <h4>
        {item.name}: <PackingStatus packed={item.packed} />
      </h4>
      <button onClick={handleToggle}>Toggle pack</button>
      <hr />

      <TripButton tripName="Tokyo" onChoose={handleChoose} />
      <TripButton tripName="Libson" onChoose={handleChoose} />
    </main>
  );
}

export default App;
