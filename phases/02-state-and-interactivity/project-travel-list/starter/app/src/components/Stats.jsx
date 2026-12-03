function Stats() {
  // TODO: 1. Stats component should take 1 props: items
  // TODO: 2. Compute the total items, packed items, and percentage dynamically from the items (derived state).
  // TODO: 3. Replace 3 (Total items) with the total items value
  // TODO: 4. Replace 1 (Packed) with the packed items value
  // TODO: 5. Replace 33 (Progress) with the percentage value, but leave the "%" and only replace the number

  return (
    <div className="footer__stats">
      <div className="stat__item">
        <span className="stat__label">Total items</span>
        <span className="stat__value">3</span>
      </div>
      <div className="stat__item">
        <span className="stat__label">Packed</span>
        <span className="stat__value">1</span>
      </div>
      <div className="stat__item">
        <span className="stat__label">Progress</span>
        <span className="stat__value">33%</span>
      </div>
    </div>
  );
}

export default Stats;
