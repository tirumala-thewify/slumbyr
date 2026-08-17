import { useCallback, useEffect, useRef, useState } from "react";
import { Minus, Plus, X, ShoppingBag, ShieldCheck, Truck } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function CartDrawer() {
  const { cart, subtotal, drawerOpen, setDrawerOpen, update, remove } =
    useCart();
  const [removing, setRemoving] = useState(null);
  const panel = useRef(null),
    closeButton = useRef(null),
    previous = useRef(null),
    removeTimer = useRef(null);
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const close = useCallback(() => setDrawerOpen(false), [setDrawerOpen]);
  const removeItem = (id) => {
    setRemoving(id);
    clearTimeout(removeTimer.current);
    removeTimer.current = setTimeout(() => {
      remove(id);
      setRemoving(null);
    }, 200);
  };

  useEffect(() => () => clearTimeout(removeTimer.current), []);
  useEffect(() => {
    if (!drawerOpen) return;
    previous.current = document.activeElement;
    closeButton.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        const nodes = panel.current?.querySelectorAll(
          'button,a,[tabindex]:not([tabindex="-1"])',
        );
        if (!nodes?.length) return;
        const first = nodes[0],
          last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("modal-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("modal-open");
      previous.current?.focus();
    };
  }, [close, drawerOpen]);

  if (!drawerOpen) return null;
  return (
    <div
      className="drawer-shell"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        ref={panel}
      >
        <div className="drawer-head">
          <div>
            <p className="eyebrow">Your selection</p>
            <h2 id="cart-title">
              Your Cart <span>({itemCount})</span>
            </h2>
            <small>Reliable shipping · SSL secure checkout</small>
          </div>
          <button ref={closeButton} onClick={close} aria-label="Close cart">
            <X />
          </button>
        </div>
        {cart.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag />
            <h3>Your cart is empty.</h3>
            <p>
              Explore our sleep collection and find the right support for you.
            </p>
            <button className="button button-dark" onClick={close}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <article
                  className={removing === item.id ? "is-removing" : ""}
                  key={item.id}
                >
                  <img src={item.images[0]} alt={`${item.name} pillow`} />
                  <div>
                    <h3>{item.name}</h3>
                    <p>
                      <strong>£{item.price.toFixed(2)}</strong>{" "}
                      <span>each</span>
                    </p>
                    <div className="cart-line-actions">
                      <div className="mini-quantity">
                        <button
                          onClick={() => update(item.id, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus />
                        </button>
                        <span aria-live="polite">{item.quantity}</span>
                        <button
                          onClick={() => update(item.id, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus />
                        </button>
                      </div>
                      <button
                        className="remove"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name} from cart`}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <footer className="drawer-total">
              <p>
                Subtotal <strong key={subtotal}>£{subtotal.toFixed(2)}</strong>
              </p>
              <small>Shipping calculated at checkout.</small>
              <div className="cart-trust">
                <span>
                  <ShieldCheck />
                  SSL Secure
                </span>
                <span>
                  <Truck />
                  Reliable Shipping
                </span>
              </div>
              <button className="button button-dark full">Checkout</button>
              <button className="continue-shopping" onClick={close}>
                Continue shopping
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
