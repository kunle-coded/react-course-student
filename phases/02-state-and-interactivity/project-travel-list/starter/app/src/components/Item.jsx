import Check from "./icons/Check";
import Trash from "./icons/Trash";

function Item() {
  // TODO: 1. Item component should take 3 props: item, onDeleteItem and onToggleItem handler functions
  // TODO: 2. Conditionally add the class name "packed" to the list__item (li) element if the packed property of the item is true
  // TODO: 3. Render check (span) with className check__icon only when the packed property of the item is true
  // TODO: 4. Replace 1 (item quanty) with the item quantity, but leave the "x" and only replace the number
  // TODO: 5. Replace Passport (item description) with the item description
  // TODO: 6. Add event callback (onToggleItem) to the delete button (item__checkbox--btn) such that it toggles the packed property of the specific item in the record
  // TODO: 7. Add event callback (onDeleteItem) to the delete button (delete__item--btn) such that it deletes the specific item from the record

  return (
    <li className="list__item">
      <div className="item__content">
        <button type="button" className="item__checkbox--btn">
          <span className="check__icon">
            <Check />
          </span>
        </button>

        <span className="item__text item__quantity item__packed">1x</span>
        <span className="item__text item__packed">Passport</span>
      </div>
      <button className="delete__item--btn">
        <span className="btn__icon">
          <Trash />
        </span>
      </button>
    </li>
  );
}

export default Item;
