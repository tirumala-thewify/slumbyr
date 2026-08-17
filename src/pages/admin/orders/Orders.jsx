import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { orders } from "../../../data/adminMockData";
import {
  DataTable,
  SearchFilterBar,
  StatusBadge,
} from "../../../components/admin/common/AdminCommon";
export default function Orders() {
  const [query, setQuery] = useState(""),
    [status, setStatus] = useState("All");
  const rows = useMemo(
    () =>
      orders.filter(
        (order) =>
          (order.id + order.customer + order.email)
            .toLowerCase()
            .includes(query.toLowerCase()) &&
          (status === "All" || order.status === status),
      ),
    [query, status],
  );
  return (
    <>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">Sales</p>
          <h2>Orders</h2>
          <p>Track fulfilment and customer purchases.</p>
        </div>
      </div>
      <SearchFilterBar
        value={query}
        onChange={setQuery}
        placeholder="Search order or customer"
      >
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          aria-label="Order status"
        >
          {[
            "All",
            "Pending",
            "Processing",
            "Shipped",
            "Delivered",
            "Cancelled",
          ].map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </SearchFilterBar>
      <section className="admin-card table-card">
        <DataTable
          columns={[
            "Order",
            "Customer",
            "Date",
            "Items",
            "Total",
            "Payment",
            "Status",
            "Action",
          ]}
          rows={rows}
          renderRow={(order) => (
            <tr key={order.id}>
              <td>
                <b>#{order.id}</b>
              </td>
              <td>
                {order.customer}
                <small className="admin-cell-sub">{order.email}</small>
              </td>
              <td>{order.date}</td>
              <td>{order.items}</td>
              <td>£{order.total.toFixed(2)}</td>
              <td>
                <StatusBadge>{order.payment}</StatusBadge>
              </td>
              <td>
                <StatusBadge>{order.status}</StatusBadge>
              </td>
              <td>
                <Link
                  className="admin-text-button"
                  to={`/admin/orders/${order.id}`}
                >
                  View
                </Link>
              </td>
            </tr>
          )}
        />
      </section>
    </>
  );
}
