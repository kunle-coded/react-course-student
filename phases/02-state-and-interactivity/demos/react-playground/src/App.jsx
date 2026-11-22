import { useState } from "react";

function TripButton({ tripName, onChoose }) {
  return <button onClick={() => onChoose(tripName)}>{tripName}</button>;
}

function App() {
  const [destination, setDestination] = useState("");

  function handleChoose(name) {
    setDestination(name);
    console.log(`Selected: ${name}`);
  }

  return (
    <main>
      <h1>Choose Your Travel Destination</h1>
      <h3>{`You have selected: ${destination}`}</h3>
      <br />
      <hr />

      <TripButton tripName="Tokyo" onChoose={handleChoose} />
      <TripButton tripName="Libson" onChoose={handleChoose} />
    </main>
  );
}

export default App;
