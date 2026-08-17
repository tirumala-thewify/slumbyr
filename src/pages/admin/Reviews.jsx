import { useMemo, useState } from "react";
import { reviews as seed } from "../../data/adminMockData";
import {
  DataTable,
  StatusBadge,
} from "../../components/admin/common/AdminCommon";
import { useAdmin } from "../../context/AdminContext";
export default function Reviews() {
  const [rows, setRows] = useState(seed),
    [filter, setFilter] = useState("All");
  const { notify } = useAdmin();
  const shown = useMemo(
    () => rows.filter((row) => filter === "All" || row.status === filter),
    [rows, filter],
  );
  const update = (id, status) => {
    setRows((current) =>
      current.map((row) => (row.id === id ? { ...row, status } : row)),
    );
    notify(`Review ${status.toLowerCase()}`);
  };
  return (
    <>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">Customers</p>
          <h2>Reviews</h2>
          <p>Moderate customer feedback without altering its content.</p>
        </div>
      </div>
      <div className="admin-tabs">
        {["All", "Pending", "Approved", "Rejected"].map((item) => (
          <button
            className={filter === item ? "active" : ""}
            onClick={() => setFilter(item)}
            key={item}
          >
            {item}
          </button>
        ))}
      </div>
      <section className="admin-card table-card">
        <DataTable
          columns={[
            "Rating",
            "Product",
            "Customer",
            "Review",
            "Date",
            "Status",
            "Actions",
          ]}
          rows={shown}
          renderRow={(row) => (
            <tr key={row.id}>
              <td>
                <span className="admin-stars">{"★".repeat(row.rating)}</span>
              </td>
              <td>{row.product}</td>
              <td>{row.customer}</td>
              <td className="admin-review-copy">{row.review}</td>
              <td>{row.date}</td>
              <td>
                <StatusBadge>{row.status}</StatusBadge>
              </td>
              <td>
                <div className="admin-review-actions">
                  <button onClick={() => update(row.id, "Approved")}>
                    Approve
                  </button>
                  <button onClick={() => update(row.id, "Rejected")}>
                    Reject
                  </button>
                </div>
              </td>
            </tr>
          )}
        />
      </section>
    </>
  );
}
