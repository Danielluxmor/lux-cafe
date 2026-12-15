
import FoodCard from "./FoodCard";

export default function FoodGrid({ items = [], onCustomize = () => {} }) {
  return (
    <div className="food-grid">
      {items.map((item, index) => (
        <FoodCard
          key={item.id}
          item={item}
          onCustomize={onCustomize}
          style={{ "--card-index": index }}
        />
      ))}
    </div>
  );
}
