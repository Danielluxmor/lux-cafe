import "./App.css";
import { useState } from "react";

import Header from "./components/Header";
import MenuPage from "./pages/MenuPage";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./components/Cart";

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const handleAddToCart = (item) => {
    const newItem = {
      ...item,
      cartId: Date.now() + Math.random(),
      totalPrice: item.totalPrice ?? item.price,
      quantity: 1,
    };

    setCartItems((previousItems) => [
      ...previousItems,
      newItem,
    ]);
  };

  const handleIncrease = (cartId) => {
    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.cartId === cartId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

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

  const handleRemove = (cartId) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.cartId !== cartId)
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <>
      <Header
        onCartClick={() => setShowCart(true)}
        cartCount={cartCount}
      />

      <section
        id="home"
        className="home-section"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.55)),
            url("https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1920")
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
        }}
      >
        <p style={{ color: "#f5d6b8", letterSpacing: "4px" }}>
          WELCOME TO LUX CAFE
        </p>

        <h1 style={{ color: "white", fontSize: "52px" }}>
          Every Cup Tells a Story.
        </h1>

        <p style={{ color: "#f5f0eb", fontSize: "18px" }}>
          Fresh Coffee. Delicious Food. Cozy Moments.
        </p>

        <a href="#menu">Explore Our Menu</a>
      </section>

      <MenuPage
        onAddToCart={handleAddToCart}
      />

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
  );
}
