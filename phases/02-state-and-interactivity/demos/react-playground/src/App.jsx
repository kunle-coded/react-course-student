import { useState } from "react";

function App() {
  const [counter, setCounter] = useState(0);
  // const [isClicked, setIsClicked] = useState(false);

  function handleIncrease() {
    setCounter((prevState) => prevState + 1);
  }

  function reset() {
    setCounter(0);
  }

  return (
    <main>
      <h1>{`Counter: ${counter}`}</h1>
      <button onClick={handleIncrease}>Increase</button>

      <button onClick={reset}>Reset</button>
    </main>
  );
}

export default App;
