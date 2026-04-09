// src/pages/ProductDetail/ProductDetail.jsx
import { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import styles from "./ProductDetail.module.css";
import { CartContext } from "../../context/CartContext";

export default function ProductDetail() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { dispatch } = useContext(CartContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${productId}`);
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error("Eror when retrieving product", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  if (loading) return <p className={styles.loading}>Indlæser produkt...</p>;
  if (!product)
    return <p className={styles.error}>Produktet blev ikke fundet.</p>;

  return (
    <div className={styles.container}>
      <Link to="/products" className={styles.back}>
        ← Tilbage til produkter
      </Link>

      <div className={styles.card}>
        <img
          src={product.thumbnail}
          alt={product.title}
          className={styles.image}
        />
        <div className={styles.info}>
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <p className={styles.price}>{product.price} kr.</p>
          <p>Rating: ⭐ {product.rating}</p>
          <button
            className={styles.addToCart}
            onClick={() => dispatch({ type: "ADD", payload: product })}
          >
            🛒 Læg i kurv
          </button>
        </div>
      </div>
    </div>
  );
}
