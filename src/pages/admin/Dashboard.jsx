import {
  Package,
  ShoppingCart,
  PoundSterling,
  TriangleAlert,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  dashboardStats,
  orders,
  adminProducts,
} from "../../data/adminMockData";
import {
  DataTable,
  StatCard,
  StatusBadge,
} from "../../components/admin/common/AdminCommon";

export default function Dashboard() {
  const icons = [Package, ShoppingCart, PoundSterling, TriangleAlert];
  const lowStock = adminProducts.filter(
    (product) => product.stock <= product.threshold,
  );
  return (
    <>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">Store overview</p>
          <h2>Good morning, Admin</h2>
          <p>Here’s what is happening with Slumbyr today.</p>
        </div>
        <Link className="admin-button primary" to="/admin/products/new">
          Add Product
        </Link>
      </div>
      <div className="admin-stats">
        {dashboardStats.map((stat, index) => (
          <StatCard {...stat} icon={icons[index]} key={stat.label} />
        ))}
      </div>
      <div className="admin-dashboard-grid">
        <section className="admin-card sales-card">
          <div className="admin-card-head">
            <div>
              <h3>Sales Overview</h3>
              <p>Revenue over the last six months</p>
            </div>
            <select aria-label="Sales period">
              <option>Last 6 months</option>
            </select>
          </div>
          <div className="admin-chart" aria-label="CSS bar chart">
            {[42, 58, 48, 72, 65, 86].map((height, index) => (
              <div key={index}>
                <span style={{ height: `${height}%` }} />
                <small>
                  {["Mar", "Apr", "May", "Jun", "Jul", "Aug"][index]}
                </small>
              </div>
            ))}
          </div>
        </section>
        <section className="admin-card">
          <div className="admin-card-head">
            <div>
              <h3>Low Stock</h3>
              <p>Products needing attention</p>
            </div>
            <Link to="/admin/inventory">View Inventory</Link>
          </div>
          {lowStock.map((product) => (
            <div className="admin-stock-row" key={product.id}>
              <img src={product.images[0]} alt="" />
              <div>
                <b>{product.name}</b>
                <small>{product.sku}</small>
              </div>
              <StatusBadge>
                {product.stock === 0 ? "Out of Stock" : "Low Stock"}
              </StatusBadge>
            </div>
          ))}
        </section>
      </div>
      <section className="admin-card">
        <div className="admin-card-head">
          <div>
            <h3>Recent Orders</h3>
            <p>Latest customer purchases</p>
          </div>
          <Link to="/admin/orders">View all orders</Link>
        </div>
        <DataTable
          columns={["Order", "Customer", "Amount", "Payment", "Status"]}
          rows={orders}
          renderRow={(order) => (
            <tr key={order.id}>
              <td>
                <Link to={`/admin/orders/${order.id}`}>#{order.id}</Link>
              </td>
              <td>{order.customer}</td>
              <td>£{order.total.toFixed(2)}</td>
              <td>
                <StatusBadge>{order.payment}</StatusBadge>
              </td>
              <td>
                <StatusBadge>{order.status}</StatusBadge>
              </td>
            </tr>
          )}
        />
      </section>
    </>
  );
}
