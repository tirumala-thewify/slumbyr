import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { adminProducts } from "../../data/adminMockData";
import {
  DataTable,
  StatusBadge,
} from "../../components/admin/common/AdminCommon";
import { useAdmin } from "../../context/AdminContext";
export default function Inventory() {
  const [rows, setRows] = useState(adminProducts);
  const { notify } = useAdmin();
  const adjust = (id, delta) => {
    setRows((current) =>
      current.map((row) =>
        row.id === id ? { ...row, stock: Math.max(0, row.stock + delta) } : row,
      ),
    );
    notify("Stock updated");
  };
  return (
    <>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">Catalog</p>
          <h2>Inventory</h2>
          <p>Monitor and adjust stock availability.</p>
        </div>
      </div>
      <section className="admin-card table-card">
        <DataTable
          columns={[
            "Product",
            "SKU",
            "Stock",
            "Threshold",
            "Availability",
            "Adjust",
          ]}
          rows={rows}
          renderRow={(row) => {
            const state =
              row.stock === 0
                ? "Out of Stock"
                : row.stock <= row.threshold
                  ? "Low Stock"
                  : "In Stock";
            return (
              <tr key={row.id}>
                <td>
                  <b>{row.name}</b>
                </td>
                <td>{row.sku}</td>
                <td>{row.stock}</td>
                <td>{row.threshold}</td>
                <td>
                  <StatusBadge>{state}</StatusBadge>
                </td>
                <td>
                  <div className="admin-stock-control">
                    <button
                      onClick={() => adjust(row.id, -1)}
                      aria-label={`Decrease ${row.name} stock`}
                    >
                      <Minus />
                    </button>
                    <span>{row.stock}</span>
                    <button
                      onClick={() => adjust(row.id, 1)}
                      aria-label={`Increase ${row.name} stock`}
                    >
                      <Plus />
                    </button>
                  </div>
                </td>
              </tr>
            );
          }}
        />
      </section>
    </>
  );
}
