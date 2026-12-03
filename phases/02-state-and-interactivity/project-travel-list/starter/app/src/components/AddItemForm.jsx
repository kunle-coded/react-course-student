import ChevronDown from "./icons/ChevronDown";

function AddItemForm() {
  // TODO: 1. AddItemForm takes one prop: the onAddItem callback handler
  // TODO: 2. Handle item addition logic in the in the call function and pass it to form onSubmit event prop
  // TODO: 3. Replace the value of the span with the class name "options__label" with the selected option value

  // NOTE: Leave the input and select elements in the form as uncontrolled inputs, you can get their value from the form inside the onSubmit callback function
  // NOTE: Prevent an empty item description from being added

  return (
    <form className="form">
      <div className="item__count">
        <span className="options__label">1</span>
        <span className="chevron-down">
          <ChevronDown />
        </span>
        <select name="quantity" className="select__options">
          {Array.from({ length: 20 }, (_, idx) => (
            <option value={idx + 1}>{idx + 1}</option>
          ))}
        </select>
      </div>

      <div className="form__input">
        <input
          name="description"
          type="text"
          placeholder="What do you need to pack?"
          className="input__field"
        />
      </div>

      <button type="submit" className="primary__btn">
        Add
      </button>
    </form>
  );
}

export default AddItemForm;
