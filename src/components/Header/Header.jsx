import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import { ShoppingCart } from "lucide-react";
import styles from "./Header.module.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cart } = useContext(CartContext);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.leftWrapper}>
        {/* Mobile: Cart icon */}
        <Link to="/cart" className={styles.cartIconMobile}>
          <ShoppingCart size={22} />
          {cartCount > 0 && (
            <span className={styles.cartCount}>{cartCount}</span>
          )}
        </Link>

        <div className={styles.logo}>
          <h1>🛍️ Ionut's Webshop</h1>
        </div>
      </div>

      {/* Desktop Nav */}
      <nav className={styles.navDesktop}>
        <Link to="/">Home</Link>
        <Link to="/products">Produkter</Link>
        <Link to="/favorites">Favoritter</Link>
        <Link to="/about">Om os</Link> {/* bare mistet at tilfoj den link in i, i gar */}
        <Link to="/cart" className={styles.cartIconDesktop}>
          <ShoppingCart size={22} />
          {cartCount > 0 && (
            <span className={styles.cartCount}>{cartCount}</span>
          )}
        </Link>
      </nav>

      {/* Burger */}
      <div
        className={`${styles.burger} ${menuOpen ? styles.open : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
        <span />
      </div>

      {/* Sidebar Mobile */}
      <div className={`${styles.sidebar} ${menuOpen ? styles.active : ""}`}>
        <Link to="/" onClick={closeMenu}>
          Home
        </Link>
        <Link to="/products" onClick={closeMenu}>
          Produkter
        </Link>
        <Link to="/favorites" onClick={closeMenu}>
          Favoritter
        </Link>
        <Link to="/cart" onClick={closeMenu}>
          Kurv
        </Link>
      </div>

      {menuOpen && <div className={styles.overlay} onClick={closeMenu}></div>}
    </header>
  );
}
