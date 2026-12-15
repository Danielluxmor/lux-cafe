
import { NavLink, Outlet } from "react-router-dom";

import {
  LayoutDashboard,
  Armchair,
  ClipboardList,
  ShoppingBag,
  Receipt,
  Globe,
  Coffee,
  UserRound,
} from "lucide-react";

import "./WaiterLayout.css";

function WaiterLayout() {
  return (
    <div className="waiter-layout">

      {/* Sidebar */}
      <aside className="waiter-sidebar">

        {/* Brand */}
        <div className="waiter-brand">
          <div className="waiter-brand-icon">
            <Coffee size={27} />
          </div>

          <h2>Lux Cafe</h2>
          <p>WAITER PANEL</p>
        </div>

        {/* Navigation */}
        <nav className="waiter-nav">

          <p className="waiter-nav-heading">MAIN MENU</p>

          <NavLink to="/waiter/dashboard">
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/waiter/tables">
            <Armchair size={19} />
            <span>Table Management</span>
          </NavLink>

          <NavLink to="/waiter/take-order">
            <ClipboardList size={19} />
            <span>Take Order</span>
          </NavLink>

          <NavLink to="/waiter/orders">
            <ShoppingBag size={19} />
            <span>My Orders</span>
          </NavLink>

          <NavLink to="/waiter/billing">
            <Receipt size={19} />
            <span>Billing</span>
          </NavLink>

        </nav>

        {/* Sidebar Footer */}
        <div className="waiter-sidebar-footer">

          <NavLink to="/">
            <Globe size={19} />
            <span>View Website</span>
          </NavLink>

          <div className="waiter-footer-info">
            <p>Lux Cafe Management</p>
            <span>Waiter Portal</span>
          </div>

        </div>

      </aside>

      {/* Main Content */}
      <main className="waiter-main">

        {/* Header */}
        <header className="waiter-header">

          <div className="waiter-header-title">
            <h2>Waiter Dashboard</h2>
            <p>Manage your tables and customer orders</p>
          </div>

          <div className="waiter-profile">
            <span>Welcome, Waiter</span>

            <div className="waiter-avatar">
              <UserRound size={20} />
            </div>
          </div>

        </header>

        {/* Page Content */}
        <section className="waiter-content">
          <Outlet />
        </section>

      </main>

    </div>
  );
}

export default WaiterLayout;
