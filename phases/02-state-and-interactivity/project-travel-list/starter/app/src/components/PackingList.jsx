import Item from "./Item";

function PackingList() {
  // TODO: 1. PackingList component takes 3 props: items,
  // TODO: 2. Conditionally render a different component if the list is empty. The parent element should use the className: packing__list-empty for styling purposes
  // TODO: 3. (Rendering Lists): Replace the hardcoded dummy <Item /> tags inside <PackingList> with the method of rendering list in React, also use proper key props.
  return (
    <ul>
      <Item />
      <Item />
      <Item />
    </ul>
  );
}

export default PackingList;
