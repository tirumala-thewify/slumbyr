import { Package } from "lucide-react";
import { useState } from "react";
import AccountEmptyState from "../../components/account/AccountEmptyState";
import OrderCard from "../../components/account/OrderCard";
import { mockOrders } from "../../data/customerMockData";

const filters = ["All", "Processing", "Shipped", "Delivered", "Cancelled"];
export default function Orders() {
  const [filter, setFilter] = useState("All");
  const orders =
    filter === "All"
      ? mockOrders
      : mockOrders.filter((order) => order.status === filter);
  return (
    <div className="account-page">
      <p className="eyebrow">Your purchases</p>
      <h1>My Orders</h1>
      <p className="account-lead">
        Review your order history and delivery progress.
      </p>
      <div className="order-filters" role="tablist" aria-label="Filter orders">
        {filters.map((item) => (
          <button
            key={item}
            role="tab"
            aria-selected={filter === item}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>
      {orders.length ? (
        <div className="orders-list">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      ) : (
        <AccountEmptyState
          icon={Package}
          title="No orders yet."
          action="Start Shopping"
          to="/category/pillows"
        >
          When you place an order, you&apos;ll be able to track it here.
        </AccountEmptyState>
      )}
    </div>
  );
}
