
import { useState, useEffect } from "react";
import "./CustomizationModal.css";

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

  useEffect(() => {
    if (!item) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [item, onClose]);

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
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="customization-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="close-button"
          onClick={onClose}
          aria-label="Close customization"
        >
          ✕
        </button>

        <div className="customization-header">
          <span className="customization-eyebrow">
            LUX CAFE · PERSONALIZE
          </span>
          <h2>Make It Your Way</h2>
          <p>Customize your favourite and enjoy every bite.</p>
        </div>

        <div className="customization-product">
          <img src={item.image} alt={item.name} />

          <div>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <span className="customization-base-price">
              Starting at ₹{item.price}
            </span>
          </div>
        </div>

        <div className="customization-options">

          {/* SIZE */}
          <section className="customization-section">
            <div className="section-heading">
              <h4>Choose Your Size</h4>
              <span>Required</span>
            </div>

            <div className="size-options">
              {[
                { name: "Regular", extra: 0 },
                { name: "Medium", extra: 20 },
                { name: "Large", extra: 40 },
              ].map((option) => (
                <button
                  key={option.name}
                  type="button"
                  className={`size-option ${
                    size === option.name ? "selected" : ""
                  }`}
                  onClick={() => {
                    setSize(option.name);
                    setError("");
                  }}
                >
                  <strong>{option.name}</strong>
                  <span>
                    {option.extra === 0
                      ? "Standard"
                      : `+₹${option.extra}`}
                  </span>
                </button>
              ))}
            </div>

            {error && <p className="customization-error">{error}</p>}
          </section>

          {/* DRINK OPTIONS */}
          {isDrink && (
            <>
              <section className="customization-section">
                <div className="section-heading">
                  <h4>Milk Preference</h4>
                  <span>Choose one</span>
                </div>

                <div className="customization-select-wrap">
                  <select
                    value={milk}
                    onChange={(e) => setMilk(e.target.value)}
                  >
                    <option value="Regular Milk">Regular Milk</option>
                    <option value="Almond Milk">Almond Milk (+₹20)</option>
                    <option value="Soy Milk">Soy Milk (+₹15)</option>
                  </select>
                </div>
              </section>

              <section className="customization-section">
                <div className="section-heading">
                  <h4>Sugar Level</h4>
                  <span>Choose one</span>
                </div>

                <div className="customization-select-wrap">
                  <select
                    value={sugar}
                    onChange={(e) => setSugar(e.target.value)}
                  >
                    <option value="Normal">Normal</option>
                    <option value="Less Sugar">Less Sugar</option>
                    <option value="No Sugar">No Sugar</option>
                  </select>
                </div>
              </section>
            </>
          )}

          {/* TOPPINGS */}
          {(isDrink || isDessert) && (
            <section className="customization-section">
              <div className="section-heading">
                <h4>Extra Toppings</h4>
                <span>Optional</span>
              </div>

              <div className="customization-select-wrap">
                <select
                  value={topping}
                  onChange={(e) => setTopping(e.target.value)}
                >
                  <option value="None">No Toppings</option>

                  {isDrink && (
                    <>
                      <option value="Chocolate">Chocolate (+₹20)</option>
                      <option value="Whipped Cream">
                        Whipped Cream (+₹25)
                      </option>
                    </>
                  )}

                  {isDessert && (
                    <>
                      <option value="Chocolate Sauce">
                        Chocolate Sauce (+₹20)
                      </option>
                      <option value="Whipped Cream">
                        Whipped Cream (+₹25)
                      </option>
                      <option value="Ice Cream">Ice Cream (+₹40)</option>
                    </>
                  )}
                </select>
              </div>
            </section>
          )}

          {/* FOOD ADD-ONS */}
          {!isDrink && !isDessert && (
            <section className="customization-section">
              <div className="section-heading">
                <h4>Extra Add-ons</h4>
                <span>Optional</span>
              </div>

              <div className="customization-select-wrap">
                <select
                  value={addOn}
                  onChange={(e) => setAddOn(e.target.value)}
                >
                  <option value="None">No Add-ons</option>
                  <option value="Extra Cheese">Extra Cheese (+₹20)</option>
                  <option value="Extra Patty">Extra Patty (+₹50)</option>
                  <option value="French Fries">French Fries (+₹40)</option>
                </select>
              </div>
            </section>
          )}

        </div>

        {/* PRICE AND ADD TO CART */}
        <div className="customization-footer">
          <div className="customization-total">
            <span>Total Price</span>
            <strong>₹{price}</strong>
          </div>

          <button
            className="customization-add-button"
            onClick={handleAddToCart}
          >
            Add to Cart <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
