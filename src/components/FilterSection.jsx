export default function FilterSection({
  foodType = "All",
  onFoodTypeChange = () => {},
  maxPrice = "All",
  onMaxPriceChange = () => {},
  onClearFilters = () => {},
}) {
  return (
    <div className="filter-section">
      <div>
        <label>Food Type:</label>
        <select
          value={foodType}
          onChange={(e) => onFoodTypeChange(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Veg">Veg</option>
          <option value="Non-Veg">Non-Veg</option>
        </select>
      </div>

      <div>
        <label>Price Range:</label>
        <select
          value={maxPrice}
          onChange={(e) => onMaxPriceChange(e.target.value)}
        >
          <option value="All">All Prices</option>
          <option value="100">Under ₹100</option>
          <option value="200">Under ₹200</option>
          <option value="300">Under ₹300</option>
        </select>
      </div>

      <button onClick={onClearFilters}>
        Clear Filters
      </button>
    </div>
  );
}
