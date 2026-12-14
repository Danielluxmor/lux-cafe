
import { useOrders } from "./OrderContext";
import "./MyOrders.css";

function MyOrders() {
  const {
    orders,
    updateOrderStatus,
    assignOrderToWaiter,
  } = useOrders();

  // Orders visible to the waiter
  const waiterOrders = orders.filter((order) =>
    ["Ready", "Assigned", "Served", "Completed"].includes(
      order.status
    )
  );

  const readyOrders = waiterOrders.filter(
    (order) => order.status === "Ready"
  );

  const activeOrders = waiterOrders.filter(
    (order) =>
      order.status === "Assigned" ||
      order.status === "Served"
  );

  const completedOrders = waiterOrders.filter(
    (order) => order.status === "Completed"
  );

  return (
    <div className="my-orders">

      <div className="my-orders-header">
        <h2>Waiter Orders</h2>
        <p>Manage ready food orders and deliveries.</p>
      </div>

      <div className="my-orders-count">
        <h3>Ready: {readyOrders.length}</h3>
        <h3>Active: {activeOrders.length}</h3>
        <h3>Completed: {completedOrders.length}</h3>
      </div>

      {waiterOrders.length === 0 ? (
        <div className="my-orders-empty">
          <h3>No Ready Orders</h3>
          <p>Orders marked Ready by the kitchen will appear here.</p>
        </div>
      ) : (
        <div className="my-orders-list">

          {waiterOrders.map((order) => (
            <div className="my-order-card" key={order.id}>

              <div className="my-order-top">
                <div>
                  <h3>Order #{order.id}</h3>
                  <p>{order.table}</p>
                </div>

                <span className={`order-status ${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </div>

              <p className="my-order-date">
                {order.createdAt}
              </p>

              <div className="my-order-items">
                <h4>Ordered Items</h4>

                {order.items.map((item, index) => (
                  <div
                    className="my-order-item"
                    key={item.id ?? `${item.name}-${index}`}
                  >
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <strong>
                      ₹{item.price * item.quantity}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="my-order-total">
                <span>Total Amount</span>
                <strong>
                  ₹{Number(order.totalAmount ?? 0).toFixed(2)}
                </strong>
              </div>

              <div className="waiter-order-actions">

                {order.status === "Ready" && (
                  <button
                    onClick={() =>
                      assignOrderToWaiter(order.id, "Waiter")
                    }
                  >
                    Accept Order
                  </button>
                )}

                {order.status === "Assigned" && (
                  <button
                    onClick={() =>
                      updateOrderStatus(order.id, "Served")
                    }
                  >
                    Mark as Served
                  </button>
                )}

                {order.status === "Served" && (
                  <button
                    onClick={() =>
                      updateOrderStatus(order.id, "Completed")
                    }
                  >
                    Complete Order
                  </button>
                )}

                {order.status === "Completed" && (
                  <p className="order-completed">
                    Order Successfully Completed!
                  </p>
                )}

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default MyOrders;
