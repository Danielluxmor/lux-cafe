
// import { NavLink, Outlet } from "react-router-dom";
// import {
//   Coffee,
//   LayoutDashboard,
//   Armchair,
//   ClipboardList,
//   ShoppingBag,
//   Receipt,
//   Globe,
//   UserRound
// } from "lucide-react";

// import "./WaiterLayout.css";

// function WaiterLayout() {
//   return (
//     <div className="waiter-layout">

//       {/* Sidebar */}
//       <aside className="waiter-sidebar">

//         <div className="waiter-brand">
//           <div className="waiter-brand-icon">
//             <Coffee size={28} />
//           </div>

//           <div>
//             <h2>Lux Cafe</h2>
//             <p>WAITER PANEL</p>
//           </div>
//         </div>

//         <p className="sidebar-label">SERVICE MENU</p>

//         <nav className="waiter-nav">

//           <NavLink to="/waiter/dashboard">
//             <LayoutDashboard size={19} />
//             <span>Dashboard</span>
//           </NavLink>

//           <NavLink to="/waiter/tables">
//             <Armchair size={19} />
//             <span>Table Management</span>
//           </NavLink>

//           <NavLink to="/waiter/take-order">
//             <ClipboardList size={19} />
//             <span>Take Order</span>
//           </NavLink>

//           <NavLink to="/waiter/orders">
//             <ShoppingBag size={19} />
//             <span>My Orders</span>
//           </NavLink>

//           <NavLink to="/waiter/billing">
//             <Receipt size={19} />
//             <span>Billing</span>
//           </NavLink>

//         </nav>

//         <div className="waiter-sidebar-bottom">
//           <NavLink to="/">
//             <Globe size={18} />
//             <span>View Website</span>
//           </NavLink>

//           <div className="waiter-footer-info">
//             <p>Lux Cafe Management</p>
//             <span>Waiter Portal</span>
//           </div>
//         </div>

//       </aside>

//       {/* Main Section */}
//       <main className="waiter-main">

//         <header className="waiter-header">

//           <div className="waiter-header-title">
//             <h2>Waiter Dashboard</h2>
//             <p>Manage your tables and customer orders</p>
//           </div>

//           <div className="waiter-profile">
//             <div className="waiter-profile-info">
//               <span>Welcome back,</span>
//               <strong>Waiter</strong>
//             </div>

//             <div className="waiter-avatar">
//               <UserRound size={21} />
//             </div>
//           </div>

//         </header>

//         <section className="waiter-content">
//           <Outlet />
//         </section>

//       </main>

//     </div>
//   );
// }

// export default WaiterLayout;

import "./WaiterDashboard.css";

import {
  Armchair,
  CheckCircle,
  Users,
  ClipboardList,
  ArrowRight
} from "lucide-react";

function WaiterDashboard() {

  const stats = [
    {
      title: "Total Tables",
      count: 12,
      icon: Armchair,
      color: "brown",
      description: "Restaurant tables"
    },
    {
      title: "Available Tables",
      count: 5,
      icon: CheckCircle,
      color: "green",
      description: "Ready for customers"
    },
    {
      title: "Occupied Tables",
      count: 7,
      icon: Users,
      color: "orange",
      description: "Currently serving"
    },
    {
      title: "Active Orders",
      count: 8,
      icon: ClipboardList,
      color: "blue",
      description: "Orders in progress"
    }
  ];

  return (
    <div className="waiter-dashboard">

      {/* Welcome Section */}
      <div className="dashboard-welcome">
        <div>
          <span className="welcome-label">WAITER OVERVIEW</span>

          <h2>Welcome to Lux Cafe!</h2>

          <p>
            Here's your service overview for today.
            Manage your tables and customer orders efficiently.
          </p>
        </div>

        <div className="welcome-icon">
          <Armchair size={42} />
        </div>
      </div>

      {/* Statistics */}
      <div className="waiter-stats">

        {stats.map((item, index) => {

          const Icon = item.icon;

          return (
            <div className="waiter-stat-card" key={index}>

              <div className="stat-info">
                <p>{item.title}</p>

                <h2>{item.count}</h2>

                <span>{item.description}</span>
              </div>

              <div className={`stat-icon ${item.color}`}>
                <Icon size={24} />
              </div>

            </div>
          );
        })}

      </div>

      {/* Quick Overview */}
      <div className="waiter-activity">

        <div className="activity-heading">
          <div>
            <h3>Quick Overview</h3>
            <p>Your daily service activities</p>
          </div>

          <div className="activity-icon">
            <ClipboardList size={23} />
          </div>
        </div>

        <div className="activity-message">
          <p>
            Manage tables, take customer orders,
            and track your active orders from here.
          </p>
        </div>

        <div className="activity-footer">
          <span>Keep your service running smoothly!</span>
          <ArrowRight size={18} />
        </div>

      </div>

    </div>
  );
}

export default WaiterDashboard;
