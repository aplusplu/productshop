
import styles from "./Home.module.css";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className={styles.home}>
      <div className={styles.hero}>
        <h1>Velkommen til min egne webshop!</h1>
        <p>
          Udforsk produkter, find dine favoritter og oplev moderne webdesign med
          React.
        </p>
        <Link to="/products" className={styles.cta}>
          Se Produkter
        </Link>
      </div>
    </section>
  );
}
