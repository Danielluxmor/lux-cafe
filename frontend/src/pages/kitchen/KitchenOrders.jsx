
import { useOrders } from "../waiter/OrderContext";
import "./KitchenOrders.css";

function KitchenOrders() {
  const { orders, updateOrderStatus } = useOrders();

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending"
  );

  const preparingOrders = orders.filter(
    (order) => order.status === "Preparing"
  );

  const readyOrders = orders.filter(
    (order) => order.status === "Ready"
  );

  return (
    <div className="kitchen-orders">

      <div className="kitchen-orders-header">
        <h2>Kitchen Orders</h2>
        <p>Manage incoming food orders and preparation.</p>
      </div>

      {/* Order Summary */}
      <div className="kitchen-stats">

        <div className="kitchen-stat-card">
          <h3>{pendingOrders.length}</h3>
          <p>Pending Orders</p>
        </div>

        <div className="kitchen-stat-card">
          <h3>{preparingOrders.length}</h3>
          <p>Preparing Orders</p>
        </div>

        <div className="kitchen-stat-card">
          <h3>{readyOrders.length}</h3>
          <p>Ready Orders</p>
        </div>

      </div>

      {/* Orders List */}
      {orders.length === 0 ? (
        <div className="kitchen-empty">
          <h3>No Orders Yet</h3>
          <p>Orders placed by waiters will appear here.</p>
        </div>
      ) : (
        <div className="kitchen-order-list">

          {orders.map((order) => (
            <div className="kitchen-order-card" key={order.id}>

              <div className="kitchen-order-top">
                <div>
                  <h3>Order #{order.id}</h3>
                  <p>{order.table}</p>
                </div>

                <span className={`kitchen-status ${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </div>

              <p className="kitchen-order-date">
                {order.createdAt}
              </p>

              <div className="kitchen-food-items">
                <h4>Food Items</h4>

                {order.items.map((item) => (
                  <div className="kitchen-food-item" key={item.id}>
                    <span>{item.name}</span>
                    <strong>× {item.quantity}</strong>
                  </div>
                ))}
              </div>

              <div className="kitchen-order-action">

                {order.status === "Pending" && (
                  <button
                    onClick={() =>
                      updateOrderStatus(order.id, "Preparing")
                    }
                  >
                    Start Preparing
                  </button>
                )}

                {order.status === "Preparing" && (
                  <button
                    onClick={() =>
                      updateOrderStatus(order.id, "Ready")
                    }
                  >
                    Mark as Ready
                  </button>
                )}

                {order.status === "Ready" && (
                  <p className="kitchen-ready">
                    Food is ready to serve!
                  </p>
                )}

                {order.status === "Completed" && (
                  <p>Order Completed</p>
                )}

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default KitchenOrders;
