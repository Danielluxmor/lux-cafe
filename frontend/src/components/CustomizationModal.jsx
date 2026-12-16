import { useState, useEffect } from "react";
import { X, ArrowRight } from "lucide-react";

import "./CustomizationModal.css";

const SIZE_OPTIONS = [
  { name: "Regular", extra: 0 },
  { name: "Medium", extra: 20 },
  { name: "Large", extra: 40 },
];

const MILK_OPTIONS = [
  { name: "Regular Milk", label: "Regular", extra: 0 },
  { name: "Almond Milk", label: "Almond", extra: 20 },
  { name: "Soy Milk", label: "Soy", extra: 15 },
];

const SUGAR_OPTIONS = [
  { name: "Normal", label: "Normal", extra: 0 },
  { name: "Less Sugar", label: "Less Sugar", extra: 0 },
  { name: "No Sugar", label: "No Sugar", extra: 0 },
];

const DRINK_TOPPINGS = [
  { name: "None", label: "None", extra: 0 },
  { name: "Chocolate", label: "Chocolate", extra: 20 },
  { name: "Whipped Cream", label: "Whipped Cream", extra: 25 },
];

const DESSERT_TOPPINGS = [
  { name: "None", label: "None", extra: 0 },
  { name: "Chocolate Sauce", label: "Chocolate Sauce", extra: 20 },
  { name: "Whipped Cream", label: "Whipped Cream", extra: 25 },
  { name: "Ice Cream", label: "Ice Cream", extra: 40 },
];

const FOOD_ADD_ONS = [
  { name: "None", label: "None", extra: 0 },
  { name: "Extra Cheese", label: "Extra Cheese", extra: 20 },
  { name: "Extra Patty", label: "Extra Patty", extra: 50 },
  { name: "French Fries", label: "French Fries", extra: 40 },
];

const extraText = (extra) => (extra > 0 ? ` +₹${extra}` : "");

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
    if (!item) return undefined;

    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    // stop the page behind the popup from scrolling
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [item, onClose]);

  if (!item) return null;

  const isDrink = ["Coffee", "Tea", "Beverages"].includes(item.category);
  const isDessert = item.category === "Desserts";
  const isFood = !isDrink && !isDessert;

  const toppingOptions = isDrink ? DRINK_TOPPINGS : DESSERT_TOPPINGS;

  const extraOf = (options, value) =>
    options.find((option) => option.name === value)?.extra || 0;

  // Same pricing rules as before
  let price = item.price;

  price += extraOf(SIZE_OPTIONS, size);
  if (isDrink) price += extraOf(MILK_OPTIONS, milk);
  if (isDrink || isDessert) price += extraOf(toppingOptions, topping);
  if (isFood) price += extraOf(FOOD_ADD_ONS, addOn);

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
      ...(isFood && { addOn }),
      totalPrice: price,
    };

    onAddToCart(order);
  };

  const renderChips = (options, value, onChange, { clearError } = {}) => (
    <div className="cz-chips">
      {options.map((option) => (
        <button
          key={option.name}
          type="button"
          className={`cz-chip ${value === option.name ? "selected" : ""}`}
          aria-pressed={value === option.name}
          onClick={() => {
            onChange(option.name);
            if (clearError) setError("");
          }}
        >
          {option.label || option.name}
          {extraText(option.extra) && (
            <span>{extraText(option.extra)}</span>
          )}
        </button>
      ))}
    </div>
  );

  return (
    <div className="cz-overlay" onClick={onClose}>
      <div
        className="cz-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`Customize ${item.name}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="cz-close"
          onClick={onClose}
          aria-label="Close customization"
        >
          <X size={20} />
        </button>

        {/* LEFT: FOOD IMAGE */}
        <div className="cz-media">
          <img src={item.image} alt={item.name} />

          <span
            className={`cz-type ${
              item.type === "Veg" ? "veg" : "nonveg"
            }`}
          >
            <i />
            {item.type}
          </span>
        </div>

        {/* RIGHT: OPTIONS + FIXED FOOTER */}
        <div className="cz-panel">
          <div className="cz-scroll">
            <span className="cz-eyebrow">LUX CAFE · PERSONALIZE</span>
            <h2>{item.name}</h2>
            <p className="cz-description">{item.description}</p>
            <span className="cz-base-price">
              Starting at ₹{item.price}
            </span>

            {/* SIZE */}
            <section className="cz-section">
              <div className="cz-heading">
                <h4>Choose Your Size</h4>
                <span className="required">Required</span>
              </div>

              {renderChips(SIZE_OPTIONS, size, setSize, {
                clearError: true,
              })}

              {error && <p className="cz-error">{error}</p>}
            </section>

            {isDrink && (
              <>
                <section className="cz-section">
                  <div className="cz-heading">
                    <h4>Milk Preference</h4>
                    <span>Choose one</span>
                  </div>

                  {renderChips(MILK_OPTIONS, milk, setMilk)}
                </section>

                <section className="cz-section">
                  <div className="cz-heading">
                    <h4>Sugar Level</h4>
                    <span>Choose one</span>
                  </div>

                  {renderChips(SUGAR_OPTIONS, sugar, setSugar)}
                </section>
              </>
            )}

            {(isDrink || isDessert) && (
              <section className="cz-section">
                <div className="cz-heading">
                  <h4>Extra Toppings</h4>
                  <span>Optional</span>
                </div>

                {renderChips(toppingOptions, topping, setTopping)}
              </section>
            )}

            {isFood && (
              <section className="cz-section">
                <div className="cz-heading">
                  <h4>Extra Add-ons</h4>
                  <span>Optional</span>
                </div>

                {renderChips(FOOD_ADD_ONS, addOn, setAddOn)}
              </section>
            )}
          </div>

          {/* PRICE AND ADD TO CART - always visible */}
          <div className="cz-footer">
            <div className="cz-total">
              <span>Total Price</span>
              <strong>₹{price}</strong>
            </div>

            <button className="cz-add" onClick={handleAddToCart}>
              Add to Cart <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}