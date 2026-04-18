import { useState } from "react";
import { Link } from "react-router-dom";

export const Navbar = ({
  theme,
  toggleTheme,
  cartCount,
  favoritesCount,
  openCart,
  openWishlist,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo" onClick={closeMenu}>
          Aurelium
        </Link>

        <button
          className={`menu-toggle ${menuOpen ? "active-toggle" : ""}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`nav-panel ${menuOpen ? "show-menu" : ""}`}>
          <ul className="nav-links">
            <li>
              <Link to="/" onClick={closeMenu}>Home</Link>
            </li>
            <li>
              <a href="#categories" onClick={closeMenu}>Collections</a>
            </li>
            <li>
              <a href="#products" onClick={closeMenu}>Shop</a>
            </li>
            <li>
              <Link to="/orders" onClick={closeMenu}>Orders</Link>
            </li>
            <li>
              <Link to="/auth" onClick={closeMenu}>Account</Link>
            </li>
          </ul>

          <div className="nav-actions">
            <button
              className="theme-icon-btn"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            >
              {theme === "light" ? "🌙" : "☀️"}
            </button>

            <button className="nav-btn subtle-btn" onClick={openWishlist}>
              Wishlist <span className="nav-count">{favoritesCount}</span>
            </button>

            <button className="nav-btn subtle-btn" onClick={openCart}>
              Cart <span className="nav-count">{cartCount}</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};