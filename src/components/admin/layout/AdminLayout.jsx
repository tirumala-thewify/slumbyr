import { useState } from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";

export default function AdminLayout() {
  const [sidebar, setSidebar] = useState(false);
  return (
    <div className="admin-shell">
      <AdminSidebar open={sidebar} onClose={() => setSidebar(false)} />
      <div className="admin-workspace">
        <AdminHeader onMenu={() => setSidebar(true)} />
        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
