import { Check, ChevronLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { hydrateOrder, mockOrders } from "../../data/customerMockData";

const stages = ["Confirmed", "Processing", "Shipped", "Delivered"];
const progress = { Processing: 1, Shipped: 2, Delivered: 3, Cancelled: 0 };
export default function OrderDetail() {
  const { id } = useParams();
  const found = mockOrders.find((order) => order.id === id);
  if (!found)
    return (
      <div className="account-page">
        <h1>Order not found</h1>
        <Link className="text-button" to="/account/orders">
          Return to orders
        </Link>
      </div>
    );
  const order = hydrateOrder(found);
  const subtotal = order.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const total = subtotal - order.discount + order.shipping;
  return (
    <div className="account-page order-detail">
      <Link className="account-back" to="/account/orders">
        <ChevronLeft /> Back to orders
      </Link>
      <div className="order-detail__heading">
        <div>
          <p className="eyebrow">Order details</p>
          <h1>Order #{order.id}</h1>
          <p>
            {new Intl.DateTimeFormat("en-GB", { dateStyle: "long" }).format(
              new Date(order.date),
            )}
          </p>
        </div>
        <div>
          <span className={`order-status status-${order.status.toLowerCase()}`}>
            {order.status}
          </span>
          <small>Payment: {order.paymentStatus}</small>
        </div>
      </div>
      <ol className="order-timeline">
        {stages.map((stage, index) => (
          <li
            className={index <= progress[order.status] ? "complete" : ""}
            key={stage}
          >
            <span>
              {index <= progress[order.status] ? <Check /> : index + 1}
            </span>
            <strong>{stage}</strong>
          </li>
        ))}
      </ol>
      <section className="account-card">
        <h2>Products ordered</h2>
        <div className="ordered-products">
          {order.items.map((item) => (
            <div key={item.productId}>
              <img src={item.product.images[0]} alt={item.product.name} />
              <div>
                <Link to={`/products/${item.product.slug}`}>
                  <strong>{item.product.name}</strong>
                </Link>
                <span>Quantity: {item.quantity}</span>
              </div>
              <strong>£{(item.price * item.quantity).toFixed(2)}</strong>
            </div>
          ))}
        </div>
      </section>
      <div className="order-detail__grid">
        <section className="account-card">
          <h2>Delivery Address</h2>
          <address>
            <strong>{order.address.name}</strong>
            {order.address.lines.map((line) => (
              <span key={line}>{line}</span>
            ))}
            <span>{order.address.phone}</span>
          </address>
        </section>
        <section className="account-card order-summary">
          <h2>Order Summary</h2>
          <dl>
            <div>
              <dt>Subtotal</dt>
              <dd>£{subtotal.toFixed(2)}</dd>
            </div>
            <div>
              <dt>Discount</dt>
              <dd>−£{order.discount.toFixed(2)}</dd>
            </div>
            <div>
              <dt>Shipping</dt>
              <dd>
                {order.shipping ? `£${order.shipping.toFixed(2)}` : "Free"}
              </dd>
            </div>
            <div className="total">
              <dt>Total</dt>
              <dd>£{total.toFixed(2)}</dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  );
}
