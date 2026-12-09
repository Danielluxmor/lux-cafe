export default function CustomizationModal({
  item,
  onClose = () => {},
  onAddToCart = () => {},
}) {
  if (!item) return null;

  return (
    <div className="modal-overlay">
      <div className="customization-modal">
        <button className="close-button" onClick={onClose}>
          ✕
        </button>

        <h2>Customize Your Order</h2>
        <h3>{item.name}</h3>

        <div>
          <label>Size:</label>
          <select>
            <option>Regular</option>
            <option>Medium (+₹20)</option>
            <option>Large (+₹40)</option>
          </select>
        </div>

        <div>
          <label>Milk:</label>
          <select>
            <option>Regular Milk</option>
            <option>Almond Milk (+₹20)</option>
            <option>Soy Milk (+₹15)</option>
          </select>
        </div>

        <div>
          <label>Sugar:</label>
          <select>
            <option>Normal</option>
            <option>Less Sugar</option>
            <option>No Sugar</option>
          </select>
        </div>

        <div>
          <label>Extra Toppings:</label>
          <select>
            <option>None</option>
            <option>Chocolate (+₹20)</option>
            <option>Whipped Cream (+₹25)</option>
          </select>
        </div>

        <h3>Price: ₹{item.price}</h3>

        <button onClick={() => onAddToCart(item)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
