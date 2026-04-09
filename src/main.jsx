import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";


import { BrowserRouter } from "react-router-dom";


import { CartProvider } from "./context/CartContext.jsx";

// ReactDOM.createRoot er brukes til at initialisere React-appen og forbinde den til et DOM-element.
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CartProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </CartProvider>
  </React.StrictMode>   // React.StrictMode er brugt til at aktivere ekstra kontroller og advarsler i udviklingsmiljøet. Det hjælper med at finde potentielle problemer i koden ved at aktivere ekstra checks og advarsler. Det påvirker ikke den endelige produktion
);
