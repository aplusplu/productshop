
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>
        &copy; {new Date().getFullYear()} Ionut's Webshop™ – Alle rettigheder
        forbeholdes.
      </p>
      <p>Designet med React</p>
    </footer>
  );
}
