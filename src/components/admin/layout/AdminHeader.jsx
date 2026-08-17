import { Bell, Menu, Search } from "lucide-react";
import { useLocation } from "react-router-dom";

const titles = {
  products: "Products",
  categories: "Categories",
  inventory: "Inventory",
  orders: "Orders",
  customers: "Customers",
  coupons: "Coupons",
  reviews: "Reviews",
  content: "Website Content",
  settings: "Settings",
};

export default function AdminHeader({ onMenu }) {
  const location = useLocation();
  const parts = location.pathname.split("/").filter(Boolean);
  const title =
    parts.length === 1
      ? "Dashboard"
      : parts.at(-1) === "new"
        ? "Add Product"
        : parts.at(-1) === "edit"
          ? "Edit Product"
          : titles[parts[1]] ||
            (parts[1] === "orders" ? "Order Detail" : "Dashboard");
  return (
    <header className="admin-header">
      <button
        className="admin-menu-button"
        onClick={onMenu}
        aria-label="Open navigation"
      >
        <Menu />
      </button>
      <div>
        <h1>{title}</h1>
        <p>Admin / {title}</p>
      </div>
      <label className="admin-header-search">
        <Search />
        <span className="sr-only">Search admin</span>
        <input placeholder="Search admin…" />
      </label>
      <button className="admin-icon-button" aria-label="Notifications">
        <Bell />
      </button>
      <div className="admin-profile">
        <span>AU</span>
        <p>
          <b>Admin User</b>
          <small>Store manager</small>
        </p>
      </div>
    </header>
  );
}
