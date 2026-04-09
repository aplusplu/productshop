import ProductCard from "../ProductCard/ProductCard";
import styles from "./ProductList.module.css";

//fa produktliste komponent fra 
export default function ProductList({ products, favorites, toggleFavorite }) {
  return (
    <div className={styles.grid}>
      {products.map((product) => ( // Itererer over produkter og opretter et kort for hvert produkt
        <ProductCard
          key={product.id}  
          product={product}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
        />
      ))}
    </div>
  );
}
