import FoodCard from "./FoodCard";

export default function FoodGrid({ items = [], onCustomize = () => {} }) {
  return (
    <div className="food-grid">
      {items.map((item) => (
        <FoodCard
          key={item.id}
          item={item}
          onCustomize={onCustomize}
        />
      ))}
    </div>
  );
}
