import { Star, Check, ArrowRight, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import { useCart } from "../context/CartContext";
export default function ProductCard({
  product,
  delay = 0,
  variant = "default",
}) {
  const hoverImage = product.hoverImage;
  const { wishlist, toggleWishlist } = useCart();
  const saved = wishlist.includes(product.id);
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  if (variant === "collection") {
    return (
      <Reveal
        as="article"
        className="product-card collection-card"
        delay={delay}
      >
        <img
          loading="lazy"
          src={product.images[0]}
          alt=""
          className="collection-card__background primary-image"
          style={{ objectPosition: product.collectionImagePosition }}
        />
        {hoverImage && (
          <img
            loading="lazy"
            src={hoverImage}
            alt=""
            className="collection-card__background hover-image"
            style={{ objectPosition: product.collectionImagePosition }}
          />
        )}
        <div className="collection-card__blur-layer" aria-hidden="true">
          <img
            src={product.images[0]}
            alt=""
            style={{ objectPosition: product.collectionImagePosition }}
          />
        </div>
        <div className="collection-card__gradient" aria-hidden="true" />
        <Link
          className="collection-card__link"
          to={`/products/${product.slug}`}
          aria-label={`View ${product.name}`}
        />
        <button
          className={`wish ${saved ? "saved" : ""}`}
          onClick={() => toggleWishlist(product.id)}
          aria-label={`${saved ? "Remove" : "Add"} ${product.name} ${saved ? "from" : "to"} wishlist`}
          aria-pressed={saved}
        >
          <Heart fill={saved ? "currentColor" : "none"} />
        </button>
        {product.stock === 0 && (
          <span className="product-stock-badge">Out of Stock</span>
        )}
        <div className="collection-card__content">
          {product.rating && (
            <div className="collection-card__rating">
              <Star fill="currentColor" /> {product.rating}{" "}
              <span>(128 reviews)</span>
            </div>
          )}
          <Link to={`/products/${product.slug}`}>
            <h3>{product.name}</h3>
          </Link>
          <ul>
            {product.benefits.slice(0, 2).map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
          <div className="collection-card__price-row">
            <strong>£{product.price}</strong>
            {product.oldPrice && <s>£{product.oldPrice}</s>}
            {discount > 0 && <span>SAVE {discount}%</span>}
          </div>
          {product.stock === 0 ? (
            <button className="button collection-card__cta" disabled>
              Out of Stock
            </button>
          ) : (
            <Link
              className="button collection-card__cta"
              to={`/products/${product.slug}`}
            >
              Shop Now <ArrowRight />
            </Link>
          )}
        </div>
      </Reveal>
    );
  }
  return (
    <Reveal as="article" className="product-card" delay={delay}>
      <button
        className={`wish ${saved ? "saved" : ""}`}
        onClick={() => toggleWishlist(product.id)}
        aria-label={`${saved ? "Remove" : "Add"} ${product.name} ${saved ? "from" : "to"} wishlist`}
        aria-pressed={saved}
      >
        <Heart fill={saved ? "currentColor" : "none"} />
      </button>
      {product.stock === 0 && (
        <span className="product-stock-badge">Out of Stock</span>
      )}
      <Link className="product-image" to={`/products/${product.slug}`}>
        <img
          loading="lazy"
          src={product.images[0]}
          alt={`${product.name} pillow`}
          className="primary-image"
        />
        {hoverImage && (
          <img loading="lazy" src={hoverImage} alt="" className="hover-image" />
        )}
      </Link>
      <div className="card-content">
        <div className="rating">
          <Star fill="currentColor" /> {product.rating}{" "}
          <span>(128 reviews)</span>
        </div>
        <h3>{product.name}</h3>
        <ul>
          {product.benefits.map((x) => (
            <li key={x}>
              <Check />
              {x}
            </li>
          ))}
        </ul>
        <hr />
        <div className="price-row">
          <div>
            <s>£{product.oldPrice}</s>
            <strong>£{product.price}</strong>
          </div>
          <span>SAVE £10</span>
        </div>
        <Link className="button button-dark" to={`/products/${product.slug}`}>
          Shop Now <ArrowRight />
        </Link>
      </div>
    </Reveal>
  );
}
