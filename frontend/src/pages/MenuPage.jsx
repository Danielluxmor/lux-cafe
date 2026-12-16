import "./MenuPage.css";
import { useState, useMemo } from "react";

import CategoryTabs from "../components/CategoryTabs";
import FilterSection from "../components/FilterSection";
import FoodGrid from "../components/FoodGrid";
import CustomizationModal from "../components/CustomizationModal";
import EmptyState from "../components/EmptyState";

import { menuItems } from "../data/menuData";
import useDebounce from "../hooks/useDebounce";

export default function MenuPage({ onAddToCart }) {

  // SEARCH AND CATEGORY
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");

  // FILTER STATES
  const [foodType, setFoodType] = useState("All");
  const [availability, setAvailability] = useState("All");
  const [rating, setRating] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  // DYNAMIC PRICE BOUNDS
  const priceBounds = useMemo(() => {
    const prices = menuItems
      .map((item) => Number(item.price))
      .filter((price) => Number.isFinite(price));

    return {
      min: prices.length ? Math.min(...prices) : 0,
      max: prices.length ? Math.max(...prices) : 0,
    };
  }, []);

  const [minPrice, setMinPrice] = useState(
    () => priceBounds.min
  );

  const [maxPrice, setMaxPrice] = useState(
    () => priceBounds.max
  );

  const [selectedItem, setSelectedItem] = useState(null);

  const searchValue = useDebounce(searchTerm, 500);

  // DYNAMIC FOOD TYPE OPTIONS
  const foodTypes = useMemo(() => {
    return [
      ...new Set(
        menuItems
          .map((item) => item.type)
          .filter(Boolean)
      ),
    ].sort();
  }, []);

  // DYNAMIC AVAILABILITY OPTIONS
  const availabilityOptions = useMemo(() => {
    const options = [];

    const hasAvailableItems = menuItems.some(
      (item) => item.available === true
    );

    const hasSoldOutItems = menuItems.some(
      (item) => item.available === false
    );

    if (hasAvailableItems) {
      options.push({
        value: "Available",
        label: "Available",
      });
    }

    if (hasSoldOutItems) {
      options.push({
        value: "Sold Out",
        label: "Sold Out",
      });
    }

    return options;
  }, []);

  // DYNAMIC RATING OPTIONS
  const ratingOptions = useMemo(() => {
    const ratings = menuItems
      .map((item) => Number(item.rating))
      .filter((value) => Number.isFinite(value));

    // Only show rating thresholds supported by the data.
    return [4, 4.5].filter((threshold) =>
      ratings.some((value) => value >= threshold)
    );
  }, []);

  // FILTER AND SORT
  const filteredItems = useMemo(() => {

    let result = menuItems.filter((item) => {

      const searchMatch =
        item.name.toLowerCase().includes(searchValue.toLowerCase()) ||
        item.description.toLowerCase().includes(searchValue.toLowerCase());

      const categoryMatch =
        category === "All" || item.category === category;

      const typeMatch =
        foodType === "All" || item.type === foodType;

      const priceMatch =
        Number(item.price) >= minPrice &&
        Number(item.price) <= maxPrice;

      const availabilityMatch =
        availability === "All" ||
        (availability === "Available" && item.available === true) ||
        (availability === "Sold Out" && item.available === false);

      const ratingMatch =
        rating === "All" ||
        (
          item.rating !== null &&
          Number.isFinite(Number(item.rating)) &&
          Number(item.rating) >= Number(rating)
        );

      return (
        searchMatch &&
        categoryMatch &&
        typeMatch &&
        priceMatch &&
        availabilityMatch &&
        ratingMatch
      );
    });

    // SORTING
    switch (sortBy) {

      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;

      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;

      case "popular":
        result.sort(
          (a, b) => (b.popularity || 0) - (a.popularity || 0)
        );
        break;

      case "name-asc":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;

      case "name-desc":
        result.sort((a, b) => b.name.localeCompare(a.name));
        break;

      default:
        break;
    }

    return result;

  }, [
    searchValue,
    category,
    foodType,
    minPrice,
    maxPrice,
    availability,
    rating,
    sortBy,
  ]);

  // ACTIVE FILTER COUNT
  const activeFilters = [
    foodType !== "All",
    minPrice !== priceBounds.min || maxPrice !== priceBounds.max,
    availability !== "All",
    rating !== "All",
    sortBy !== "default",
    category !== "All",
    searchTerm.trim() !== "",
  ].filter(Boolean).length;

  // CLEAR ALL FILTERS
  const clearFilters = () => {
    setSearchTerm("");
    setCategory("All");
    setFoodType("All");
    setMinPrice(priceBounds.min);
    setMaxPrice(priceBounds.max);
    setAvailability("All");
    setRating("All");
    setSortBy("default");
  };

  // ADD TO CART
  const handleAddToCart = (item) => {
    onAddToCart(item);
    setSelectedItem(null);
  };

  return (
    <section id="menu" className="menu-page">

      <h1>Our Food Menu</h1>
      <p>Discover delicious food at Lux Cafe</p>

      {/* SEARCH BAR + FILTER BUTTON (white panel) */}
      <FilterSection
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}

        foodType={foodType}
        foodTypes={foodTypes}
        onFoodTypeChange={setFoodType}

        minPrice={minPrice}
        maxPrice={maxPrice}
        priceBounds={priceBounds}
        onMinPriceChange={setMinPrice}
        onMaxPriceChange={setMaxPrice}

        availability={availability}
        availabilityOptions={availabilityOptions}
        onAvailabilityChange={setAvailability}

        rating={rating}
        ratingOptions={ratingOptions}
        onRatingChange={setRating}

        sortBy={sortBy}
        onSortChange={setSortBy}

        onClearFilters={clearFilters}
        resultCount={filteredItems.length}
        activeFilters={activeFilters}
      />

      {/* CATEGORY CIRCLES (below the panel) */}
      <CategoryTabs
        selectedCategory={category}
        onCategoryChange={setCategory}
      />

      {/* FOOD RESULTS */}
      {filteredItems.length > 0 ? (
        <FoodGrid
          key={`${searchValue}-${category}-${foodType}-${minPrice}-${maxPrice}-${availability}-${rating}-${sortBy}`}
          items={filteredItems}
          onCustomize={setSelectedItem}
        />
      ) : (
        <EmptyState />
      )}

      {/* CUSTOMIZATION MODAL */}
      <CustomizationModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onAddToCart={handleAddToCart}
      />

    </section>
  );
}