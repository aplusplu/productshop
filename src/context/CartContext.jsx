
// Opretter en delt "indkøbskurv"-kontekst, så hele app'en kan tilgå kurven
import { createContext, useReducer, useEffect } from "react"; // Importerer nødvendige hooks og funktioner fra React

export const CartContext = createContext();

const initialState = JSON.parse(localStorage.getItem("cart")) || []; // // Henter den gemte kurv fra localStorage, eller starter med en tom kurv
// Hvis der ikke er nogen gemt kurv, starter vi med en tom array

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD":
      const exists = state.find((item) => item.id === action.payload.id); //  Tjekker om varen allerede findes i kurven
      // Hvis varen findes, øges antal. Ellers tilføj den.
      if (exists) {
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      } else {
        return [...state, { ...action.payload, quantity: 1 }]; //
      }

    case "REMOVE": // Fjerner varen helt 
      return state.filter((item) => item.id !== action.payload);

    case "DECREASE": // Sænker antal. Hvis antal = 0, fjernes varen
      return state
        .map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0);

    case "CLEAR":
      return [];

    default:
      return state;
  }
}
// Gør kurven tilgængelig i hele app'en og opdaterer localStorage når kurven ændres
export function CartProvider({ children }) { // Opretter en CartProvider-komponent
  const [cart, dispatch] = useReducer(cartReducer, initialState); //  Bruger useReducer til at håndtere kurvens tilstand

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart)); // Opdaterer localStorage med den aktuelle kurv
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, dispatch }}> {/* // Giver adgang til kurven og dispatch-funktionen via konteksten */}
      {children}
    </CartContext.Provider>
  );
}
