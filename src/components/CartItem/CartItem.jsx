import styles from "./CartItem.module.css";

export default function CartItem({ item, onRemove }) {
  return (
    <div className={styles.item}>
      <img src={item.thumbnail} alt={item.title} />
      <div className={styles.info}>
        <h3>{item.title}</h3>
        <p>{item.price} kr.</p>
        <button onClick={() => onRemove(item.id)}>🗑️ Șterge</button>
      </div>
    </div>
  );
}
