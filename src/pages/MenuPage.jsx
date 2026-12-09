import { useState } from "react";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import CategoryTabs from "../components/CategoryTabs";
import FilterSection from "../components/FilterSection";
import FoodGrid from "../components/FoodGrid";
import CustomizationModal from "../components/CustomizationModal";
import EmptyState from "../components/EmptyState";

import { menuItems } from "../data/menuData";

export default function MenuPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [foodType, setFoodType] = useState("All");
  const [maxPrice, setMaxPrice] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);
  const [sortBy, setSortBy] = useState("default");

  // Filter food items
  const filteredItems = menuItems.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      item.category === selectedCategory;

    const matchesFoodType =
      foodType === "All" || item.type === foodType;

    const matchesPrice =
      maxPrice === "All" || item.price <= Number(maxPrice);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesFoodType &&
      matchesPrice
    );
  });

  // Sort food items
  const sortedItems = [...filteredItems];

  if (sortBy === "price-low") {
    sortedItems.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    sortedItems.sort((a, b) => b.price - a.price);
  } else if (sortBy === "popular") {
    sortedItems.sort(
      (a, b) => (b.popularity || 0) - (a.popularity || 0)
    );
  }

  // Clear all filters
  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
    setFoodType("All");
    setMaxPrice("All");
    setSortBy("default");
  };

  // Add item to cart
  const handleAddToCart = (item) => {
    alert(item.name + " added to cart!");
    setSelectedItem(null);
  };

  return (
    <>
      <Header />

      <main className="menu-page">
        <h1>Our Food Menu</h1>
        <p>Discover delicious food at Lux Cafe</p>

        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        <CategoryTabs
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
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

        {sortedItems.length > 0 ? (
          <FoodGrid
            items={sortedItems}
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
      </main>
    </>
  );
}
