import { useEffect, useRef, useState } from "react";
import {
  Minus,
  Plus,
  Truck,
  Headphones,
  ShieldCheck,
  RefreshCw,
  PackageCheck,
  MapPin,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  Heart,
} from "lucide-react";
import { useCart } from "../context/CartContext";
export function ProductGallery({ product }) {
  const [active, setActive] = useState(0),
    [zoom, setZoom] = useState(false);
  const start = useRef(0);
  const move = (delta) =>
    setActive(
      (i) => (i + delta + product.images.length) % product.images.length,
    );
  useEffect(() => {
    if (!zoom) return;
    const key = (e) => {
      if (e.key === "Escape") setZoom(false);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  });
  return (
    <>
      <div className="gallery">
        <button
          className="gallery-main-button"
          onClick={() => setZoom(true)}
          aria-label="Open larger product image"
          onTouchStart={(e) => (start.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const d = e.changedTouches[0].clientX - start.current;
            if (Math.abs(d) > 45) move(d < 0 ? 1 : -1);
          }}
        >
          <img
            key={product.images[active]}
            className="gallery-main"
            src={product.images[active]}
            alt={`${product.name} view ${active + 1}`}
          />
          <span>Click to enlarge</span>
        </button>
        <div role="tablist" aria-label="Product images">
          {product.images.map((im, i) => (
            <button
              role="tab"
              aria-selected={active === i}
              className={active === i ? "active" : ""}
              onClick={() => setActive(i)}
              key={im}
            >
              <img src={im} alt={`${product.name} thumbnail ${i + 1}`} />
            </button>
          ))}
        </div>
      </div>
      {zoom && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} image viewer`}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setZoom(false);
          }}
        >
          <button
            className="lightbox-close"
            onClick={() => setZoom(false)}
            aria-label="Close image viewer"
          >
            <X />
          </button>
          <button onClick={() => move(-1)} aria-label="Previous image">
            <ChevronLeft />
          </button>
          <img
            src={product.images[active]}
            alt={`${product.name} enlarged view ${active + 1}`}
          />
          <button onClick={() => move(1)} aria-label="Next image">
            <ChevronRight />
          </button>
        </div>
      )}
    </>
  );
}
export function PurchasePanel({ product }) {
  const [qty, setQty] = useState(1),
    [added, setAdded] = useState(false);
  const { add, wishlist, toggleWishlist } = useCart();
  const outOfStock = product.stock === 0;
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  const addItem = () => {
    add(product, qty);
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1300);
  };
  const perks = [
    [Truck, "Free Shipping"],
    [Headphones, "24/7 Support"],
    [MapPin, "Ships from USA"],
    [ShieldCheck, "SSL Secure"],
    [PackageCheck, "Reliable Shipping"],
    [RefreshCw, "Flexible Returns"],
  ];
  const saved = wishlist.includes(product.id);
  return (
    <div className="purchase">
      <button
        className={`detail-wish ${saved ? "saved" : ""}`}
        onClick={() => toggleWishlist(product.id)}
        aria-pressed={saved}
      >
        <Heart fill={saved ? "currentColor" : "none"} />
        {saved ? "Saved" : "Save for later"}
      </button>
      <p className="eyebrow">Orthopaedic collection</p>
      <div className="stars">
        ★★★★★ <span>{product.rating} · 128 reviews</span>
      </div>
      <h1>{product.name}</h1>
      <p className="detail-price">£{product.price}</p>
      <p className="lede">{product.description}</p>
      <ul>
        {product.benefits.map((b) => (
          <li key={b}>
            <Check />
            {b}
          </li>
        ))}
      </ul>
      <label>Quantity</label>
      <div className="quantity">
        <button
          onClick={() => setQty(Math.max(1, qty - 1))}
          aria-label="Decrease quantity"
        >
          <Minus />
        </button>
        <span>{qty}</span>
        <button onClick={() => setQty(qty + 1)} aria-label="Increase quantity">
          <Plus />
        </button>
      </div>
      <button
        className={`button button-dark full add-button ${added ? "added" : ""}`}
        onClick={addItem}
        disabled={outOfStock}
      >
        {outOfStock
          ? "Out of Stock"
          : added
            ? "✓ Added"
            : `Add to Cart — £${(product.price * qty).toFixed(2)}`}
      </button>
      <button className="button button-outline full" disabled={outOfStock}>
        Buy Now
      </button>
      <div className="perks">
        {perks.map(([I, t]) => (
          <span key={t}>
            <I />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
