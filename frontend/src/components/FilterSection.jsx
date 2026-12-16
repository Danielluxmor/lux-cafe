import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import SearchBar from "./SearchBar";
import "./FilterSection.css";

const SORT_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "popular", label: "Most Popular" },
  { value: "name-asc", label: "Name: A to Z" },
  { value: "name-desc", label: "Name: Z to A" },
];

const foodTypeLabel = (type) =>
  type === "Veg"
    ? "Vegetarian"
    : type === "Non-Veg"
    ? "Non-Vegetarian"
    : type;

export default function FilterSection({
  searchTerm = "",
  onSearchChange = () => {},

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

  const [open, setOpen] = useState(false);

  // Draft values - changed inside the drawer, applied only on "Apply Filters"
  const [draft, setDraft] = useState({
    foodType,
    availability,
    rating,
    sortBy,
    minPrice,
    maxPrice,
  });

  const minChanged = minPrice !== minLimit;
  const maxChanged = maxPrice !== maxLimit;

  // Filters that live inside the drawer (shown as red badge on the icon)
  const appliedFilters = [
    foodType !== "All" && {
      key: "foodType",
      label: foodTypeLabel(foodType),
      remove: () => onFoodTypeChange("All"),
    },
    availability !== "All" && {
      key: "availability",
      label: availability,
      remove: () => onAvailabilityChange("All"),
    },
    rating !== "All" && {
      key: "rating",
      label: `${rating}+ Stars`,
      remove: () => onRatingChange("All"),
    },
    (minChanged || maxChanged) && {
      key: "price",
      label:
        minChanged && maxChanged
          ? `₹${minPrice} – ₹${maxPrice}`
          : minChanged
          ? `From ₹${minPrice}`
          : `Up to ₹${maxPrice}`,
      remove: () => {
        onMinPriceChange(minLimit);
        onMaxPriceChange(maxLimit);
      },
    },
    sortBy !== "default" && {
      key: "sort",
      label:
        SORT_OPTIONS.find((option) => option.value === sortBy)?.label ||
        sortBy,
      remove: () => onSortChange("default"),
    },
  ].filter(Boolean);

  const openDrawer = () => {
    setDraft({
      foodType,
      availability,
      rating,
      sortBy,
      // empty box = no limit
      minPrice: minChanged ? String(minPrice) : "",
      maxPrice: maxChanged ? String(maxPrice) : "",
    });
    setOpen(true);
  };

  const closeDrawer = () => setOpen(false);

  const updateDraft = (key, value) =>
    setDraft((previous) => ({ ...previous, [key]: value }));

  const applyFilters = () => {
    // empty box -> no limit (falls back to the lowest / highest menu price)
    let low =
      draft.minPrice === "" ? minLimit : Math.max(Number(draft.minPrice), 0);
    let high =
      draft.maxPrice === "" ? maxLimit : Math.max(Number(draft.maxPrice), 0);

    // if the customer types min bigger than max, swap them
    if (low > high) [low, high] = [high, low];

    onFoodTypeChange(draft.foodType);
    onAvailabilityChange(draft.availability);
    onRatingChange(draft.rating);
    onSortChange(draft.sortBy);
    onMinPriceChange(low);
    onMaxPriceChange(high);
    closeDrawer();
  };

  const clearAll = () => {
    onClearFilters();
    closeDrawer();
  };

  // Close drawer with Escape and stop the page behind from scrolling
  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const filterButton = (
    <button
      type="button"
      className="filter-trigger"
      onClick={openDrawer}
      aria-label={
        appliedFilters.length > 0
          ? `Open filters, ${appliedFilters.length} active`
          : "Open filters"
      }
      aria-haspopup="dialog"
    >
      <Menu size={20} />

      {appliedFilters.length > 0 && (
        <span className="filter-badge">{appliedFilters.length}</span>
      )}
    </button>
  );

  return (
    <section className="menu-toolbar">
      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={onSearchChange}
        actions={filterButton}
      />

      <div className="toolbar-info">
        <span className="result-count">{resultCount} items found</span>

        {appliedFilters.length > 0 && (
          <div className="active-chips">
            {appliedFilters.map((filter) => (
              <button
                type="button"
                key={filter.key}
                className="active-chip"
                onClick={filter.remove}
                aria-label={`Remove filter ${filter.label}`}
              >
                {filter.label} <X size={13} />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* FILTER DRAWER (right side) */}
      {open && (
        <div className="filter-overlay" onClick={closeDrawer}>
          <aside
            className="filter-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Filter menu"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="drawer-header">
              <div>
                <h3>Filter Menu</h3>
                <span>{resultCount} items found</span>
              </div>

              <button
                type="button"
                className="drawer-close"
                onClick={closeDrawer}
                aria-label="Close filters"
              >
                <X size={20} />
              </button>
            </div>

            <div className="drawer-body">
              {/* FOOD TYPE - GENERATED FROM MENU DATA */}
              <div className="drawer-group">
                <h4>Food Type</h4>

                <div className="option-chips">
                  {["All", ...foodTypes].map((type) => (
                    <button
                      type="button"
                      key={type}
                      className={`option-chip ${
                        draft.foodType === type ? "selected" : ""
                      }`}
                      aria-pressed={draft.foodType === type}
                      onClick={() => updateDraft("foodType", type)}
                    >
                      {type === "All" ? "All Food" : foodTypeLabel(type)}
                    </button>
                  ))}
                </div>
              </div>

              {/* AVAILABILITY - GENERATED FROM MENU DATA */}
              <div className="drawer-group">
                <h4>Availability</h4>

                <div className="option-chips">
                  <button
                    type="button"
                    className={`option-chip ${
                      draft.availability === "All" ? "selected" : ""
                    }`}
                    aria-pressed={draft.availability === "All"}
                    onClick={() => updateDraft("availability", "All")}
                  >
                    All Items
                  </button>

                  {availabilityOptions.map((option) => (
                    <button
                      type="button"
                      key={option.value}
                      className={`option-chip ${
                        draft.availability === option.value ? "selected" : ""
                      }`}
                      aria-pressed={draft.availability === option.value}
                      onClick={() =>
                        updateDraft("availability", option.value)
                      }
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* RATING - GENERATED FROM AVAILABLE RATINGS */}
              {ratingOptions.length > 0 && (
                <div className="drawer-group">
                  <h4>Customer Rating</h4>

                  <div className="option-chips">
                    <button
                      type="button"
                      className={`option-chip ${
                        draft.rating === "All" ? "selected" : ""
                      }`}
                      aria-pressed={draft.rating === "All"}
                      onClick={() => updateDraft("rating", "All")}
                    >
                      All Ratings
                    </button>

                    {ratingOptions.map((value) => (
                      <button
                        type="button"
                        key={value}
                        className={`option-chip ${
                          draft.rating === String(value) ? "selected" : ""
                        }`}
                        aria-pressed={draft.rating === String(value)}
                        onClick={() => updateDraft("rating", String(value))}
                      >
                        {value}+ Stars
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* PRICE RANGE - only Minimum and Maximum (empty = no limit) */}
              <div className="drawer-group">
                <h4>Price Range</h4>

                <div className="price-inputs">
                  <div className="price-input-item">
                    <label htmlFor="minPrice">Minimum</label>

                    <div className="price-input-box">
                      <span>₹</span>
                      <input
                        id="minPrice"
                        type="number"
                        inputMode="numeric"
                        min="0"
                        placeholder="Min"
                        value={draft.minPrice}
                        onChange={(e) =>
                          updateDraft("minPrice", e.target.value)
                        }
                      />
                    </div>
                  </div>

                  <span className="price-dash">–</span>

                  <div className="price-input-item">
                    <label htmlFor="maxPrice">Maximum</label>

                    <div className="price-input-box">
                      <span>₹</span>
                      <input
                        id="maxPrice"
                        type="number"
                        inputMode="numeric"
                        min="0"
                        placeholder="Max"
                        value={draft.maxPrice}
                        onChange={(e) =>
                          updateDraft("maxPrice", e.target.value)
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* SORTING - FIXED ACTIONS */}
              <div className="drawer-group">
                <h4>Sort By</h4>

                <div className="option-chips">
                  {SORT_OPTIONS.map((option) => (
                    <button
                      type="button"
                      key={option.value}
                      className={`option-chip ${
                        draft.sortBy === option.value ? "selected" : ""
                      }`}
                      aria-pressed={draft.sortBy === option.value}
                      onClick={() => updateDraft("sortBy", option.value)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="drawer-footer">
              <button
                type="button"
                className="clear-filter-btn"
                onClick={clearAll}
                disabled={activeFilters === 0}
              >
                Clear All {activeFilters > 0 && `(${activeFilters})`}
              </button>

              <button
                type="button"
                className="apply-filter-btn"
                onClick={applyFilters}
              >
                Apply Filters
              </button>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}