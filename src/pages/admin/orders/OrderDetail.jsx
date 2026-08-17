import { useState } from "react";
import { useParams } from "react-router-dom";
import { orders, adminProducts } from "../../../data/adminMockData";
import { StatusBadge } from "../../../components/admin/common/AdminCommon";
import { useAdmin } from "../../../context/AdminContext";
export default function OrderDetail() {
  const { id } = useParams();
  const order = orders.find((item) => item.id === id) || orders[0];
  const [status, setStatus] = useState(order.status);
  const { notify } = useAdmin();
  const change = (next) => {
    setStatus(next);
    notify(`Order marked ${next.toLowerCase()}`);
  };
  return (
    <>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">Orders / #{order.id}</p>
          <h2>Order #{order.id}</h2>
          <p>
            {order.date} · {order.items} items
          </p>
        </div>
        <StatusBadge>{status}</StatusBadge>
      </div>
      <div className="admin-order-grid">
        <section className="admin-card">
          <h3>Order Items</h3>
          {adminProducts.slice(0, order.items).map((product) => (
            <div className="admin-order-item" key={product.id}>
              <img src={product.images[0]} alt="" />
              <div>
                <b>{product.name}</b>
                <small>Quantity 1</small>
              </div>
              <strong>£{product.price}</strong>
            </div>
          ))}
          <div className="admin-order-totals">
            <p>
              Subtotal <span>£{order.total.toFixed(2)}</span>
            </p>
            <p>
              Shipping <span>£0.00</span>
            </p>
            <p>
              <b>Total</b>
              <strong>£{order.total.toFixed(2)}</strong>
            </p>
          </div>
        </section>
        <div>
          <section className="admin-card">
            <h3>Customer Information</h3>
            <p>
              <b>{order.customer}</b>
              <br />
              {order.email}
              <br />
              +44 0000 000000
            </p>
            <h3>Shipping Address</h3>
            <p>
              Demo address
              <br />
              London, United Kingdom
            </p>
          </section>
          <section className="admin-card">
            <h3>Order Timeline</h3>
            {["Order placed", "Payment confirmed", status].map(
              (item, index) => (
                <div className="admin-timeline" key={`${item}-${index}`}>
                  <i />
                  <p>
                    <b>{item}</b>
                    <small>{order.date}</small>
                  </p>
                </div>
              ),
            )}
          </section>
        </div>
      </div>
      <div className="admin-action-bar">
        <span>Frontend-only fulfilment controls</span>
        {["Processing", "Shipped", "Delivered"].map((item) => (
          <button
            className="admin-button secondary"
            key={item}
            onClick={() => change(item)}
          >
            Mark {item}
          </button>
        ))}
        <button
          className="admin-button danger"
          onClick={() => change("Cancelled")}
        >
          Cancel Order
        </button>
      </div>
    </>
  );
}
