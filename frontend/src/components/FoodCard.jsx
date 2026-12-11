export default function FoodCard({ item, onCustomize }) {
  return (
    <div className="food-card">
      <img
        src={item.image}
        alt={item.name}
      />

      <div className="food-card-content">
        <span className={item.type === "Veg" ? "veg" : "non-veg"}>
          {item.type}
        </span>

        <h3>{item.name}</h3>

        <p>{item.description}</p>

        <h4>₹{item.price}</h4>

        {item.available ? (
          <button onClick={() => onCustomize(item)}>
            Customize
          </button>
        ) : (
          <button disabled>Out of Stock</button>
        )}
      </div>
    </div>
  );
}
