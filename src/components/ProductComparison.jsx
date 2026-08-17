import { useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { products } from "../data/products";
import Reveal from "./Reveal";
const specs = Object.fromEntries(
  products.map((product) => [product.id, product.comparison]),
);
export default function ProductComparison() {
  const [selected, setSelected] = useState([]),
    [open, setOpen] = useState(false);
  const toggle = (id) =>
    setSelected((s) =>
      s.includes(id)
        ? s.filter((x) => x !== id)
        : s.length < 3
          ? [...s, id]
          : s,
    );
  const chosen = products.filter((p) => selected.includes(p.id));
  return (
    <Reveal as="section" className="compare wrap">
      <div>
        <p className="eyebrow">Compare your comfort</p>
        <h2>Choose up to three pillows</h2>
      </div>
      <div className="compare-picks">
        {products.map((p) => (
          <label key={p.id}>
            <input
              type="checkbox"
              checked={selected.includes(p.id)}
              disabled={!selected.includes(p.id) && selected.length === 3}
              onChange={() => toggle(p.id)}
            />
            <img src={p.images[0]} alt="" />
            <span>{p.name}</span>
          </label>
        ))}
      </div>
      <button
        className="button button-dark"
        disabled={selected.length < 2}
        onClick={() => setOpen(true)}
      >
        Compare {selected.length || ""} Products <ArrowRight />
      </button>
      {open && (
        <div
          className="compare-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="compare-title"
        >
          <div>
            <button
              className="finder-close"
              onClick={() => setOpen(false)}
              aria-label="Close comparison"
            >
              <X />
            </button>
            <p className="eyebrow">Side by side</p>
            <h2 id="compare-title">Pillow comparison</h2>
            <div className="compare-table">
              {chosen.map((p) => (
                <article key={p.id}>
                  <img src={p.images[0]} alt="" />
                  <h3>{p.name}</h3>
                  <strong>£{p.price}</strong>
                  {["Best for", "Support", "Sleep position", "Cooling"].map(
                    (label, i) => (
                      <p key={label}>
                        <span>{label}</span>
                        {specs[p.id][i]}
                      </p>
                    ),
                  )}
                  <p>
                    <span>Key benefit</span>
                    {p.benefits[0]}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}
    </Reveal>
  );
}
