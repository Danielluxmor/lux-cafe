
import { NavLink, Outlet } from "react-router-dom";

import {
  Coffee,
  LayoutDashboard,
  Globe,
  ChefHat,
  ClipboardList,
} from "lucide-react";

import "./KitchenLayout.css";

function KitchenLayout() {
  return (
    <div className="kitchen-layout">

      {/* Sidebar */}
      <aside className="kitchen-sidebar">

        {/* Brand */}
        <div className="kitchen-brand">
          <div className="kitchen-brand-icon">
            <Coffee size={27} />
          </div>

          <h2>Lux Cafe</h2>
          <p>KITCHEN PANEL</p>
        </div>

        {/* Navigation */}
        <nav className="kitchen-nav">

          <p className="kitchen-nav-heading">MAIN MENU</p>

          <NavLink to="/kitchen/orders">
            <ClipboardList size={19} />
            <span>Kitchen Orders</span>
          </NavLink>

        </nav>

        {/* Sidebar Footer */}
        <div className="kitchen-sidebar-footer">

          <NavLink to="/">
            <Globe size={19} />
            <span>View Website</span>
          </NavLink>

          <div className="kitchen-footer-info">
            <p>Lux Cafe Management</p>
            <span>Kitchen Portal</span>
          </div>

        </div>

      </aside>

      {/* Main Content */}
      <main className="kitchen-main">

        {/* Header */}
        <header className="kitchen-header">

          <div>
            <h2>Kitchen Management</h2>
            <p>Manage food preparation and orders</p>
          </div>

          <div className="kitchen-profile">

            <div className="kitchen-profile-info">
              <strong>Kitchen Staff</strong>
              <p>Kitchen Department</p>
            </div>

            <div className="kitchen-avatar">
              <ChefHat size={20} />
            </div>

          </div>

        </header>

        {/* Page Content */}
        <section className="kitchen-content">
          <Outlet />
        </section>

      </main>

    </div>
  );
}

export default KitchenLayout;
