import ChevronDown from "./icons/ChevronDown";

function Utility() {
  return (
    <div className="utility">
      <div className="sort">
        <span className="sort__label">Sort by</span>
        <div className="sort__options">
          <span className="options__label">Input order</span>
          <span className="chevron-down">
            <ChevronDown />
          </span>
          <select
            name="items-sort"
            className="select__options"
            aria-label="Sort options"
          >
            <option value="input">Input order</option>
            <option value="description">Description</option>
            <option value="packed">Packed status</option>
          </select>
        </div>
      </div>
      <button className="clear__btn">Clear list</button>
    </div>
  );
}

export default Utility;
