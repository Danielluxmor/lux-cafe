function Header({ onCartClick, cartCount = 0 }) {
  return (
    <header className="header">
      <a href="#home" className="logo-link">
        <img
          src="/lux-cafe-icon.png"
          alt="Lux Cafe Logo"
          className="navbar-logo"
        />
        <h2>Lux Cafe</h2>
      </a>

      <nav>
        <a href="#home">Home</a>
        <a href="#menu">Menu</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>

      <button className="cart-button" onClick={onCartClick}>
        🛒 Cart ({cartCount})
      </button>
    </header>
  );
}

export default Header;