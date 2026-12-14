
import { useState } from "react";

function Header({ onCartClick, cartCount = 0 }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <a href="#home" className="logo-link" onClick={closeMenu}>
        <img
          src="/lux-cafe-icon.png"
          alt="Lux Cafe Logo"
          className="navbar-logo"
        />
        <h2>Lux Cafe</h2>
      </a>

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
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#menu" onClick={closeMenu}>Menu</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <button
          className="cart-button"
          onClick={() => {
            closeMenu();
            onCartClick();
          }}
        >
          🛒 Cart ({cartCount})
        </button>
      </div>
    </header>
  );
}

export default Header;
