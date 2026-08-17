import { createContext, useContext, useEffect, useState } from "react";
const CartContext = createContext();
const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};
export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => read("slumbyr-cart", []));
  const [wishlist, setWishlist] = useState(() => read("slumbyr-wishlist", []));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [badgePulse, setBadgePulse] = useState(false);
  useEffect(
    () => localStorage.setItem("slumbyr-cart", JSON.stringify(cart)),
    [cart],
  );
  useEffect(
    () => localStorage.setItem("slumbyr-wishlist", JSON.stringify(wishlist)),
    [wishlist],
  );
  const add = (product, quantity = 1) => {
    setCart((items) => {
      const found = items.find((x) => x.id === product.id);
      return found
        ? items.map((x) =>
            x.id === product.id ? { ...x, quantity: x.quantity + quantity } : x,
          )
        : [...items, { ...product, quantity }];
    });
    setDrawerOpen(true);
    setBadgePulse(true);
    window.setTimeout(() => setBadgePulse(false), 450);
  };
  const update = (id, quantity) =>
    setCart((items) =>
      items.map((x) =>
        x.id === id ? { ...x, quantity: Math.max(1, quantity) } : x,
      ),
    );
  const remove = (id) => setCart((items) => items.filter((x) => x.id !== id));
  const toggleWishlist = (id) =>
    setWishlist((items) =>
      items.includes(id) ? items.filter((x) => x !== id) : [...items, id],
    );
  const count = cart.reduce((n, x) => n + x.quantity, 0);
  const subtotal = cart.reduce((n, x) => n + x.price * x.quantity, 0);
  return (
    <CartContext.Provider
      value={{
        cart,
        add,
        update,
        remove,
        count,
        subtotal,
        drawerOpen,
        setDrawerOpen,
        badgePulse,
        wishlist,
        toggleWishlist,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext);
