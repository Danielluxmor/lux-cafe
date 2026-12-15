
import "./CategoryTabs.css";

const categories = [
  {
    name: "All",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400",
  },
  {
    name: "Coffee",
    image:
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=400",
  },
  {
    name: "Tea",
    image:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400",
  },
  {
    name: "Beverages",
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400",
  },
  {
    name: "Snacks",
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400",
  },
  {
    name: "Desserts",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
  },
];

export default function CategoryTabs({
  selectedCategory = "All",
  onCategoryChange = () => {},
}) {
  return (
    <div className="category-tabs">
      {categories.map((category) => (
        <button
          type="button"
          key={category.name}
          className={`category-card ${
            selectedCategory === category.name ? "active" : ""
          }`}
          onClick={() => onCategoryChange(category.name)}
        >
          <div className="category-card-image">
            <img src={category.image} alt={category.name} />
          </div>

          <span>{category.name}</span>
        </button>
      ))}
    </div>
  );
}
