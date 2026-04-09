import { useProducts } from "../../data/useProducts";
import FilterPanel from "../../components/FilterPanel/FilterPanel";
import ProductList from "../../components/ProductList/ProductList";
import Pagination from "../../components/Pagination/Pagination";
import CategoryChart from "../../components/CategoryChart/CategoryChart";

export default function Products() {
  const {
    paginatedProducts,
    filteredProducts,
    search,
    setSearch,
    category,
    setCategory,
    sortBy,
    setSortBy,
    favorites,
    toggleFavorite,
    currentPage,
    setCurrentPage,
    allProducts,
  } = useProducts();

  return (
    <div>
      <FilterPanel
        search={search} // Søgning efter produkter
        setSearch={setSearch} // Funktion til at opdatere søgefeltet
        category={category} // Valgt kategori for filtrering
        setCategory={setCategory} // Funktion til at opdatere kategori
        sortBy={sortBy}
        setSortBy={setSortBy} // Funktion til at opdatere sorteringsvalg
        allProducts={allProducts}
      />
      <p>{filteredProducts.length} produkter fundet</p>{" "}
      {/* Antal produkter der matcher søgning og filter */}
      <ProductList
        products={paginatedProducts}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
      />
      <Pagination
        total={filteredProducts.length}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
      <CategoryChart products={filteredProducts} />
    </div>
  );
}
