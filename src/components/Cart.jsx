
import { useState } from "react";
import {
  Smartphone,
  CreditCard,
  Banknote,
  Check,
} from "lucide-react";

export default function Cart({
  cartItems,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onClear,
}) {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [orderType, setOrderType] = useState("Takeaway");
  const [tableNumber, setTableNumber] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [orderDetails, setOrderDetails] = useState(null);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.totalPrice * item.quantity,
    0
  );

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    const order = {
      orderId: "LX" + Date.now().toString().slice(-6),
      customerName,
      phone,
      orderType,
      tableNumber: orderType === "Dine-in" ? tableNumber : "",
      paymentMethod,
      items: [...cartItems],
      total: totalPrice,
      date: new Date().toLocaleString(),
    };

    setOrderDetails(order);
    onClear();
  };

  const paymentMethods = [
    {
      name: "UPI",
      description: "Google Pay, PhonePe, Paytm",
      icon: <Smartphone size={24} strokeWidth={1.7} />,
    },
    {
      name: "Card",
      description: "Credit or Debit Card",
      icon: <CreditCard size={24} strokeWidth={1.7} />,
    },
    {
      name: "Cash",
      description: "Pay at the cafe counter",
      icon: <Banknote size={24} strokeWidth={1.7} />,
    },
  ];

  return (
    <div className="modal-overlay">
      <div className="cart-modal">
        <button className="close-button" onClick={onClose}>
          ✕
        </button>

        {orderDetails ? (
          <div className="order-success">
            <div className="success-icon">✓</div>

            <h2>Order Placed Successfully!</h2>

            <p>Thank you, {orderDetails.customerName}!</p>

            <div className="order-confirmation">
              <p>
                Order ID: <strong>{orderDetails.orderId}</strong>
              </p>
              <p>
                Order Type: <strong>{orderDetails.orderType}</strong>
              </p>
              <p>
                Payment: <strong>{orderDetails.paymentMethod}</strong>
              </p>
              <p>
                Total Amount: <strong>₹{orderDetails.total}</strong>
              </p>
              <p>
                Date: <strong>{orderDetails.date}</strong>
              </p>
            </div>

            <p className="order-status">
              Order Status: Pending
            </p>

            <button className="cart-clear" onClick={onClose}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <h2>Your Shopping Cart</h2>

            {cartItems.length === 0 ? (
              <div className="cart-empty">
                <p>Your cart is empty!</p>
                <button onClick={onClose}>
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                {/* CART ITEMS */}

                <div className="cart-items">
                  {cartItems.map((item) => (
                    <div className="cart-item" key={item.cartId}>
                      <div className="cart-item-details">
                        <h3>{item.name}</h3>

                        <p>Size: {item.size}</p>
                        <p>Price: ₹{item.totalPrice}</p>

                        <div className="cart-quantity">
                          <button
                            onClick={() => onDecrease(item.cartId)}
                            aria-label={`Decrease ${item.name} quantity`}
                          >
                            -
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() => onIncrease(item.cartId)}
                            aria-label={`Increase ${item.name} quantity`}
                          >
                            +
                          </button>
                        </div>

                        <button
                          className="cart-remove"
                          onClick={() => onRemove(item.cartId)}
                        >
                          Remove
                        </button>
                      </div>

                      <div className="cart-item-subtotal">
                        <span>Subtotal</span>
                        <strong>
                          ₹{item.totalPrice * item.quantity}
                        </strong>
                      </div>
                    </div>
                  ))}
                </div>

                {/* ORDER TOTAL */}

                <div className="cart-footer">
                  <div className="cart-total">
                    <span>Total Amount</span>
                    <strong>₹{totalPrice}</strong>
                  </div>

                  <button className="cart-clear" onClick={onClear}>
                    Clear Cart
                  </button>
                </div>

                {/* CHECKOUT FORM */}

                <form
                  className="checkout-form"
                  onSubmit={handlePlaceOrder}
                >
                  <h2>Checkout Details</h2>

                  <label>Customer Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                  />

                  <label>Phone Number</label>
                  <input
                    type="tel"
                    placeholder="Enter 10-digit phone number"
                    pattern="[0-9]{10}"
                    maxLength="10"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />

                  <label>Order Type</label>
                  <select
                    value={orderType}
                    onChange={(e) => setOrderType(e.target.value)}
                  >
                    <option value="Takeaway">Takeaway</option>
                    <option value="Dine-in">Dine-in</option>
                  </select>

                  {orderType === "Dine-in" && (
                    <>
                      <label>Table Number</label>
                      <input
                        type="text"
                        placeholder="Enter table number"
                        value={tableNumber}
                        onChange={(e) => setTableNumber(e.target.value)}
                        required
                      />
                    </>
                  )}

                  {/* PAYMENT METHODS */}

                  <h3>Select Payment Method</h3>

                  <div className="payment-options">
                    {paymentMethods.map((method) => (
                      <label
                        className={`payment-option ${
                          paymentMethod === method.name
                            ? "selected"
                            : ""
                        }`}
                        key={method.name}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={method.name}
                          checked={paymentMethod === method.name}
                          onChange={(e) =>
                            setPaymentMethod(e.target.value)
                          }
                        />

                        <span className="payment-icon">
                          {method.icon}
                        </span>

                        <span className="payment-info">
                          <strong>
                            {method.name === "Cash"
                              ? "Cash at Counter"
                              : method.name}
                          </strong>

                          <small>{method.description}</small>
                        </span>

                        <span className="payment-check">
                          {paymentMethod === method.name && (
                            <Check size={18} />
                          )}
                        </span>
                      </label>
                    ))}
                  </div>

                  {/* FINAL TOTAL */}

                  <div className="checkout-total">
                    <span>Amount to Pay</span>
                    <strong>₹{totalPrice}</strong>
                  </div>

                  <button
                    type="submit"
                    className="place-order-button"
                  >
                    Place Order · ₹{totalPrice}
                  </button>
                </form>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
