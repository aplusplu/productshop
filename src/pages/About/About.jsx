
import styles from "./About.module.css";

export default function About() {
  return (
    <div className={styles.about}>
      <h2>Om Projektet</h2>
      <p>
        Dette webshop er lavet som en semesteropgave.
        Formålet er at lære filtrering, sortering, routing og favoritlogik i
        praksis med et moderne, mobilvenligt design.
      </p>
      <p>
        Udviklet med kærlighed af en passioneret frontend-studerende, inspireret
        af moderne-design og UI-trends.
      </p>
    </div>
  );
}
