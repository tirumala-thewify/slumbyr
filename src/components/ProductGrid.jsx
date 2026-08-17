import ProductCard from "./ProductCard";
import Reveal from "./Reveal";
import { products } from "../data/products";
export default function ProductGrid() {
  return (
    <section className="section wrap" id="pillows">
      <Reveal className="section-head">
        <p className="eyebrow">Rest, your way</p>
        <h2>Find the Perfect Slumbyr Pillow for You</h2>
        <p>Purposeful support for every sleeping style.</p>
      </Reveal>
      <div className="product-grid">
        {products.map((p, i) => (
          <ProductCard product={p} delay={i * 80} key={p.id} />
        ))}
      </div>
    </section>
  );
}
