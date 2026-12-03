import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [counter, setCounter] = useState(0);

  console.log(query);

  useEffect(() => {
    // do side-effect operations

    document.title = query ? `Search: ${query}` : "usePopcorn";
  }, [query]);

  return (
    <main>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <br />
      <h3>{counter}</h3>
      <button onClick={() => setCounter((prevState) => prevState + 1)}>
        Click
      </button>
    </main>
  );
}

export default App;
