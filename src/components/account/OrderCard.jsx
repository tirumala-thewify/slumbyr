import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function OrderCard({ order }) {
  const total =
    order.items.reduce((sum, item) => sum + item.price * item.quantity, 0) -
    order.discount +
    order.shipping;
  return (
    <article className="order-card">
      <div>
        <span>Order</span>
        <strong>#{order.id}</strong>
      </div>
      <div>
        <span>Date</span>
        <strong>
          {new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" }).format(
            new Date(order.date),
          )}
        </strong>
      </div>
      <div>
        <span>Items</span>
        <strong>
          {order.items.reduce((sum, item) => sum + item.quantity, 0)}
        </strong>
      </div>
      <div>
        <span>Total</span>
        <strong>£{total.toFixed(2)}</strong>
      </div>
      <span className={`order-status status-${order.status.toLowerCase()}`}>
        {order.status}
      </span>
      <Link to={`/account/orders/${order.id}`}>
        View Order <ArrowRight />
      </Link>
    </article>
  );
}
