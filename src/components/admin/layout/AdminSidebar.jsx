import { NavLink, Link } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Tags,
  Warehouse,
  ShoppingCart,
  TicketPercent,
  Users,
  Star,
  PanelsTopLeft,
  Settings,
  Store,
  X,
} from "lucide-react";

const groups = [
  ["Overview", [[LayoutDashboard, "Dashboard", "/admin"]]],
  [
    "Catalog",
    [
      [Package, "Products", "/admin/products"],
      [Tags, "Categories", "/admin/categories"],
      [Warehouse, "Inventory", "/admin/inventory"],
    ],
  ],
  [
    "Sales",
    [
      [ShoppingCart, "Orders", "/admin/orders"],
      [TicketPercent, "Coupons", "/admin/coupons"],
    ],
  ],
  [
    "Customers",
    [
      [Users, "Customers", "/admin/customers"],
      [Star, "Reviews", "/admin/reviews"],
    ],
  ],
  ["Website", [[PanelsTopLeft, "Website Content", "/admin/content"]]],
  ["System", [[Settings, "Settings", "/admin/settings"]]],
];

export default function AdminSidebar({ open, onClose }) {
  return (
    <>
      <aside className={`admin-sidebar ${open ? "open" : ""}`}>
        <div className="admin-brand">
          <Link to="/admin">
            Slumbyr<span>.</span>
            <small>ADMIN</small>
          </Link>
          <button onClick={onClose} aria-label="Close navigation">
            <X />
          </button>
        </div>
        <nav>
          {groups.map(([group, links]) => (
            <div key={group}>
              <h2>{group}</h2>
              {links.map(([Icon, label, path]) => (
                <NavLink
                  end={path === "/admin"}
                  to={path}
                  key={path}
                  onClick={onClose}
                >
                  <Icon />
                  {label}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <Link className="admin-view-store" to="/">
          <Store />
          View Store
        </Link>
      </aside>
      {open && (
        <button
          className="admin-sidebar-overlay"
          aria-label="Close navigation"
          onClick={onClose}
        />
      )}
    </>
  );
}
