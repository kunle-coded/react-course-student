import Header from "./components/Header";
import Menu from "./components/Menu";
import pizzas from "./data/pizzas";

import "./App.css";

function App() {
  return (
    <main>
      <Header />
      <hr />
      <Menu pizzas={pizzas} />
    </main>
  );
}

export default App;
