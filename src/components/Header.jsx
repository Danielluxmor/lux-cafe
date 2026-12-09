function Header() {
  return (
    <header className="header">
      <h2>Lux Cafe</h2>

      <nav>
        <a href="#home">Home</a>
        <a href="#menu">Menu</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>

      <button className="cart-button">
        🛒 Cart
      </button>
    </header>
  );
}

export default Header;
