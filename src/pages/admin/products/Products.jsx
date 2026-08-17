import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Copy, MoreHorizontal, Pencil, Archive } from "lucide-react";
import { adminProducts } from "../../../data/adminMockData";
import {
  DataTable,
  Pagination,
  SearchFilterBar,
  StatusBadge,
} from "../../../components/admin/common/AdminCommon";
import { useAdmin } from "../../../context/AdminContext";

export default function Products() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const { notify } = useAdmin();
  const rows = useMemo(
    () =>
      adminProducts.filter(
        (product) =>
          product.name.toLowerCase().includes(query.toLowerCase()) &&
          (status === "All" || product.status === status),
      ),
    [query, status],
  );
  return (
    <>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">Catalog</p>
          <h2>Products</h2>
          <p>Manage your Slumbyr catalogue.</p>
        </div>
        <Link className="admin-button primary" to="/admin/products/new">
          + Add Product
        </Link>
      </div>
      <SearchFilterBar
        value={query}
        onChange={setQuery}
        placeholder="Search products"
      >
        <select aria-label="Category">
          <option>All Categories</option>
          <option>Pillows</option>
        </select>
        <select
          aria-label="Status"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        >
          <option>All</option>
          <option>Active</option>
          <option>Draft</option>
          <option>Archived</option>
        </select>
        <select aria-label="Stock">
          <option>All Stock</option>
          <option>In Stock</option>
          <option>Low Stock</option>
          <option>Out of Stock</option>
        </select>
      </SearchFilterBar>
      <section className="admin-card table-card">
        <DataTable
          columns={[
            "Image",
            "Product",
            "SKU",
            "Category",
            "Price",
            "Stock",
            "Status",
            "Actions",
          ]}
          rows={rows}
          renderRow={(product) => (
            <tr key={product.id}>
              <td>
                <img
                  className="admin-product-thumb"
                  src={product.images[0]}
                  alt=""
                />
              </td>
              <td>
                <b>{product.name}</b>
              </td>
              <td>{product.sku}</td>
              <td>{product.category}</td>
              <td>£{product.price}</td>
              <td>{product.stock}</td>
              <td>
                <StatusBadge>{product.status}</StatusBadge>
              </td>
              <td>
                <div className="admin-row-actions">
                  <Link
                    to={`/admin/products/${product.id}/edit`}
                    aria-label={`Edit ${product.name}`}
                  >
                    <Pencil />
                  </Link>
                  <button
                    onClick={() => notify("Product duplicated")}
                    aria-label={`Duplicate ${product.name}`}
                  >
                    <Copy />
                  </button>
                  <button
                    onClick={() => notify("Product archived")}
                    aria-label={`Archive ${product.name}`}
                  >
                    <Archive />
                  </button>
                  <button aria-label="More actions">
                    <MoreHorizontal />
                  </button>
                </div>
              </td>
            </tr>
          )}
        />
        <Pagination />
      </section>
    </>
  );
}
