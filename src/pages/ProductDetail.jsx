/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";
import {
  ProductGallery,
  PurchasePanel,
} from "../components/ProductDetailParts";
import ProductCard from "../components/ProductCard";
import Accordion from "../components/Accordion";
import { Check } from "lucide-react";
import { useCart } from "../context/CartContext";
import NotFound from "./NotFound";
const stories = [
  [
    "A neck ridge that actually supports your neck",
    "The raised ridge is the defining feature, designed to meet the natural curve of your cervical spine, filling the space most pillows ignore.",
  ],
  [
    "Alignment that lets you recover",
    "The contoured shape keeps your head, neck and spine in one neutral position, whether you sleep on your back or your side.",
  ],
  [
    "Adaptive memory foam that holds its support",
    "High-density memory foam moulds to the unique shape of your head and neck, then springs back to shape.",
  ],
  [
    "Designed for back and side sleepers",
    "The dual-contour profile suits both back and side sleepers.",
  ],
];
const faq = [
  {
    title: "Shipping",
    content:
      "Free reliable shipping is included. Tracking details are provided when your order is dispatched.",
  },
  {
    title: "Returns",
    content:
      "Flexible returns are available. Final policy timing will be confirmed before launch.",
  },
  {
    title: "Warranty",
    content:
      "Warranty information is currently a catalogue placeholder and will be updated with the final product policy.",
  },
  {
    title: "Product details",
    content:
      "High-density adaptive memory foam with a contoured profile and removable washable cover.",
  },
  {
    title: "Care instructions",
    content:
      "Remove and wash the outer cover according to its care label. The foam core should not be machine washed.",
  },
];
export default function ProductDetail() {
  const { slug } = useParams(),
    product = products.find((p) => p.slug === slug);
  const { add } = useCart();
  const [recent, setRecent] = useState([]),
    [mobileBar, setMobileBar] = useState(false),
    [active, setActive] = useState("overview");
  useEffect(() => {
    if (!product) return;
    const stored = JSON.parse(
      localStorage.getItem("slumbyr-recent") || "[]",
    ).filter((id) => id !== product.id);
    const next = [product.id, ...stored].slice(0, 4);
    localStorage.setItem("slumbyr-recent", JSON.stringify(next));
    setRecent(stored.slice(0, 4));
  }, [product]);
  useEffect(() => {
    if (!product) return;
    const purchase = document.querySelector(".purchase");
    const observer = new IntersectionObserver(
      ([entry]) => setMobileBar(!entry.isIntersecting),
      { threshold: 0.1 },
    );
    if (purchase) observer.observe(purchase);
    return () => observer.disconnect();
  }, [product]);
  useEffect(() => {
    const ids = ["overview", "benefits", "details", "reviews", "faq"];
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-35% 0px -55%" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [product]);
  if (!product) return <NotFound />;
  const related = products.filter((p) => p.id !== product.id).slice(0, 3),
    recentProducts = products.filter((p) => recent.includes(p.id));
  return (
    <>
      <nav className="product-subnav" aria-label="Product sections">
        {[
          ["overview", "Overview"],
          ["benefits", "Benefits"],
          ["details", "Details"],
          ["reviews", "Reviews"],
          ["faq", "FAQ"],
        ].map(([id, label]) => (
          <a className={active === id ? "active" : ""} href={`#${id}`} key={id}>
            {label}
          </a>
        ))}
      </nav>
      <section className="product-top wrap" id="overview">
        <div className="breadcrumbs">
          <Link to="/">Home</Link> / Pillows / {product.name}
        </div>
        <div className="product-layout">
          <ProductGallery product={product} />
          <PurchasePanel product={product} />
        </div>
      </section>
      <section className="story section" id="details">
        <div className="wrap">
          <div className="section-head left">
            <p className="eyebrow">Purpose-built support</p>
            <h2>
              The orthopaedic memory foam pillow built for serious neck pain
            </h2>
          </div>
          <div className="story-grid">
            {stories.map(([h, p], i) => (
              <article key={h}>
                <span>0{i + 1}</span>
                <h3>{h}</h3>
                <p>{p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="feature-block wrap" id="benefits">
        <div>
          <p className="eyebrow">Every detail considered</p>
          <h2>Why customers choose it</h2>
        </div>
        <div>
          {[
            "Sculpted neck ridge",
            "Contoured profile",
            "High-density memory foam",
            "Pressure support",
            "Removable washable cover",
          ].map((x) => (
            <span key={x}>
              <Check />
              {x}
            </span>
          ))}
        </div>
      </section>
      <section className="who" id="reviews">
        <div className="wrap">
          <p className="eyebrow light">Who it’s for</p>
          <h2>
            For anyone who lives with neck pain, stiffness or tension—and is
            tired of waking up worse than they went to bed.
          </h2>
        </div>
      </section>
      <section className="section wrap faq-section" id="faq">
        <div className="section-head left">
          <p className="eyebrow">Good to know</p>
          <h2>Product questions</h2>
        </div>
        <Accordion items={faq} />
      </section>
      <section className="section wrap">
        <div className="section-head">
          <p className="eyebrow">Keep exploring</p>
          <h2>You may also like</h2>
        </div>
        <div className="product-grid related">
          {related.map((p, i) => (
            <ProductCard delay={i * 80} key={p.id} product={p} />
          ))}
        </div>
      </section>
      {recentProducts.length > 0 && (
        <section className="section wrap recently">
          <div className="section-head left">
            <p className="eyebrow">Continue exploring</p>
            <h2>Recently viewed</h2>
          </div>
          <div className="product-grid related">
            {recentProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
      <div className={`mobile-cart-bar ${mobileBar ? "show" : ""}`}>
        <div>
          <b>{product.name}</b>
          <span>£{product.price}</span>
        </div>
        <button
          className="button button-dark"
          disabled={product.stock === 0}
          onClick={() => add(product, 1)}
        >
          {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </>
  );
}
