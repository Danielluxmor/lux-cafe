
import { useState } from "react";

import SearchBar from "../components/SearchBar";
import CategoryTabs from "../components/CategoryTabs";
import FilterSection from "../components/FilterSection";
import FoodGrid from "../components/FoodGrid";
import CustomizationModal from "../components/CustomizationModal";
import EmptyState from "../components/EmptyState";

import { menuItems } from "../data/menuData";
import useDebounce from "../hooks/useDebounce";

export default function MenuPage({ onAddToCart }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");
  const [foodType, setFoodType] = useState("All");
  const [maxPrice, setMaxPrice] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [selectedItem, setSelectedItem] = useState(null);

  const searchValue = useDebounce(searchTerm, 500);

  let filteredItems = menuItems.filter((item) => {
    const searchMatch = item.name
      .toLowerCase()
      .includes(searchValue.toLowerCase());

    const categoryMatch =
      category === "All" || item.category === category;

    const typeMatch =
      foodType === "All" || item.type === foodType;

    const priceMatch =
      maxPrice === "All" || item.price <= Number(maxPrice);

    return searchMatch && categoryMatch && typeMatch && priceMatch;
  });

  if (sortBy === "price-low") {
    filteredItems.sort((a, b) => a.price - b.price);
  }

  if (sortBy === "price-high") {
    filteredItems.sort((a, b) => b.price - a.price);
  }

  if (sortBy === "popular") {
    filteredItems.sort(
      (a, b) => (b.popularity || 0) - (a.popularity || 0)
    );
  }

  const clearFilters = () => {
    setSearchTerm("");
    setCategory("All");
    setFoodType("All");
    setMaxPrice("All");
    setSortBy("default");
  };

  const handleAddToCart = (item) => {
    onAddToCart(item);
    setSelectedItem(null);
  };

  return (
    <section id="menu" className="menu-page">
      <h1>Our Food Menu</h1>
      <p>Discover delicious food at Lux Cafe</p>

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      <CategoryTabs
        selectedCategory={category}
        onCategoryChange={setCategory}
      />

      <FilterSection
        foodType={foodType}
        onFoodTypeChange={setFoodType}
        maxPrice={maxPrice}
        onMaxPriceChange={setMaxPrice}
        onClearFilters={clearFilters}
      />

      <div className="sort-section">
        <label>Sort By:</label>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="default">Default</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="popular">Popularity</option>
        </select>
      </div>

      {filteredItems.length > 0 ? (
        <FoodGrid
          key={`${searchValue}-${category}-${foodType}-${maxPrice}-${sortBy}`}
          items={filteredItems}
          onCustomize={setSelectedItem}
        />
      ) : (
        <EmptyState />
      )}

      <CustomizationModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onAddToCart={handleAddToCart}
      />
    </section>
  );
}
