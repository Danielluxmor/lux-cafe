
export default function FoodCard({ item, onCustomize, style }) {
  return (
    <div className="food-card" style={style}>
      {/* Food Image */}
      <div className="food-card-image">
        <img
          src={item.image}
          alt={item.name}
        />

        {/* Veg / Non-Veg Badge */}
        <span
          className={`food-badge ${
            item.type === "Veg" ? "veg" : "non-veg"
          }`}
        >
          {item.type}
        </span>

        {/* Availability Badge */}
        {!item.available && (
          <span className="stock-badge">
            Out of Stock
          </span>
        )}
      </div>

      {/* Food Details */}
      <div className="food-card-content">
        <h3>{item.name}</h3>

        <p>{item.description}</p>

        {/* Price and Customize Button */}
        <div className="food-card-bottom">
          <h4>₹{item.price}</h4>

          {item.available ? (
            <button
              onClick={() => onCustomize(item)}
            >
              Customize <span>→</span>
            </button>
          ) : (
            <button disabled>
              Out of Stock
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
