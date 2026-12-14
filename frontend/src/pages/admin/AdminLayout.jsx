
import { NavLink, Outlet } from "react-router-dom";
import "./AdminLayout.css";

export default function AdminLayout() {
  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <h2>☕ Lux Cafe</h2>
          <p>Admin Panel</p>
        </div>

        <nav className="admin-nav">
          <p className="nav-heading">MAIN MENU</p>

          <NavLink to="/admin/dashboard">📊 Dashboard</NavLink>
          <NavLink to="/admin/categories">🗂️ Category Management</NavLink>
          <NavLink to="/admin/foods">🍔 Food Management</NavLink>
          <NavLink to="/admin/orders">🛒 Order Management</NavLink>
          <NavLink to="/admin/customers">👥 Customer Management</NavLink>
          <NavLink to="/admin/employees">👥 Employee Management</NavLink>
          <NavLink to="/admin/payments">💳 Payment History</NavLink>
          {/* <NavLink to="/admin/customers">👥 Customer Management</NavLink> */}

          <p className="nav-heading">ANALYSIS</p>
          <NavLink to="/admin/reports">📈 Reports & Analytics</NavLink>

          <p className="nav-heading">PREFERENCES</p>
          <NavLink to="/admin/settings">⚙️ Settings</NavLink>
        </nav>

        <div className="admin-sidebar-footer">
          <NavLink to="/">🌐 View Website</NavLink>
        </div>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
