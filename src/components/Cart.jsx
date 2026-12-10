export default function Cart({
  cartItems,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onClear,
}) {
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.totalPrice * item.quantity,
    0
  );

  return (
    <div className="modal-overlay">
      <div className="cart-modal">
        <button className="close-button" onClick={onClose}>
          ✕
        </button>

        <h2>Your Shopping Cart</h2>

        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty!</p>
            <button onClick={onClose}>Continue Shopping</button>
          </div>
        ) : (
          <>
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

            <div className="cart-footer">
              <div className="cart-total">
                <span>Total Amount</span>
                <strong>₹{totalPrice}</strong>
              </div>

              <button className="cart-clear" onClick={onClear}>
                Clear Cart
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}