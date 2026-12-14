
import { useState } from "react";
import "./OrderManagement.css";

const initialOrders = [
  {
    id: 1001,
    customer: "John",
    items: "Cappuccino, Chocolate Cake",
    amount: 450,
    status: "Pending",
  },
  {
    id: 1002,
    customer: "David",
    items: "Cold Coffee, Sandwich",
    amount: 350,
    status: "Processing",
  },
  {
    id: 1003,
    customer: "Sarah",
    items: "Latte, Brownie",
    amount: 320,
    status: "Completed",
  },
];

export default function OrderManagement() {
  const [orders, setOrders] = useState(initialOrders);

  const handleStatusChange = (id, newStatus) => {
    setOrders((previous) =>
      previous.map((order) =>
        order.id === id
          ? { ...order, status: newStatus }
          : order
      )
    );
  };

  const handleDelete = (id) => {
    setOrders((previous) =>
      previous.filter((order) => order.id !== id)
    );
  };

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const completedOrders = orders.filter(
    (order) => order.status === "Completed"
  ).length;

  const totalRevenue = orders
    .filter((order) => order.status === "Completed")
    .reduce((total, order) => total + order.amount, 0);

  return (
    <div className="order-page">

      {/* Page Header */}
      <div className="admin-topbar">
        <div>
          <h1>Order Management</h1>
          <p>View and manage customer orders</p>
        </div>
      </div>

      {/* Order Summary */}
      <div className="order-summary">

        <div className="order-summary-card">
          <h3>Total Orders</h3>
          <h2>{orders.length}</h2>
        </div>

        <div className="order-summary-card">
          <h3>Pending Orders</h3>
          <h2>{pendingOrders}</h2>
        </div>

        <div className="order-summary-card">
          <h3>Completed Orders</h3>
          <h2>{completedOrders}</h2>
        </div>

        <div className="order-summary-card">
          <h3>Completed Revenue</h3>
          <h2>₹{totalRevenue.toLocaleString("en-IN")}</h2>
        </div>

      </div>

      {/* Orders Table */}
      <div className="order-table-container">
        <h2>Customer Orders</h2>

        <table className="order-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Food Items</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>#{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.items}</td>
                <td>₹{order.amount}</td>

                <td>
                  <select
                    className={`order-status-select ${order.status.toLowerCase()}`}
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(order.id, e.target.value)
                    }
                  >
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>

                <td>
                  <button
                    type="button"
                    className="delete-order-btn"
                    onClick={() => handleDelete(order.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {orders.length === 0 && (
          <p className="empty-orders-message">
            No orders available.
          </p>
        )}
      </div>

    </div>
  );
}
