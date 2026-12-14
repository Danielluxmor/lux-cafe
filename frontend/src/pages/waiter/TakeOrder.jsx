
import { useState } from "react";
import { useOrders } from "./OrderContext";
import "./TakeOrder.css";

function TakeOrder() {
  const [selectedTable, setSelectedTable] = useState("");
  const [cartItems, setCartItems] = useState([]);
  const [message, setMessage] = useState("");

  const { addOrder } = useOrders();

  const menuItems = [
    { id: 1, name: "Veg Burger", category: "Fast Food", price: 120 },
    { id: 2, name: "Chicken Burger", category: "Fast Food", price: 180 },
    { id: 3, name: "French Fries", category: "Snacks", price: 90 },
    { id: 4, name: "Pizza", category: "Fast Food", price: 250 },
    { id: 5, name: "Cold Coffee", category: "Beverages", price: 100 },
    { id: 6, name: "Fresh Lime Juice", category: "Beverages", price: 70 },
  ];

  // Add food item
  const handleAddItem = (item) => {
    setMessage("");

    setCartItems((previousItems) => {
      const existingItem = previousItems.find(
        (cartItem) => cartItem.id === item.id
      );

      if (existingItem) {
        return previousItems.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }

      return [...previousItems, { ...item, quantity: 1 }];
    });
  };

  // Increase quantity
  const handleIncrease = (id) => {
    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const handleDecrease = (id) => {
    setCartItems((previousItems) =>
      previousItems
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove item
  const handleRemove = (id) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== id)
    );
  };

  // Calculate total
  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Place Order
  const handlePlaceOrder = () => {
    if (!selectedTable) {
      setMessage("Please select a table.");
      return;
    }

    if (cartItems.length === 0) {
      setMessage("Please add at least one food item.");
      return;
    }

    const newOrder = {
      id: Date.now(),
      table: selectedTable,
      items: cartItems.map((item) => ({ ...item })),
      totalAmount,
      status: "Pending",
      createdAt: new Date().toLocaleString(),
    };

    // Add order to shared OrderContext
    addOrder(newOrder);

    setMessage(`Order placed successfully for ${selectedTable}!`);
    setCartItems([]);
    setSelectedTable("");
  };

  return (
    <div className="take-order">
      <div className="take-order-header">
        <h2>Take Order</h2>
        <p>Select a table and add food items to the order.</p>
      </div>

      {/* Table Selection */}
      <div className="order-table-selection">
        <label>Select Table</label>

        <select
          value={selectedTable}
          onChange={(e) => {
            setSelectedTable(e.target.value);
            setCartItems([]);
            setMessage("");
          }}
        >
          <option value="">Choose a Table</option>
          <option value="Table 01">Table 01</option>
          <option value="Table 02">Table 02</option>
          <option value="Table 03">Table 03</option>
          <option value="Table 04">Table 04</option>
          <option value="Table 05">Table 05</option>
          <option value="Table 06">Table 06</option>
        </select>
      </div>

      {message && <p className="order-message">{message}</p>}

      <div className="take-order-content">
        {/* Food Menu */}
        <div className="order-menu">
          <h3>Food Menu</h3>

          <div className="order-food-grid">
            {menuItems.map((item) => (
              <div className="order-food-card" key={item.id}>
                <h4>{item.name}</h4>
                <p>{item.category}</p>
                <h3>₹{item.price}</h3>

                <button
                  disabled={!selectedTable}
                  onClick={() => handleAddItem(item)}
                >
                  Add to Order
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Current Order */}
        <div className="order-cart">
          <h3>Current Order</h3>

          <p>
            {selectedTable
              ? `Selected: ${selectedTable}`
              : "Please select a table first."}
          </p>

          {cartItems.length === 0 ? (
            <div className="order-empty">
              No items added yet.
            </div>
          ) : (
            <div className="order-cart-items">
              {cartItems.map((item) => (
                <div className="order-cart-item" key={item.id}>
                  <div>
                    <h4>{item.name}</h4>
                    <p>₹{item.price} × {item.quantity}</p>
                  </div>

                  <div className="order-quantity">
                    <button onClick={() => handleDecrease(item.id)}>
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => handleIncrease(item.id)}>
                      +
                    </button>
                  </div>

                  <strong>₹{item.price * item.quantity}</strong>

                  <button
                    className="remove-order-item"
                    onClick={() => handleRemove(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="order-total">
            <h3>Total Amount</h3>
            <h2>₹{totalAmount.toFixed(2)}</h2>
          </div>

          <button
            className="place-order-btn"
            disabled={!selectedTable || cartItems.length === 0}
            onClick={handlePlaceOrder}
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}

export default TakeOrder;
