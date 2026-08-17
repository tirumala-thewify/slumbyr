import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow light">Thoughtful comfort, nightly</p>
        <h1>
          Better support.
          <br />
          <em>Better sleep.</em>
        </h1>
        <p>
          With a focus on quality and design, Slumbyr curates products that
          enhance your everyday.
        </p>
        <div className="hero-product">
          <span>
            The Butterfly <b>£59.99</b>
          </span>
          <Link className="button button-light" to="/products/the-butterfly">
            Shop Now <ArrowRight />
          </Link>
        </div>
        <small>
          <Star fill="currentColor" /> Rated 4.8 by happy sleepers
        </small>
      </div>
      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1400&q=90"
          alt="Calm, premium bedroom with Slumbyr pillows"
        />
        <div className="image-note">
          <span>01</span>
          <p>
            Adaptive support
            <br />
            <b>Made for deeper rest</b>
          </p>
        </div>
      </div>
    </section>
  );
}
