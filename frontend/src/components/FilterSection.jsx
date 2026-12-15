
import "./FilterSection.css";

export default function FilterSection({
  foodType = "All",
  foodTypes = [],
  onFoodTypeChange,

  minPrice,
  maxPrice,
  priceBounds,
  onMinPriceChange,
  onMaxPriceChange,

  availability = "All",
  availabilityOptions = [],
  onAvailabilityChange,

  rating = "All",
  ratingOptions = [],
  onRatingChange,

  sortBy = "default",
  onSortChange,

  onClearFilters,
  resultCount = 0,
  activeFilters = 0,
}) {
  const minLimit = priceBounds.min;
  const maxLimit = priceBounds.max;

  const handleMinChange = (value) => {
    onMinPriceChange(Math.min(Number(value), maxPrice));
  };

  const handleMaxChange = (value) => {
    onMaxPriceChange(Math.max(Number(value), minPrice));
  };

  return (
    <section className="filter-section">
      <div className="filter-heading">
        <div>
          <h3>Filter Menu</h3>
          <span>{resultCount} items found</span>
        </div>

        <button
          className="clear-filter-btn"
          onClick={onClearFilters}
          disabled={activeFilters === 0}
        >
          Clear All {activeFilters > 0 && `(${activeFilters})`}
        </button>
      </div>

      <div className="filter-controls">

        {/* FOOD TYPE - GENERATED FROM MENU DATA */}
        <div className="filter-group">
          <label htmlFor="foodType">Food Type</label>

          <select
            id="foodType"
            value={foodType}
            onChange={(e) => onFoodTypeChange(e.target.value)}
          >
            <option value="All">All Food</option>

            {foodTypes.map((type) => (
              <option key={type} value={type}>
                {type === "Veg" ? "Vegetarian" :
                 type === "Non-Veg" ? "Non-Vegetarian" : type}
              </option>
            ))}
          </select>
        </div>

        {/* AVAILABILITY - GENERATED FROM MENU DATA */}
        <div className="filter-group">
          <label htmlFor="availability">Availability</label>

          <select
            id="availability"
            value={availability}
            onChange={(e) => onAvailabilityChange(e.target.value)}
          >
            <option value="All">All Items</option>

            {availabilityOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* RATING - GENERATED FROM AVAILABLE RATINGS */}
        {ratingOptions.length > 0 && (
          <div className="filter-group">
            <label htmlFor="rating">Customer Rating</label>

            <select
              id="rating"
              value={rating}
              onChange={(e) => onRatingChange(e.target.value)}
            >
              <option value="All">All Ratings</option>

              {ratingOptions.map((value) => (
                <option key={value} value={String(value)}>
                  {value}+ Stars
                </option>
              ))}
            </select>
          </div>
        )}

        {/* SORTING - FIXED ACTIONS */}
        <div className="filter-group">
          <label htmlFor="sortBy">Sort By</label>

          <select
            id="sortBy"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="default">Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="popular">Most Popular</option>
            <option value="name-asc">Name: A to Z</option>
            <option value="name-desc">Name: Z to A</option>
          </select>
        </div>

      </div>

      {/* DYNAMIC PRICE RANGE */}
      <div className="price-filter">
        <div className="price-heading">
          <label>Price Range</label>
          <span>₹{minPrice} – ₹{maxPrice}</span>
        </div>

        <div className="price-sliders">
          <div className="price-slider-item">
            <label htmlFor="minPrice">Minimum Price</label>

            <input
              id="minPrice"
              type="range"
              min={minLimit}
              max={maxLimit}
              step="5"
              value={minPrice}
              onChange={(e) => handleMinChange(e.target.value)}
              disabled={minLimit === maxLimit}
            />
          </div>

          <div className="price-slider-item">
            <label htmlFor="maxPrice">Maximum Price</label>

            <input
              id="maxPrice"
              type="range"
              min={minLimit}
              max={maxLimit}
              step="5"
              value={maxPrice}
              onChange={(e) => handleMaxChange(e.target.value)}
              disabled={minLimit === maxLimit}
            />
          </div>
        </div>

        <div className="price-limits">
          <span>₹{minLimit}</span>
          <span>₹{maxLimit}</span>
        </div>
      </div>
    </section>
  );
}
