import "./App.css";
import AddItemForm from "./components/AddItemForm";
import Header from "./components/Header";
import PackingList from "./components/PackingList";
import Stats from "./components/Stats";
import Utility from "./components/Utility";

function App() {
  // TODO: 1. Create the initial items state in App and pass it to PackingList. Use useState for the source item list
  // TODO: 2. Update arrays immutably with spread syntax, map, filter, in the state updater function
  // TODO: 3. Implement adding new item, sorting, clear list, toggle and delete callbacks in App

  // NOTE: You do not need to edit the JSX in this App component, you only need to pass in props to the imported components where necessary
  // NOTE: You do not need to touch the Header component
  return (
    <main id="app">
      <Header />

      <section className="content">
        <div className="list__card">
          {/* card header */}
          <div className="list__header">
            <AddItemForm />

            <Utility />
          </div>

          {/* list items */}
          <div className="list__items">
            <div className="list__container">
              <PackingList />
            </div>
          </div>

          {/* List stats */}
          <Stats />
        </div>
      </section>
    </main>
  );
}

export default App;
