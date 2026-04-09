
import { useProducts } from "../../data/useProducts";
import ProductList from "../../components/ProductList/ProductList";

export default function Favorites() {
  const { allProducts, favorites, toggleFavorite } = useProducts();

  const favoriteProducts = allProducts.filter((product) =>
    favorites.includes(product.id)
  );

  return (
    <div>
      <h2>Mine Favoritter ({favoriteProducts.length})</h2>
      <ProductList
        products={favoriteProducts}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
      />
    </div>
  );
}
