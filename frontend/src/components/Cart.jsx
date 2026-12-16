import { useEffect, useState } from "react";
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
  ArrowLeft,
  X,
} from "lucide-react";

import "./Cart.css";

const STEPS = [
  { key: "cart", label: "Cart" },
  { key: "details", label: "Details" },
  { key: "pay", label: "Pay" },
];

const PAYMENT_METHODS = [
  {
    name: "UPI",
    title: "UPI",
    description: "Google Pay, PhonePe, Paytm",
    icon: <Smartphone size={22} />,
  },
  {
    name: "Card",
    title: "Card",
    description: "Credit or Debit Card",
    icon: <CreditCard size={22} />,
  },
  {
    name: "Cash",
    title: "Cash at Counter",
    description: "Pay at the cafe counter",
    icon: <Banknote size={22} />,
  },
];

export default function Cart({
  cartItems,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onClear,
}) {
  const [step, setStep] = useState("cart");

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [orderType, setOrderType] = useState("Takeaway");
  const [tableNumber, setTableNumber] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [touched, setTouched] = useState({});
  const [orderDetails, setOrderDetails] = useState(null);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.totalPrice * item.quantity,
    0
  );

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  /* ---------- live validation ---------- */

  const errors = {
    name:
      customerName.trim().length < 2
        ? "Please enter your name."
        : "",
    phone: !/^\d{10}$/.test(phone)
      ? "Enter a valid 10-digit phone number."
      : "",
    table:
      orderType === "Dine-in" && !tableNumber.trim()
        ? "Please enter your table number."
        : "",
  };

  const detailsValid = !errors.name && !errors.phone && !errors.table;

  const touch = (field) =>
    setTouched((previous) => ({ ...previous, [field]: true }));

  const showError = (field) => touched[field] && errors[field];

  /* ---------- navigation ---------- */

  const goToDetails = () => {
    if (cartItems.length > 0) setStep("details");
  };

  const goToPay = () => {
    if (!detailsValid) {
      setTouched({ name: true, phone: true, table: true });
      return;
    }

    setStep("pay");
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    const order = {
      orderId: "LX" + Date.now().toString().slice(-6),
      customerName: customerName.trim(),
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

  /* ---------- close with Escape, lock page scroll ---------- */

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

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

  const currentStepIndex = STEPS.findIndex((s) => s.key === step);

  /* ---------- pieces ---------- */

  const stepper = (
    <ol className="cd-stepper" aria-label="Checkout progress">
      {STEPS.map((s, index) => {
        const done = index < currentStepIndex;
        const active = index === currentStepIndex;

        return (
          <li
            key={s.key}
            className={`cd-step ${active ? "active" : ""} ${
              done ? "done" : ""
            }`}
            aria-current={active ? "step" : undefined}
          >
            <span className="cd-step-dot">
              {done ? <Check size={13} /> : index + 1}
            </span>
            <span className="cd-step-label">{s.label}</span>
          </li>
        );
      })}
    </ol>
  );

  const renderSummary = () => (
    <div className="cd-summary">
      <div className="cd-summary-row">
        <span>Items ({totalQuantity})</span>
        <span>₹{totalPrice}</span>
      </div>

      <div className="cd-summary-row">
        <span>Delivery / Service Fee</span>
        <span className="cd-free">Free</span>
      </div>
    </div>
  );

  return (
    <div className="cd-overlay" onClick={onClose}>
      <aside
        className="cd-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Your order"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ORDER SUCCESS */}
        {orderDetails ? (
          <>
            <div className="cd-header">
              <div>
                <span className="cd-eyebrow">LUX CAFE</span>
                <h2>Order Confirmed</h2>
              </div>

              <button
                className="cd-close"
                onClick={onClose}
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <div className="cd-body">
              <div className="cd-success">
                <div className="cd-success-icon">
                  <Check size={34} />
                </div>

                <h3>Thank you, {orderDetails.customerName}!</h3>

                <p>Your order has been received.</p>

                <div className="cd-confirmation">
                  <div>
                    <span>Order ID</span>
                    <strong>{orderDetails.orderId}</strong>
                  </div>

                  <div>
                    <span>Order Type</span>
                    <strong>
                      {orderDetails.orderType}
                      {orderDetails.tableNumber &&
                        ` · Table ${orderDetails.tableNumber}`}
                    </strong>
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

                <div className="cd-status">Order Status: Pending</div>
              </div>
            </div>

            <div className="cd-footer">
              <button className="cd-primary" onClick={onClose}>
                Continue Shopping <ArrowRight size={17} />
              </button>
            </div>
          </>
        ) : (
          <>
            {/* HEADER */}
            <div className="cd-header">
              <div>
                <span className="cd-eyebrow">
                  LUX CAFE · YOUR SELECTION
                </span>
                <h2>Your Order</h2>
              </div>

              <div className="cd-header-right">
                <span className="cd-count">
                  <ShoppingBag size={16} />
                  {totalQuantity}
                </span>

                <button
                  className="cd-close"
                  onClick={onClose}
                  aria-label="Close cart"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {cartItems.length > 0 && stepper}

            {/* EMPTY CART */}
            {cartItems.length === 0 ? (
              <div className="cd-body">
                <div className="cd-empty">
                  <div className="cd-empty-icon">
                    <ShoppingBag size={38} />
                  </div>

                  <h3>Your cart is empty</h3>

                  <p>
                    Looks like you haven't added anything delicious yet.
                  </p>

                  <button className="cd-primary" onClick={onClose}>
                    Explore Menu <ArrowRight size={17} />
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* STEP 1 - CART */}
                {step === "cart" && (
                  <>
                    <div className="cd-body">
                      <div className="cd-section-heading">
                        <h3>Order Items</h3>

                        <button
                          className="cd-clear"
                          onClick={onClear}
                        >
                          <Trash2 size={14} />
                          Clear All
                        </button>
                      </div>

                      <div className="cd-items">
                        {cartItems.map((item) => {
                          const customization =
                            getCustomizationDetails(item);

                          return (
                            <div className="cd-item" key={item.cartId}>
                              <div className="cd-item-image">
                                <img src={item.image} alt={item.name} />
                              </div>

                              <div className="cd-item-info">
                                <div className="cd-item-title-row">
                                  <h4>{item.name}</h4>

                                  <span
                                    className={`cd-type ${
                                      item.type === "Veg"
                                        ? "veg"
                                        : "nonveg"
                                    }`}
                                    title={item.type}
                                  />
                                </div>

                                <div className="cd-item-custom">
                                  {customization.length > 0
                                    ? customization.join(" · ")
                                    : "Standard preparation"}
                                </div>

                                <div className="cd-item-bottom">
                                  <div className="cd-qty">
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

                                  <button
                                    className="cd-remove"
                                    onClick={() =>
                                      onRemove(item.cartId)
                                    }
                                    aria-label={`Remove ${item.name}`}
                                  >
                                    <Trash2 size={14} />
                                    Remove
                                  </button>
                                </div>
                              </div>

                              <div className="cd-item-price">
                                <strong>
                                  ₹{item.totalPrice * item.quantity}
                                </strong>
                                <span>₹{item.totalPrice} each</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {renderSummary()}
                    </div>

                    <div className="cd-footer">
                      <div className="cd-total">
                        <span>Total</span>
                        <strong>₹{totalPrice}</strong>
                      </div>

                      <button className="cd-primary" onClick={goToDetails}>
                        Continue to Details <ArrowRight size={17} />
                      </button>
                    </div>
                  </>
                )}

                {/* STEP 2 - DETAILS */}
                {step === "details" && (
                  <>
                    <div className="cd-body">
                      <div className="cd-form-heading">
                        <span className="cd-eyebrow">ALMOST THERE</span>
                        <h3>Your Details</h3>
                      </div>

                      <div className="cd-field">
                        <label htmlFor="cd-name">Customer Name</label>

                        <input
                          id="cd-name"
                          type="text"
                          placeholder="Enter your name"
                          value={customerName}
                          className={showError("name") ? "invalid" : ""}
                          onChange={(e) =>
                            setCustomerName(e.target.value)
                          }
                          onBlur={() => touch("name")}
                          autoComplete="name"
                        />

                        {showError("name") && (
                          <small className="cd-error">{errors.name}</small>
                        )}
                      </div>

                      <div className="cd-field">
                        <label htmlFor="cd-phone">Phone Number</label>

                        <input
                          id="cd-phone"
                          type="tel"
                          inputMode="numeric"
                          placeholder="10-digit phone number"
                          maxLength="10"
                          value={phone}
                          className={showError("phone") ? "invalid" : ""}
                          onChange={(e) =>
                            setPhone(e.target.value.replace(/\D/g, ""))
                          }
                          onBlur={() => touch("phone")}
                          autoComplete="tel"
                        />

                        {showError("phone") && (
                          <small className="cd-error">{errors.phone}</small>
                        )}
                      </div>

                      <div className="cd-field">
                        <span className="cd-label">Order Type</span>

                        <div className="cd-chips">
                          {["Takeaway", "Dine-in"].map((type) => (
                            <button
                              type="button"
                              key={type}
                              className={`cd-chip ${
                                orderType === type ? "selected" : ""
                              }`}
                              aria-pressed={orderType === type}
                              onClick={() => setOrderType(type)}
                            >
                              {type}
                            </button>
                          ))}
                        </div>
                      </div>

                      {orderType === "Dine-in" && (
                        <div className="cd-field">
                          <label htmlFor="cd-table">Table Number</label>

                          <input
                            id="cd-table"
                            type="text"
                            placeholder="Enter table number"
                            value={tableNumber}
                            className={showError("table") ? "invalid" : ""}
                            onChange={(e) =>
                              setTableNumber(e.target.value)
                            }
                            onBlur={() => touch("table")}
                          />

                          {showError("table") && (
                            <small className="cd-error">
                              {errors.table}
                            </small>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="cd-footer">
                      <button
                        className="cd-secondary"
                        onClick={() => setStep("cart")}
                      >
                        <ArrowLeft size={17} /> Back
                      </button>

                      <button className="cd-primary" onClick={goToPay}>
                        Continue to Payment <ArrowRight size={17} />
                      </button>
                    </div>
                  </>
                )}

                {/* STEP 3 - PAYMENT */}
                {step === "pay" && (
                  <form
                    className="cd-pay-form"
                    onSubmit={handlePlaceOrder}
                  >
                    <div className="cd-body">
                      <div className="cd-form-heading">
                        <span className="cd-eyebrow">LAST STEP</span>
                        <h3>Select Payment Method</h3>
                      </div>

                      <div className="cd-payment-options">
                        {PAYMENT_METHODS.map((method) => (
                          <label
                            className={`cd-payment-option ${
                              paymentMethod === method.name
                                ? "selected"
                                : ""
                            }`}
                            key={method.name}
                          >
                            <input
                              type="radio"
                              name="cd-payment"
                              value={method.name}
                              checked={paymentMethod === method.name}
                              onChange={(e) =>
                                setPaymentMethod(e.target.value)
                              }
                            />

                            <span className="cd-payment-icon">
                              {method.icon}
                            </span>

                            <span className="cd-payment-info">
                              <strong>{method.title}</strong>
                              <small>{method.description}</small>
                            </span>

                            <span className="cd-payment-check">
                              {paymentMethod === method.name && (
                                <Check size={15} />
                              )}
                            </span>
                          </label>
                        ))}
                      </div>

                      <div className="cd-review">
                        <div>
                          <span>Name</span>
                          <strong>{customerName.trim()}</strong>
                        </div>

                        <div>
                          <span>Phone</span>
                          <strong>{phone}</strong>
                        </div>

                        <div>
                          <span>Order Type</span>
                          <strong>
                            {orderType}
                            {orderType === "Dine-in" &&
                              ` · Table ${tableNumber}`}
                          </strong>
                        </div>
                      </div>

                      {renderSummary()}
                    </div>

                    <div className="cd-footer">
                      <button
                        type="button"
                        className="cd-secondary"
                        onClick={() => setStep("details")}
                      >
                        <ArrowLeft size={17} /> Back
                      </button>

                      <button type="submit" className="cd-primary">
                        Place Order · ₹{totalPrice}
                        <ArrowRight size={17} />
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}
          </>
        )}
      </aside>
    </div>
  );
}