import { useState } from "react";

function App() {
  const [item, setItem] = useState({ name: "Socks", packed: false });
  // const [isClicked, setIsClicked] = useState(false);

  // function handleIncrease() {
  //   setCounter((prevState) => prevState + 1);
  // }

  // function reset() {
  //   setCounter(0);
  // }

  function togglePacked() {
    setItem((currentItem) => ({
      ...currentItem,
      packed: !currentItem.packed,
    }));
  }

  return (
    <main>
      <h1>{`${item.name}: ${item.packed}`}</h1>
      <button onClick={togglePacked}>Toggle packed</button>

      {/* <button onClick={reset}>Reset</button> */}
    </main>
  );
}

export default App;
