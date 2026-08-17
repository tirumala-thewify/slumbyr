import { useState } from "react";
import { Plus } from "lucide-react";
import { coupons as seed } from "../../data/adminMockData";
import {
  DataTable,
  StatusBadge,
} from "../../components/admin/common/AdminCommon";
import { useAdmin } from "../../context/AdminContext";
export default function Coupons() {
  const [rows, setRows] = useState(seed),
    [open, setOpen] = useState(false);
  const { notify } = useAdmin();
  const create = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setRows((current) => [
      ...current,
      {
        code: data.get("code"),
        type: data.get("type"),
        discount: `${data.get("value")}${data.get("type") === "Percentage" ? "%" : " GBP"}`,
        usage: "0 / 100",
        start: data.get("start"),
        expiry: data.get("end"),
        status: "Active",
      },
    ]);
    setOpen(false);
    notify("Coupon created");
  };
  return (
    <>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">Sales</p>
          <h2>Coupons</h2>
          <p>Create and monitor promotional offers.</p>
        </div>
        <button className="admin-button primary" onClick={() => setOpen(true)}>
          <Plus />
          Create Coupon
        </button>
      </div>
      <section className="admin-card table-card">
        <DataTable
          columns={[
            "Code",
            "Type",
            "Discount",
            "Usage",
            "Start",
            "Expiry",
            "Status",
            "Action",
          ]}
          rows={rows}
          renderRow={(row) => (
            <tr key={row.code}>
              <td>
                <b>{row.code}</b>
              </td>
              <td>{row.type}</td>
              <td>{row.discount}</td>
              <td>{row.usage}</td>
              <td>{row.start}</td>
              <td>{row.expiry}</td>
              <td>
                <StatusBadge>{row.status}</StatusBadge>
              </td>
              <td>
                <button className="admin-text-button">Edit</button>
              </td>
            </tr>
          )}
        />
      </section>
      {open && (
        <div
          className="admin-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="coupon-title"
        >
          <form onSubmit={create}>
            <h2 id="coupon-title">Create Coupon</h2>
            <label>
              Code
              <input name="code" required />
            </label>
            <label>
              Discount Type
              <select name="type">
                <option>Percentage</option>
                <option>Fixed Amount</option>
              </select>
            </label>
            <label>
              Value
              <input name="value" required type="number" />
            </label>
            <label>
              Minimum Order
              <input name="minimum" type="number" />
            </label>
            <div className="admin-form-grid">
              <label>
                Start Date
                <input name="start" type="date" required />
              </label>
              <label>
                End Date
                <input name="end" type="date" required />
              </label>
            </div>
            <label>
              Usage Limit
              <input name="limit" type="number" />
            </label>
            <div className="admin-modal-actions">
              <button
                type="button"
                className="admin-button secondary"
                onClick={() => setOpen(false)}
              >
                Cancel
              </button>
              <button className="admin-button primary">Create Coupon</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
