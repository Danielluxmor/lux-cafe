
import { useState } from "react";
import { useOrders } from "./OrderContext";
import "./Billing.css";

function Billing() {
  const { orders } = useOrders();

  const [selectedOrderId, setSelectedOrderId] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [paidOrders, setPaidOrders] = useState([]);

  const selectedOrder = orders.find(
    (order) => order.id === Number(selectedOrderId)
  );

  const subtotal = selectedOrder?.totalAmount || 0;
  const tax = subtotal * 0.05;
  const grandTotal = subtotal + tax;

  const handlePayment = () => {
    if (!selectedOrder) {
      alert("Please select an order.");
      return;
    }

    if (paidOrders.includes(selectedOrder.id)) {
      alert("This order is already paid.");
      return;
    }

    setPaidOrders((previous) => [
      ...previous,
      selectedOrder.id,
    ]);

    alert(
      `Payment successful!\nOrder: #${selectedOrder.id}\nAmount: ₹${grandTotal.toFixed(2)}\nMethod: ${paymentMethod}`
    );
  };

  return (
    <div className="billing-page">
      <div className="billing-header">
        <h2>Billing & Payments</h2>
        <p>Generate bills and manage customer payments.</p>
      </div>

      <div className="billing-container">
        <div className="billing-selection">
          <h3>Select Order</h3>

          <select
            value={selectedOrderId}
            onChange={(e) => setSelectedOrderId(e.target.value)}
          >
            <option value="">Choose an Order</option>

            {orders.map((order) => (
              <option key={order.id} value={order.id}>
                Order #{order.id} - {order.table}
              </option>
            ))}
          </select>

          {!selectedOrder && (
            <p className="billing-empty">
              Select an order to view the bill.
            </p>
          )}
        </div>

        {selectedOrder && (
          <div className="billing-card">
            <div className="bill-title">
              <h2>LUX CAFE</h2>
              <p>Customer Bill</p>
            </div>

            <div className="bill-details">
              <p>Order ID: #{selectedOrder.id}</p>
              <p>Table: {selectedOrder.table}</p>
              <p>Date: {selectedOrder.createdAt}</p>
            </div>

            <h3>Order Items</h3>

            <div className="bill-items">
              {selectedOrder.items.map((item) => (
                <div className="bill-item" key={item.id}>
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <strong>
                    ₹{item.price * item.quantity}
                  </strong>
                </div>
              ))}
            </div>

            <div className="bill-summary">
              <div>
                <span>Subtotal</span>
                <strong>₹{subtotal.toFixed(2)}</strong>
              </div>

              <div>
                <span>Tax (5%)</span>
                <strong>₹{tax.toFixed(2)}</strong>
              </div>

              <div className="bill-grand-total">
                <span>Grand Total</span>
                <strong>₹{grandTotal.toFixed(2)}</strong>
              </div>
            </div>

            <div className="payment-method">
              <label>Payment Method</label>

              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option value="Cash">Cash</option>
                <option value="UPI">UPI</option>
                <option value="Card">Card</option>
              </select>
            </div>

            <button
              className="payment-btn"
              onClick={handlePayment}
              disabled={paidOrders.includes(selectedOrder.id)}
            >
              {paidOrders.includes(selectedOrder.id)
                ? "Payment Completed"
                : "Complete Payment"}
            </button>

            {paidOrders.includes(selectedOrder.id) && (
              <p className="payment-success">
                Payment recorded successfully!
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Billing;
