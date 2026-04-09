
import styles from "./FilterPanel.module.css";

export default function FilterPanel({
  search,
  setSearch,
  category,
  setCategory,
  sortBy,
  setSortBy,
  allProducts,
}) {
  // Finder unikke kategorier fra alle produkter
  const categories = [...new Set(allProducts.map((p) => p.category))];

  return (
    <div className={styles.panel}>
      <input
        type="text"
        placeholder="Søg produkter..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {/* Dropdown for at vælge kategori */}
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">Alle kategorier</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
      {/* Dropdown for sorteringsvalg */}
      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="">Sorter</option>
        <option value="alphabetical">Alfabetisk</option>
        <option value="price">Pris</option>
      </select>
    </div>
  );
}
