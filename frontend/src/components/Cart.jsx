
import { useState } from "react";
import {
  Smartphone,
  CreditCard,
  Banknote,
  Check,
  Trash2,
  ShoppingBag,
  Plus,
  Minus,
  ArrowRight,
  X,
} from "lucide-react";

import "./Cart.css";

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
    (total, item) =>
      total + item.totalPrice * item.quantity,
    0
  );

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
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
      icon: <Smartphone size={22} />,
    },
    {
      name: "Card",
      description: "Credit or Debit Card",
      icon: <CreditCard size={22} />,
    },
    {
      name: "Cash",
      description: "Pay at the cafe counter",
      icon: <Banknote size={22} />,
    },
  ];

  const getCustomizationDetails = (item) => {
    const details = [];

    if (item.size) details.push(item.size);
    if (item.milk) details.push(item.milk);
    if (item.sugar) details.push(item.sugar);
    if (item.topping && item.topping !== "None") {
      details.push(item.topping);
    }
    if (item.addOn && item.addOn !== "None") {
      details.push(item.addOn);
    }

    return details;
  };

  return (
    <div className="cart-overlay">
      <div
        className="cart-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="cart-close-button"
          onClick={onClose}
          aria-label="Close cart"
        >
          <X size={21} />
        </button>

        {orderDetails ? (
          /* ORDER SUCCESS */
          <div className="cart-success">
            <div className="cart-success-icon">
              <Check size={34} />
            </div>

            <span className="cart-eyebrow">LUX CAFE</span>

            <h2>Order Placed Successfully!</h2>

            <p>
              Thank you, {orderDetails.customerName}!
              Your order has been received.
            </p>

            <div className="cart-confirmation">
              <div>
                <span>Order ID</span>
                <strong>{orderDetails.orderId}</strong>
              </div>

              <div>
                <span>Order Type</span>
                <strong>{orderDetails.orderType}</strong>
              </div>

              <div>
                <span>Payment Method</span>
                <strong>{orderDetails.paymentMethod}</strong>
              </div>

              <div>
                <span>Total Amount</span>
                <strong>₹{orderDetails.total}</strong>
              </div>

              <div>
                <span>Date</span>
                <strong>{orderDetails.date}</strong>
              </div>
            </div>

            <div className="cart-pending-status">
              Order Status: Pending
            </div>

            <button
              className="cart-continue-button"
              onClick={onClose}
            >
              Continue Shopping <ArrowRight size={17} />
            </button>
          </div>
        ) : (
          <>
            {/* CART HEADER */}

            <div className="cart-header">
              <div>
                <span className="cart-eyebrow">
                  LUX CAFE · YOUR SELECTION
                </span>

                <h2>Your Order</h2>

                <p>
                  Review your delicious choices before checkout.
                </p>
              </div>

              <div className="cart-header-count">
                <ShoppingBag size={18} />
                <span>{totalQuantity} Items</span>
              </div>
            </div>

            {cartItems.length === 0 ? (
              /* EMPTY CART */

              <div className="cart-empty">
                <div className="cart-empty-icon">
                  <ShoppingBag size={38} />
                </div>

                <h3>Your cart is empty</h3>

                <p>
                  Looks like you haven't added anything delicious yet.
                </p>

                <button onClick={onClose}>
                  Explore Menu <ArrowRight size={17} />
                </button>
              </div>
            ) : (
              <>
                {/* CART ITEM LIST */}

                <div className="cart-section-heading">
                  <h3>Order Items</h3>

                  <button
                    className="cart-clear-button"
                    onClick={onClear}
                  >
                    <Trash2 size={14} />
                    Clear All
                  </button>
                </div>

                <div className="cart-items">
                  {cartItems.map((item) => {
                    const customization =
                      getCustomizationDetails(item);

                    return (
                      <div
                        className="cart-item"
                        key={item.cartId}
                      >
                        {/* FOOD IMAGE */}

                        <div className="cart-item-image">
                          <img
                            src={item.image}
                            alt={item.name}
                          />
                        </div>

                        {/* FOOD DETAILS */}

                        <div className="cart-item-info">
                          <div className="cart-item-title-row">
                            <h4>{item.name}</h4>

                            <span
                              className={`cart-food-type ${
                                item.type === "Veg"
                                  ? "cart-veg"
                                  : "cart-nonveg"
                              }`}
                              title={item.type}
                            >
                              <span />
                              {item.type}
                            </span>
                          </div>

                          <div className="cart-customization-details">
                            {customization.length > 0
                              ? customization.join(" · ")
                              : "Standard preparation"}
                          </div>

                          <span className="cart-unit-price">
                            ₹{item.totalPrice} / item
                          </span>

                          {/* QUANTITY */}

                          <div className="cart-quantity-control">
                            <button
                              onClick={() =>
                                onDecrease(item.cartId)
                              }
                              aria-label={`Decrease ${item.name}`}
                            >
                              <Minus size={14} />
                            </button>

                            <span>{item.quantity}</span>

                            <button
                              onClick={() =>
                                onIncrease(item.cartId)
                              }
                              aria-label={`Increase ${item.name}`}
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                        </div>

                        {/* SUBTOTAL */}

                        <div className="cart-item-right">
                          <span className="cart-subtotal-label">
                            Subtotal
                          </span>

                          <strong>
                            ₹{item.totalPrice * item.quantity}
                          </strong>

                          <button
                            className="cart-remove-button"
                            onClick={() =>
                              onRemove(item.cartId)
                            }
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 size={15} />
                            Remove
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* ORDER SUMMARY */}

                <div className="cart-summary">
                  <h3>Order Summary</h3>

                  <div className="cart-summary-row">
                    <span>Items ({totalQuantity})</span>
                    <span>₹{totalPrice}</span>
                  </div>

                  <div className="cart-summary-row">
                    <span>Delivery / Service Fee</span>
                    <span className="cart-free">Free</span>
                  </div>

                  <div className="cart-summary-divider" />

                  <div className="cart-summary-total">
                    <span>Grand Total</span>
                    <strong>₹{totalPrice}</strong>
                  </div>
                </div>

                {/* CHECKOUT FORM */}

                <form
                  className="cart-checkout-form"
                  onSubmit={handlePlaceOrder}
                >
                  <div className="cart-form-heading">
                    <span className="cart-eyebrow">
                      ALMOST THERE
                    </span>

                    <h3>Checkout Details</h3>
                  </div>

                  <div className="cart-form-grid">
                    <div className="cart-form-field">
                      <label htmlFor="cart-customer-name">
                        Customer Name
                      </label>

                      <input
                        id="cart-customer-name"
                        type="text"
                        placeholder="Enter your name"
                        value={customerName}
                        onChange={(e) =>
                          setCustomerName(e.target.value)
                        }
                        required
                      />
                    </div>

                    <div className="cart-form-field">
                      <label htmlFor="cart-phone">
                        Phone Number
                      </label>

                      <input
                        id="cart-phone"
                        type="tel"
                        placeholder="10-digit phone number"
                        pattern="[0-9]{10}"
                        maxLength="10"
                        value={phone}
                        onChange={(e) =>
                          setPhone(e.target.value)
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="cart-form-field">
                    <label htmlFor="cart-order-type">
                      Order Type
                    </label>

                    <select
                      id="cart-order-type"
                      value={orderType}
                      onChange={(e) =>
                        setOrderType(e.target.value)
                      }
                    >
                      <option value="Takeaway">Takeaway</option>
                      <option value="Dine-in">Dine-in</option>
                    </select>
                  </div>

                  {orderType === "Dine-in" && (
                    <div className="cart-form-field">
                      <label htmlFor="cart-table-number">
                        Table Number
                      </label>

                      <input
                        id="cart-table-number"
                        type="text"
                        placeholder="Enter table number"
                        value={tableNumber}
                        onChange={(e) =>
                          setTableNumber(e.target.value)
                        }
                        required
                      />
                    </div>
                  )}

                  {/* PAYMENT */}

                  <div className="cart-payment-section">
                    <h3>Select Payment Method</h3>

                    <div className="cart-payment-options">
                      {paymentMethods.map((method) => (
                        <label
                          className={`cart-payment-option ${
                            paymentMethod === method.name
                              ? "selected"
                              : ""
                          }`}
                          key={method.name}
                        >
                          <input
                            type="radio"
                            name="cart-payment"
                            value={method.name}
                            checked={
                              paymentMethod === method.name
                            }
                            onChange={(e) =>
                              setPaymentMethod(e.target.value)
                            }
                          />

                          <span className="cart-payment-icon">
                            {method.icon}
                          </span>

                          <span className="cart-payment-info">
                            <strong>
                              {method.name === "Cash"
                                ? "Cash at Counter"
                                : method.name}
                            </strong>

                            <small>
                              {method.description}
                            </small>
                          </span>

                          <span className="cart-payment-check">
                            {paymentMethod === method.name && (
                              <Check size={16} />
                            )}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* FINAL CHECKOUT */}

                  <div className="cart-final-total">
                    <div>
                      <span>Amount to Pay</span>
                      <strong>₹{totalPrice}</strong>
                    </div>

                    <button
                      type="submit"
                      className="cart-place-order-button"
                    >
                      Place Order <ArrowRight size={18} />
                    </button>
                  </div>
                </form>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
