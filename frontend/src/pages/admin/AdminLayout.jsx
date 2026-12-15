import { NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Layers,
  UtensilsCrossed,
  ShoppingCart,
  Users,
  UserCog,
  CreditCard,
  ChartNoAxesCombined,
  Settings,
  Globe,
  Coffee,
} from "lucide-react";

import "./AdminLayout.css";

export default function AdminLayout() {
  return (
    <div className="admin-dashboard">

      {/* Sidebar */}
      <aside className="admin-sidebar">

        <div className="admin-brand">
          <div className="admin-brand-icon">
            <Coffee size={27} />
          </div>
          <h2>Lux Cafe</h2>
          <p>ADMIN PANEL</p>
        </div>

        <nav className="admin-nav">

          <p className="nav-heading">MAIN MENU</p>

          <NavLink to="/admin/dashboard">
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/admin/categories">
            <Layers size={19} />
            <span>Category Management</span>
          </NavLink>

          <NavLink to="/admin/foods">
            <UtensilsCrossed size={19} />
            <span>Food Management</span>
          </NavLink>

          <NavLink to="/admin/orders">
            <ShoppingCart size={19} />
            <span>Order Management</span>
          </NavLink>

          <NavLink to="/admin/customers">
            <Users size={19} />
            <span>Customer Management</span>
          </NavLink>

          <NavLink to="/admin/employees">
            <UserCog size={19} />
            <span>Employee Management</span>
          </NavLink>

          <NavLink to="/admin/payments">
            <CreditCard size={19} />
            <span>Payment History</span>
          </NavLink>

          <p className="nav-heading">ANALYSIS</p>

          <NavLink to="/admin/reports">
            <ChartNoAxesCombined size={19} />
            <span>Reports & Analytics</span>
          </NavLink>

          <p className="nav-heading">PREFERENCES</p>

          <NavLink to="/admin/settings">
            <Settings size={19} />
            <span>Settings</span>
          </NavLink>

        </nav>

        <div className="admin-sidebar-footer">
          <NavLink to="/">
            <Globe size={19} />
            <span>View Website</span>
          </NavLink>
        </div>

      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <Outlet />
      </main>

    </div>
  );
}
