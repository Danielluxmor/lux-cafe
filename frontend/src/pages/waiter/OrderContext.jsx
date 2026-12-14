
import { createContext, useContext, useState } from "react";

const OrderContext = createContext();

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState([]);

  // Add new order
  const addOrder = (newOrder) => {
    setOrders((previousOrders) => [
      ...previousOrders,
      {
        ...newOrder,
        status: "Pending",
        waiterId: null,
      },
    ]);
  };

  // Update order status
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === orderId
          ? { ...order, status: newStatus }
          : order
      )
    );
  };

  // Assign order to waiter
  const assignOrderToWaiter = (orderId, waiterId) => {
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === orderId
          ? {
              ...order,
              status: "Assigned",
              waiterId,
            }
          : order
      )
    );
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        addOrder,
        updateOrderStatus,
        assignOrderToWaiter,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  return useContext(OrderContext);
}
