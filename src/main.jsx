import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { AdminProvider } from "./context/AdminContext";
import { CustomerAuthProvider } from "./context/CustomerAuthContext";
import App from "./App";
import "./styles/global.css";
import "./styles/cart.css";
import "./styles/admin.css";
import "./styles/admin-categories.css";
import "./styles/viewport-fit.css";
import "./styles/categories.css";
import "./styles/account.css";
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <CartProvider>
        <CustomerAuthProvider>
          <AdminProvider>
            <App />
          </AdminProvider>
        </CustomerAuthProvider>
      </CartProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
