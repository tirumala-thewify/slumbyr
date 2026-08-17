import {
  ArrowRight,
  Phone,
  MessageCircle,
  Mail,
  Heart,
  AlignCenter,
  Snowflake,
  Sparkles,
  Quote,
} from "lucide-react";
import { Link } from "react-router-dom";
import { products, testimonials } from "../data/products";
import Reveal from "./Reveal";
export function ProductFinder() {
  return (
    <Reveal as="section" className="finder wrap">
      <div>
        <p className="eyebrow">A better match</p>
        <h2>Not sure which pillow suits you best?</h2>
        <p>Find the support that matches the way you sleep.</p>
      </div>
      <button className="button button-light">
        Find Your Pillow <ArrowRight />
      </button>
    </Reveal>
  );
}
export function FeaturedProduct() {
  return (
    <section className="split wrap">
      <Reveal direction="left">
        <img
          loading="lazy"
          src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=85"
          alt="Restful bedroom lifestyle"
        />
      </Reveal>
      <Reveal direction="right">
        <p className="eyebrow">Meet The Butterfly</p>
        <h2>Sleep support designed around you.</h2>
        <p>
          The Butterfly combines a sculpted cervical neck ridge, contoured
          profile and adaptive memory foam for serious neck support.
        </p>
        <Link className="text-link" to="/products/the-butterfly">
          Discover The Butterfly <ArrowRight />
        </Link>
      </Reveal>
    </section>
  );
}
export function SleepRange() {
  return (
    <section className="section range" id="range">
      <div className="wrap">
        <Reveal className="section-head left">
          <p className="eyebrow">Explore by need</p>
          <h2>Slumbyr’s Sleep Range</h2>
        </Reveal>
        <div className="range-grid">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <Link to={`/products/${p.slug}`} className="range-card">
                <img loading="lazy" src={p.images[0]} alt="" />
                <span>0{i + 1}</span>
                <div>
                  <p>{p.tag}</p>
                  <h3>{p.name}</h3>
                  <ArrowRight />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
export function BenefitsSection() {
  const b = [
    [Heart, "Comfort", "Materials chosen for a gentler, calmer rest."],
    [
      AlignCenter,
      "Support",
      "Considered shapes that support natural alignment.",
    ],
    [Snowflake, "Cooling", "Breathable surfaces help heat move away."],
    [Sparkles, "Neck Alignment", "Ergonomic support where you need it most."],
  ];
  return (
    <section className="benefits wrap">
      <Reveal className="benefit-image" direction="left">
        <img
          loading="lazy"
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
          alt="Warm and restful modern bedroom"
        />
        <div>Made for better mornings.</div>
      </Reveal>
      <div className="benefit-content">
        <Reveal direction="right">
          <p className="eyebrow">Why Slumbyr</p>
          <h2>
            Awaken Your Best
            <br />
            With Slumbyr
          </h2>
        </Reveal>
        <div className="benefit-list">
          {b.map(([I, t, d], i) => (
            <Reveal key={t} delay={i * 80}>
              <I />
              <p>
                <b>{t}</b>
                <span>{d}</span>
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Testimonials() {
  return (
    <section className="section testimonials">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">Real rest, real stories</p>
          <h2>What Our Customers Say</h2>
        </Reveal>
        <div className="testimonial-grid">
          {testimonials.map((t, i) => (
            <Reveal as="blockquote" key={t.name} delay={i * 80}>
              <Quote />
              <div className="stars">★★★★★</div>
              <p>“{t.quote}”</p>
              <footer>
                {t.name}
                <span>Verified customer</span>
              </footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
export function HelpSection() {
  const d = [
    [Phone, "Call Us", "Speak with our sleep team"],
    [MessageCircle, "Chat With Us", "Start a friendly live chat"],
    [Mail, "Email Us", "We’ll reply within 24 hours"],
  ];
  return (
    <section className="section wrap help">
      <Reveal className="section-head">
        <p className="eyebrow">Here when you need us</p>
        <h2>Need Help Deciding?</h2>
      </Reveal>
      <div>
        {d.map(([I, t, s], i) => (
          <Reveal key={t} delay={i * 80}>
            <button>
              <I />
              <p>
                <b>{t}</b>
                <span>{s}</span>
              </p>
              <ArrowRight />
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
