import { useState, useEffect } from "react";

export default function CustomizationModal({ item, onClose, onAddToCart }) {
  const [size, setSize] = useState("");
  const [milk, setMilk] = useState("Regular Milk");
  const [sugar, setSugar] = useState("Normal");
  const [topping, setTopping] = useState("None");
  const [error, setError] = useState("");

  // Reset options whenever a new food item is selected
  useEffect(() => {
    setSize("");
    setMilk("Regular Milk");
    setSugar("Normal");
    setTopping("None");
    setError("");
  }, [item]);

  if (!item) {
    return null;
  }

  // Calculate total price
  let price = item.price;

  if (size === "Medium") {
    price += 20;
  } else if (size === "Large") {
    price += 40;
  }

  if (milk === "Almond Milk") {
    price += 20;
  } else if (milk === "Soy Milk") {
    price += 15;
  }

  if (topping === "Chocolate") {
    price += 20;
  } else if (topping === "Whipped Cream") {
    price += 25;
  }

  // Add customized item to cart
  const handleAddToCart = () => {
    if (!size) {
      setError("Please select a size before adding to cart.");
      return;
    }

    setError("");

    const order = {
      ...item,
      size,
      milk,
      sugar,
      topping,
      totalPrice: price,
    };

    onAddToCart(order);
  };

  return (
    <div className="modal-overlay">
      <div className="customization-modal">

        <button className="close-button" onClick={onClose}>
          ✕
        </button>

        <h2>Customize Your Order</h2>
        <h3>{item.name}</h3>

        <label>Size: *</label>
        <select
          value={size}
          onChange={(e) => {
            setSize(e.target.value);
            setError("");
          }}
        >
          <option value="">Select Size</option>
          <option value="Regular">Regular</option>
          <option value="Medium">Medium (+₹20)</option>
          <option value="Large">Large (+₹40)</option>
        </select>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <label>Milk:</label>
        <select value={milk} onChange={(e) => setMilk(e.target.value)}>
          <option value="Regular Milk">Regular Milk</option>
          <option value="Almond Milk">Almond Milk (+₹20)</option>
          <option value="Soy Milk">Soy Milk (+₹15)</option>
        </select>

        <label>Sugar:</label>
        <select value={sugar} onChange={(e) => setSugar(e.target.value)}>
          <option value="Normal">Normal</option>
          <option value="Less Sugar">Less Sugar</option>
          <option value="No Sugar">No Sugar</option>
        </select>

        <label>Extra Toppings:</label>
        <select value={topping} onChange={(e) => setTopping(e.target.value)}>
          <option value="None">None</option>
          <option value="Chocolate">Chocolate (+₹20)</option>
          <option value="Whipped Cream">Whipped Cream (+₹25)</option>
        </select>

        <h3>Total Price: ₹{price}</h3>

        <button onClick={handleAddToCart}>
          Add to Cart
        </button>

      </div>
    </div>
  );
}
