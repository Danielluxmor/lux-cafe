import "./FoodCard.css";

function FoodCard({ item, onCustomize, style }) {
  const hasRating = item.rating != null && item.reviews > 0;

  return (
    <div className="food-card" style={style}>
      {/* Food Image */}
      <div className="food-card-image">
        <img src={item.image} alt={item.name} />

        {!item.available && (
          <span className="stock-badge">Out of Stock</span>
        )}
      </div>

      {/* Food Details */}
      <div className="food-card-content">

        {/* Food Name */}
        <div className="food-name-row">
          <h3>{item.name}</h3>
        </div>

        {/* Veg / Non-Veg + Availability */}
        <div className="food-badges">
          <span
            className={`food-type-indicator ${
              item.type === "Veg"
                ? "veg-indicator"
                : "nonveg-indicator"
            }`}
            title={item.type}
          >
            <span className="food-type-dot"></span>
            {item.type}
          </span>

          <span
            className={`food-availability ${
              item.available ? "available" : "unavailable"
            }`}
          >
            <span className="food-availability-dot"></span>
            {item.available ? "Available" : "Out of Stock"}
          </span>
        </div>

        {/* Food Rating */}
        <div className="food-rating">
          {hasRating ? (
            <>
              <span className="rating-stars">
                {"★".repeat(Math.floor(item.rating))}
                {"☆".repeat(5 - Math.floor(item.rating))}
              </span>

              <span className="rating-value">
                {item.rating.toFixed(1)}
              </span>

              <span className="rating-reviews">
                ({item.reviews} ratings)
              </span>
            </>
          ) : (
            <span className="no-rating">
              Be the first to rate!
            </span>
          )}
        </div>

        {/* Food Description */}
        <p>{item.description}</p>

        {/* Price and Customize Button */}
        <div className="food-card-bottom">
          <h4>₹{item.price}</h4>

          {item.available ? (
            <button onClick={() => onCustomize(item)}>
              Customize <span>→</span>
            </button>
          ) : (
            <button disabled>Out of Stock</button>
          )}
        </div>

      </div>
    </div>
  );
}

export default FoodCard;