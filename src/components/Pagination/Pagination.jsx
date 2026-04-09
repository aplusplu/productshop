import styles from "./Pagination.module.css";

export default function Pagination({ total, currentPage, setCurrentPage }) {
  const productsPerPage = 15; // Antal produkter pr. side
  const totalPages = Math.ceil(total / productsPerPage);

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className={styles.pagination}>
      {pages.map((page) => (
        <button
          key={page}
          className={page === currentPage ? styles.active : ""}
          onClick={() => setCurrentPage(page)}
        >
          {page}
        </button>
      ))}
    </div>
  );
}
