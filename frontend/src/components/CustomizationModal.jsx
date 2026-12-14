
import { useState, useEffect } from "react";

export default function CustomizationModal({ item, onClose, onAddToCart }) {
  const [size, setSize] = useState("");
  const [milk, setMilk] = useState("Regular Milk");
  const [sugar, setSugar] = useState("Normal");
  const [topping, setTopping] = useState("None");
  const [addOn, setAddOn] = useState("None");
  const [error, setError] = useState("");

  useEffect(() => {
    setSize("");
    setMilk("Regular Milk");
    setSugar("Normal");
    setTopping("None");
    setAddOn("None");
    setError("");
  }, [item]);

  if (!item) return null;

  const isDrink = ["Coffee", "Tea", "Beverages"].includes(item.category);
  const isDessert = item.category === "Desserts";

  let price = item.price;

  if (size === "Medium") price += 20;
  if (size === "Large") price += 40;

  if (isDrink && milk === "Almond Milk") price += 20;
  if (isDrink && milk === "Soy Milk") price += 15;

  if (isDrink && topping === "Chocolate") price += 20;
  if (isDrink && topping === "Whipped Cream") price += 25;

  if (isDessert && topping === "Chocolate Sauce") price += 20;
  if (isDessert && topping === "Whipped Cream") price += 25;
  if (isDessert && topping === "Ice Cream") price += 40;

  if (!isDrink && !isDessert && addOn === "Extra Cheese") price += 20;
  if (!isDrink && !isDessert && addOn === "Extra Patty") price += 50;
  if (!isDrink && !isDessert && addOn === "French Fries") price += 40;

  const handleAddToCart = () => {
    if (!size) {
      setError("Please select a size before adding to cart.");
      return;
    }

    const order = {
      ...item,
      size,
      ...(isDrink && { milk, sugar }),
      ...((isDrink || isDessert) && { topping }),
      ...(!isDrink && !isDessert && { addOn }),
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
        <select value={size} onChange={(e) => {
          setSize(e.target.value);
          setError("");
        }}>
          <option value="">Select Size</option>
          <option value="Regular">Regular</option>
          <option value="Medium">Medium (+₹20)</option>
          <option value="Large">Large (+₹40)</option>
        </select>

        {isDrink && (
          <>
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
          </>
        )}

        {isDessert && (
          <>
            <label>Extra Toppings:</label>
            <select value={topping} onChange={(e) => setTopping(e.target.value)}>
              <option value="None">None</option>
              <option value="Chocolate Sauce">Chocolate Sauce (+₹20)</option>
              <option value="Whipped Cream">Whipped Cream (+₹25)</option>
              <option value="Ice Cream">Ice Cream (+₹40)</option>
            </select>
          </>
        )}

        {!isDrink && !isDessert && (
          <>
            <label>Extra Add-ons:</label>
            <select value={addOn} onChange={(e) => setAddOn(e.target.value)}>
              <option value="None">None</option>
              <option value="Extra Cheese">Extra Cheese (+₹20)</option>
              <option value="Extra Patty">Extra Patty (+₹50)</option>
              <option value="French Fries">French Fries (+₹40)</option>
            </select>
          </>
        )}

        {error && <p style={{ color: "red" }}>{error}</p>}

        <h3>Total Price: ₹{price}</h3>

        <button onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
