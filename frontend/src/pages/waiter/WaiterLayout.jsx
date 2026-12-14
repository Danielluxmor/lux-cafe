
import { NavLink, Outlet } from "react-router-dom";
import "./WaiterLayout.css";


function WaiterLayout() {
  return (
    <div className="waiter-layout">

      {/* Sidebar */}
      <aside className="waiter-sidebar">

        <div className="waiter-brand">
          <img
            src="/lux-cafe-icon.png"
            alt="Lux Cafe"
          />
          <h2>Lux Cafe</h2>
        </div>

        <p className="sidebar-label">WAITER MENU</p>

        <nav className="waiter-nav">
          <NavLink to="/waiter/dashboard">
            Dashboard
          </NavLink>

          <NavLink to="/waiter/tables">
            Table Management
          </NavLink>

          <NavLink to="/waiter/take-order">
            Take Order
          </NavLink>

          <NavLink to="/waiter/orders">
            My Orders
          </NavLink>

          <NavLink to="/waiter/billing">
            Billing
          </NavLink>
        </nav>

        <div className="waiter-sidebar-bottom">
          <p>Lux Cafe Management</p>
          <span>Waiter Panel</span>
        </div>

      </aside>

      {/* Main Section */}
      <main className="waiter-main">

        <header className="waiter-header">
          <div>
            <h2>Waiter Dashboard</h2>
            <p>Manage your tables and customer orders</p>
          </div>

          <div className="waiter-profile">
            <span>Welcome, Waiter</span>
            <div className="waiter-avatar">W</div>
          </div>
        </header>

        <section className="waiter-content">
          <Outlet />
        </section>

      </main>

    </div>
  );
}

export default WaiterLayout;
