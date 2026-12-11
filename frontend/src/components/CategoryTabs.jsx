const categories = [
  "All",
  "Coffee",
  "Tea",
  "Beverages",
  "Snacks",
  "Desserts",
];

export default function CategoryTabs({
  selectedCategory = "All",
  onCategoryChange = () => {},
}) {
  return (
    <div className="category-tabs">
      {categories.map((category) => (
        <button
          key={category}
          className={
            selectedCategory === category ? "active" : ""
          }
          onClick={() => onCategoryChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
