
import styles from "./ProductCard.module.css";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";

export default function ProductCard({ product, toggleFavorite, favorites }) {
  const { dispatch } = useContext(CartContext); // Henter dispatch fra CartContext for at kunne tilføje varer til kurven
  const isFavorite = favorites.includes(product.id); // Tjekker om produktet er i favoritterne

  return (
    <div className={styles.cardWrapper}>
      {/* Klik åbner produktsiden */}
      <Link to={`/products/${product.id}`} className={styles.card}>
        <img src={product.thumbnail} alt={product.title} />
        <h3>{product.title}</h3>
        <span className={styles.price}>{product.price} kr.</span>
      </Link>
      <button
        onClick={() => toggleFavorite(product.id)}
        className={styles.favoriteBtn}
        aria-label="Tilføj til favoritter"
      >
        {isFavorite ? "❤️" : "🤍"}
      </button>
      
      <button
        onClick={() =>
          dispatch({ type: "ADD", payload: { ...product, quantity: 1 } }) // Tilføjer produktet til kurven med en standard mængde på 1
        }
        className={styles.cartBtn}
        aria-label="Læg i kurv" // 'accesibility' - aria-label bruges til skærmlæsere – så blinde brugere ved, hvad knappen gør
      >
        🛒
      </button>
    </div>
  );
}
