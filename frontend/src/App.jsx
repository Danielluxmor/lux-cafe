
import "./App.css";
import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header";
import Home from "./pages/Home";
import MenuPage from "./pages/MenuPage";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./components/Cart";

// Admin imports
import AdminLogin from "./pages/admin/AdminLogin";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import FoodManagement from "./pages/admin/FoodManagement";
import CategoryManagement from "./pages/admin/CategoryManagement";
import OrderManagement from "./pages/admin/OrderManagement";
import EmployeeManagement from "./pages/admin/EmployeeManagement";
import PaymentHistory from "./pages/admin/PaymentHistory";
import CustomerManagement from "./pages/admin/CustomerManagement";
import ReportsAnalytics from "./pages/admin/ReportsAnalytics";
import Settings from "./pages/admin/Settings";

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // Add item to cart
  const handleAddToCart = (item) => {
    const newItem = {
      ...item,
      cartId: Date.now() + Math.random(),
      totalPrice: item.totalPrice ?? item.price,
      quantity: 1,
    };

    setCartItems((previousItems) => [...previousItems, newItem]);
  };

  // Increase quantity
  const handleIncrease = (cartId) => {
    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.cartId === cartId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const handleDecrease = (cartId) => {
    setCartItems((previousItems) =>
      previousItems
        .map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove item
  const handleRemove = (cartId) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.cartId !== cartId)
    );
  };

  // Clear cart
  const handleClearCart = () => {
    setCartItems([]);
  };

  // Total cart count
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <Routes>
      {/* Customer Website */}
      <Route
        path="/"
        element={
          <>
            <Header
              onCartClick={() => setShowCart(true)}
              cartCount={cartCount}
            />

            <Home />

            <MenuPage onAddToCart={handleAddToCart} />

            <About />

            <Contact />

            {showCart && (
              <Cart
                cartItems={cartItems}
                onClose={() => setShowCart(false)}
                onIncrease={handleIncrease}
                onDecrease={handleDecrease}
                onRemove={handleRemove}
                onClear={handleClearCart}
              />
            )}
          </>
        }
      />

      {/* Admin Login */}
      <Route
        path="/admin/login"
        element={<AdminLogin />}
      />

      {/* Admin Layout and Pages */}
      <Route
        path="/admin"
        element={<AdminLayout />}
      >
        <Route
          index
          element={<Navigate to="dashboard" replace />}
        />

        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="foods" element={<FoodManagement />} />
        <Route path="categories" element={<CategoryManagement />} />
        <Route path="orders" element={<OrderManagement />} />
        <Route path="employees" element={<EmployeeManagement />} />
        <Route path="payments" element={<PaymentHistory />} />
        <Route path="customers" element={<CustomerManagement />} />
        <Route path="reports" element={<ReportsAnalytics />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
