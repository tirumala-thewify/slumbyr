import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductImageUploader from "./ProductImageUploader";
import { useAdmin } from "../../../context/AdminContext";

export default function ProductForm({ product, mode = "create" }) {
  const navigate = useNavigate();
  const { notify } = useAdmin();
  const [form, setForm] = useState(
    product || {
      name: "",
      slug: "",
      sku: "",
      category: "Pillows",
      description: "",
      price: "",
      oldPrice: "",
      stock: 0,
      threshold: 8,
      benefits: ["", "", ""],
      status: "Draft",
      featured: false,
      bestseller: false,
    },
  );
  const field = (name, value) =>
    setForm((current) => ({ ...current, [name]: value }));
  const save = (status) => {
    notify(
      mode === "edit"
        ? "Product changes saved"
        : status === "Active"
          ? "Product published"
          : "Draft saved",
    );
    navigate("/admin/products");
  };
  return (
    <form
      className="admin-product-form"
      onSubmit={(event) => event.preventDefault()}
    >
      <FormSection title="Basic Information">
        <label>
          Product Name
          <input
            value={form.name}
            onChange={(event) => field("name", event.target.value)}
            required
          />
        </label>
        <label>
          Slug
          <input
            value={form.slug}
            onChange={(event) => field("slug", event.target.value)}
            required
          />
        </label>
        <label>
          SKU
          <input
            value={form.sku}
            onChange={(event) => field("sku", event.target.value)}
            required
          />
        </label>
        <label>
          Category
          <select
            value={form.category}
            onChange={(event) => field("category", event.target.value)}
          >
            <option>Pillows</option>
            <option>Mattresses</option>
            <option>Mattress Toppers</option>
          </select>
        </label>
        <label className="wide">
          Short Description
          <textarea
            value={form.description}
            onChange={(event) => field("description", event.target.value)}
            rows="3"
          />
        </label>
      </FormSection>
      <FormSection title="Pricing">
        <label>
          Price (£)
          <input
            type="number"
            step="0.01"
            value={form.price}
            onChange={(event) => field("price", event.target.value)}
          />
        </label>
        <label>
          Old Price (£)
          <input
            type="number"
            step="0.01"
            value={form.oldPrice}
            onChange={(event) => field("oldPrice", event.target.value)}
          />
        </label>
        <label>
          Discount
          <input placeholder="SAVE £10" />
        </label>
      </FormSection>
      <FormSection title="Inventory">
        <label>
          Stock Quantity
          <input
            type="number"
            value={form.stock}
            onChange={(event) => field("stock", event.target.value)}
          />
        </label>
        <label>
          Low-stock Threshold
          <input
            type="number"
            value={form.threshold}
            onChange={(event) => field("threshold", event.target.value)}
          />
        </label>
      </FormSection>
      <FormSection title="Product Information">
        <label className="wide">
          Benefits
          <textarea
            value={form.benefits?.join("\n")}
            onChange={(event) =>
              field("benefits", event.target.value.split("\n"))
            }
            rows="4"
          />
        </label>
        <label className="wide">
          Long Description
          <textarea rows="5" />
        </label>
        <label>
          Sleeping Position
          <select>
            <option>Back & Side</option>
            <option>All positions</option>
            <option>Side</option>
          </select>
        </label>
        <label>
          Support Level
          <select>
            <option>Balanced</option>
            <option>Firm sculpted</option>
            <option>Contoured</option>
          </select>
        </label>
        <label>
          Cooling Level
          <select>
            <option>Moderate</option>
            <option>High</option>
          </select>
        </label>
      </FormSection>
      <section className="admin-form-card">
        <h3>Media</h3>
        <ProductImageUploader image={form.images?.[0]} />
      </section>
      <FormSection title="Publishing">
        <label>
          Status
          <select
            value={form.status}
            onChange={(event) => field("status", event.target.value)}
          >
            <option>Draft</option>
            <option>Active</option>
            <option>Archived</option>
          </select>
        </label>
        <label className="admin-check">
          <input
            type="checkbox"
            checked={form.featured || false}
            onChange={(event) => field("featured", event.target.checked)}
          />
          Featured Product
        </label>
        <label className="admin-check">
          <input
            type="checkbox"
            checked={form.bestseller || false}
            onChange={(event) => field("bestseller", event.target.checked)}
          />
          Best Seller
        </label>
      </FormSection>
      <div className="admin-form-actions">
        <button
          type="button"
          className="admin-button secondary"
          onClick={() => navigate("/admin/products")}
        >
          Cancel
        </button>
        <button
          type="button"
          className="admin-button secondary"
          onClick={() => save("Draft")}
        >
          {mode === "edit" ? "Save Changes" : "Save Draft"}
        </button>
        <button
          type="button"
          className="admin-button primary"
          onClick={() => save("Active")}
        >
          {mode === "edit" ? "Save Changes" : "Publish Product"}
        </button>
      </div>
    </form>
  );
}

function FormSection({ title, children }) {
  return (
    <section className="admin-form-card">
      <h3>{title}</h3>
      <div className="admin-form-grid">{children}</div>
    </section>
  );
}
