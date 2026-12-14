
import { NavLink, Outlet } from "react-router-dom";
import "./KitchenLayout.css";

function KitchenLayout() {
  return (
    <div className="kitchen-layout">

      {/* Sidebar */}
      <aside className="kitchen-sidebar">

        <div className="kitchen-logo">
          <h2>LUX CAFE</h2>
          <p>Kitchen Panel</p>
        </div>

        <nav className="kitchen-nav">

          <NavLink to="/kitchen/orders">
            <span>🍳</span>
            Kitchen Orders
          </NavLink>

        </nav>

        <div className="kitchen-sidebar-footer">
          <p>Kitchen Management System</p>
        </div>

      </aside>

      {/* Main Content */}
      <main className="kitchen-main">

        {/* Topbar */}
        <header className="kitchen-topbar">

          <div>
            <h3>Kitchen Management</h3>
            <p>Manage food preparation and orders</p>
          </div>

          <div className="kitchen-user">
            <span className="kitchen-user-icon">👨‍🍳</span>

            <div>
              <strong>Kitchen Staff</strong>
              <p>Kitchen Department</p>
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
