import { useEffect, useState } from "react";

// Opretter en brugerdefineret hook til at håndtere produktdata
export function useProducts() {
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [favorites, setFavorites] = useState(
    () => JSON.parse(localStorage.getItem("favorites")) || []
  );
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 10; // eller 15 etc

  //  Fetch initial data
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products?limit=200");
        const data = await res.json();
        setAllProducts(data.products);
        setCurrentPage(1); // Resetter siden til 1 når nye produkter hentes
      } catch (error) {
        console.error("Fejl ved hentning af data:", error);
      }
    };
    fetchProducts();
  }, []);

  //  Filter og sortering af produkter
  // Denne useEffect kører hver gang search, category, sortBy eller allProducts ændres
  useEffect(() => {
    let result = [...allProducts];

    if (search) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category) {
      result = result.filter((p) => p.category === category);
    }

    if (sortBy === "price") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "alphabetical") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    setFilteredProducts(result);
  }, [search, category, sortBy, allProducts]);

  //  LocalStorage sync
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  //  Favorite toggle
  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((fav) => fav !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  //  Pagination
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  return {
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
  };
}
