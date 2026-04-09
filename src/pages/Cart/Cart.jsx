
import { useContext, useState } from "react";
import { CartContext } from "../../context/CartContext";
import styles from "./Cart.module.css";

export default function Cart() {
  const { cart, dispatch } = useContext(CartContext);
  const [discountCode, setDiscountCode] = useState("");
  const [appliedCode, setAppliedCode] = useState(null); // til at holde styr på anvendte rabatkoder
  const [discountAmount, setDiscountAmount] = useState(0); // til at holde styr på rabatbeløbet

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0); // beregner den samlede pris i kurven

  const handleApplyDiscount = () => {
    if (appliedCode) return; //   tjekker om der allerede er anvendt en rabatkode
    if (discountCode === "SAVE10") {
      setDiscountAmount(total * 0.1);
      setAppliedCode("SAVE10");
    } else if (discountCode === "FREESHIP") {
      setDiscountAmount(20); // bare en fast rabat
      setAppliedCode("FREESHIP");
    } else {
      alert("Ugyldig rabatkode."); //ellers viser en fejlmeddelelse
    }
  };

  const totalAfterDiscount = (total - discountAmount).toFixed(2); // beregner den samlede pris efter rabat

  return (
    <div className={styles.cart}>
      <h1>KURV</h1>

      <div className={styles.cartGrid}>
        <div className={styles.cartItems}>
          {cart.length === 0 ? (
            <p>Din kurv er tom.</p>
          ) : (
            cart.map(
              (
                item // mapper over kurven og viser hver vare
              ) => (
                <div key={item.id} className={styles.cartItem}>
                  {" "}
                  
                  <img src={item.thumbnail} alt={item.title} /> {/* viser thumbnail for hver vare */}
                  <div className={styles.cartDetails}>
                    {" "}
                    
                    <h3>{item.title}</h3>
                    <p>{item.price} kr.</p>
                    <div className={styles.quantityControls}>
                      <button
                        onClick={
                          () => dispatch({ type: "DECREASE", payload: item.id }) // reducerer antallet af varer
                        }
                      >
                        -
                      </button>
                      <span>{item.quantity}</span> {/* viser antallet af varer i kurven */}
                      <button
                        onClick={() => dispatch({ type: "ADD", payload: item })} //payload er hele item, så vi kan tilføje flere af samme vare
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={
                        () => dispatch({ type: "REMOVE", payload: item.id }) //dispatcher for at fjerne varen fra kurven
                      }
                    >
                      🗑️ Slet
                    </button>
                  </div>
                </div>
              )
            )
          )}
        </div>

        <div className={styles.cartForm}>
          <p className={styles.rabatInfo}>
            💡 Tilgængelige rabatkoder: <strong>SAVE10</strong> (10%) eller 
            <strong>FREESHIP</strong> (-20 kr.)
          </p>

          <div className={styles.rabatForm}>
            <input
              type="text"
              placeholder="Rabatkupon..."
              value={discountCode}
              onChange={(e) => setDiscountCode(e.target.value)} // opdaterer rabatkode input
            />
            <button onClick={handleApplyDiscount}>Anvend rabat</button>
          </div>

          <form>
            {" "}
            
            <label>
              Fornavn
              <input type="text" placeholder="Fornavn" />
            </label>
            <label>
              Efternavn
              <input type="text" placeholder="Efternavn" />
            </label>
            <label>
              Adresse
              <input type="text" placeholder="Adresse" />
            </label>
            <label>
              Email
              <input type="email" placeholder="Email" />
            </label>
          </form>

          <div className={styles.total}>
            <p>Subtotal: {total.toFixed(2)} kr.</p> {/* // viser subtotalen */}
            <p>Rabat: -{discountAmount.toFixed(2)} kr.</p>
            <h2>Total: {totalAfterDiscount} kr.</h2> 
            {/* viser den samlede pris efter rabat */}
          </div>

          <button className={styles.buyBtn}>KØB</button>
        </div>
      </div>
    </div>
  );
}
