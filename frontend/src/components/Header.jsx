import "./Header.css";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

function Header({ onCartClick, cartCount = 0 }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <Link to="/" className="logo-link" onClick={closeMenu}>
        <img
          src="/lux-cafe-icon.png"
          alt="Lux Cafe Logo"
          className="navbar-logo"
        />
        <h2>Lux Cafe</h2>
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`nav-menu ${menuOpen ? "open" : ""}`}>
        <nav>
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/menu" onClick={closeMenu}>Menu</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
        </nav>

        <button
          className="cart-button"
          onClick={() => {
            closeMenu();
            onCartClick?.();
          }}
        >
          <span>🛒</span>
          <span>Cart</span>
          <span className="cart-count">{cartCount}</span>
        </button>
      </div>
    </header>
  );
}

export default Header;
