import { useMemo, useState } from "react";
import { customers } from "../../data/adminMockData";
import {
  DataTable,
  SearchFilterBar,
  StatusBadge,
} from "../../components/admin/common/AdminCommon";
export default function Customers() {
  const [query, setQuery] = useState(""),
    [selected, setSelected] = useState(null);
  const rows = useMemo(
    () =>
      customers.filter((row) =>
        (row.name + row.email).toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  );
  return (
    <>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">Customers</p>
          <h2>Customers</h2>
          <p>Understand your customer relationships.</p>
        </div>
      </div>
      <SearchFilterBar
        value={query}
        onChange={setQuery}
        placeholder="Search customers"
      />
      <section className="admin-card table-card">
        <DataTable
          columns={[
            "Customer",
            "Email",
            "Orders",
            "Total Spent",
            "Last Order",
            "Status",
          ]}
          rows={rows}
          renderRow={(row) => (
            <tr
              className="clickable"
              onClick={() => setSelected(row)}
              key={row.email}
            >
              <td>
                <b>{row.name}</b>
              </td>
              <td>{row.email}</td>
              <td>{row.orders}</td>
              <td>£{row.spent.toFixed(2)}</td>
              <td>{row.lastOrder}</td>
              <td>
                <StatusBadge>{row.status}</StatusBadge>
              </td>
            </tr>
          )}
        />
      </section>
      {selected && (
        <div
          className="admin-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="customer-title"
        >
          <div>
            <h2 id="customer-title">{selected.name}</h2>
            <p>{selected.email}</p>
            <dl>
              <dt>Total orders</dt>
              <dd>{selected.orders}</dd>
              <dt>Total spent</dt>
              <dd>£{selected.spent.toFixed(2)}</dd>
              <dt>Recent order</dt>
              <dd>{selected.lastOrder}</dd>
            </dl>
            <button
              className="admin-button primary"
              onClick={() => setSelected(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
