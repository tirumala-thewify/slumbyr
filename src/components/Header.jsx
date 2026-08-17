import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Search, ShoppingBag, Menu, X, ArrowRight } from "lucide-react";
import { products } from "../data/products";
import { activeCategories } from "../data/categories";
import { useCart } from "../context/CartContext";
import AccountDropdown from "./account/AccountDropdown";
export default function Header() {
  const [menu, setMenu] = useState(false),
    [search, setSearch] = useState(false),
    [query, setQuery] = useState(""),
    [active, setActive] = useState(0),
    [scrolled, setScrolled] = useState(false);
  const input = useRef(null);
  const { count, setDrawerOpen, badgePulse } = useCart();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!search) return;
    const onKey = (e) => {
      if (e.key === "Escape") setSearch(false);
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((x) => Math.min(x + 1, results.length - 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((x) => Math.max(x - 1, 0));
      }
      if (e.key === "Enter" && results[active])
        document.getElementById(`search-result-${results[active].id}`)?.click();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });
  const term = query.trim().toLowerCase();
  const results = term
    ? products.filter((p) =>
        [p.name, p.tag, p.description, ...p.benefits]
          .join(" ")
          .toLowerCase()
          .includes(term),
      )
    : products;
  return (
    <>
      <header className={scrolled ? "scrolled" : ""}>
        <div className="nav wrap">
          <Link className="logo" to="/">
            Slumbyr<span>.</span>
          </Link>
          <nav className={menu ? "open" : ""} aria-label="Main navigation">
            <NavLink to="/" end onClick={() => setMenu(false)}>
              Home
            </NavLink>
            {activeCategories.slice(0, 3).map((category) => (
              <NavLink
                to={`/category/${category.slug}`}
                onClick={() => setMenu(false)}
                key={category.id}
              >
                {category.name}
              </NavLink>
            ))}
            <div className="nav-more">
              <button>More</button>
              <div>
                {activeCategories.slice(3).map((category) => (
                  <NavLink
                    to={`/category/${category.slug}`}
                    onClick={() => setMenu(false)}
                    key={category.id}
                  >
                    {category.name}
                  </NavLink>
                ))}
                <a href="/#footer">Help &amp; policies</a>
              </div>
            </div>
          </nav>
          <div className="actions">
            <button
              aria-label="Search products"
              onClick={() => {
                setSearch(true);
                setActive(0);
              }}
            >
              <Search />
            </button>
            <AccountDropdown />
            <button
              aria-label={`Open cart with ${count} items`}
              onClick={() => setDrawerOpen(true)}
              className={`cart ${badgePulse ? "pulse" : ""}`}
            >
              <ShoppingBag />
              <b>{count}</b>
            </button>
            <button
              className="menu"
              aria-label="Toggle menu"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      {search && (
        <div
          className="search-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="search-title"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSearch(false);
          }}
        >
          <button
            className="close"
            onClick={() => setSearch(false)}
            aria-label="Close search"
          >
            <X />
          </button>
          <div>
            <p className="eyebrow">Discover your comfort</p>
            <h2 id="search-title">What are you looking for?</h2>
            <label className="searchbox">
              <Search />
              <span className="sr-only">Search products</span>
              <input
                ref={input}
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                placeholder="Search names, benefits or categories…"
              />
            </label>
            <div className="search-hint">
              Use ↑ ↓ to navigate, Enter to open, Esc to close
            </div>
            <div className="results">
              {results.length ? (
                results.map((p, i) => (
                  <Link
                    className={active === i ? "selected" : ""}
                    id={`search-result-${p.id}`}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => setSearch(false)}
                    to={`/products/${p.slug}`}
                    key={p.id}
                  >
                    <img src={p.images[0]} alt="" />
                    <div>
                      <b>{p.name}</b>
                      <span>{p.tag}</span>
                    </div>
                    <strong>£{p.price}</strong>
                    <ArrowRight />
                  </Link>
                ))
              ) : (
                <p className="no-results">No products found.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
