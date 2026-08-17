import { Heart, ShoppingBag, Star, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import AccountEmptyState from "../../components/account/AccountEmptyState";
import { useCart } from "../../context/CartContext";
import { products } from "../../data/products";

export default function Wishlist() {
  const { wishlist, toggleWishlist, add } = useCart();
  const saved = products.filter((product) => wishlist.includes(product.id));
  return (
    <div className="account-page">
      <p className="eyebrow">Saved for later</p>
      <h1>Wishlist</h1>
      <p className="account-lead">A quiet place for the comfort you love.</p>
      {!saved.length ? (
        <AccountEmptyState
          icon={Heart}
          title="Your wishlist is waiting."
          action="Discover Products"
          to="/category/pillows"
        >
          Save the products you love and come back whenever you&apos;re ready.
        </AccountEmptyState>
      ) : (
        <div className="wishlist-list">
          {saved.map((product) => (
            <article key={product.id} className="wishlist-item">
              <Link
                to={`/products/${product.slug}`}
                className="wishlist-item__image"
              >
                <img src={product.images[0]} alt={product.name} />
              </Link>
              <div className="wishlist-item__copy">
                <Link to={`/products/${product.slug}`}>
                  <h2>{product.name}</h2>
                </Link>
                <span className="wishlist-rating">
                  <Star fill="currentColor" /> {product.rating}
                </span>
                <div className="wishlist-price">
                  <strong>£{product.price}</strong>
                  {product.oldPrice && <s>£{product.oldPrice}</s>}
                </div>
                <span className={product.stock ? "in-stock" : "out-stock"}>
                  {product.stock ? "In stock" : "Out of stock"}
                </span>
              </div>
              <div className="wishlist-item__actions">
                <button
                  className="button button-dark"
                  disabled={!product.stock}
                  onClick={() => add(product)}
                >
                  <ShoppingBag /> Add to Cart
                </button>
                <button
                  className="text-button danger"
                  onClick={() => toggleWishlist(product.id)}
                >
                  <Trash2 /> Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
