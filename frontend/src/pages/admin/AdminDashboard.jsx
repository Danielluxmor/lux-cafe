
import "./AdminDashboard.css";

export default function AdminDashboard() {
  return (
    <div className="dashboard-page">

      {/* Dashboard Header */}
      <div className="admin-topbar">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome to Lux Cafe Admin Panel</p>
        </div>
      </div>

      {/* Dashboard Cards */}
      <div className="dashboard-cards">

        <div className="dashboard-card">
          <h3>Total Food Items</h3>
          <h2>25</h2>
        </div>

        <div className="dashboard-card">
          <h3>Total Categories</h3>
          <h2>6</h2>
        </div>

        <div className="dashboard-card">
          <h3>Total Orders</h3>
          <h2>120</h2>
        </div>

        <div className="dashboard-card">
          <h3>Total Revenue</h3>
          <h2>--</h2>
        </div>

        <div className="dashboard-card">
          <h3>Total Customers</h3>
          <h2>--</h2>
        </div>

      </div>

      {/* Recent Orders */}
      <div className="recent-orders">
        <h2>Recent Orders</h2>

        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>#1001</td>
              <td>John</td>
              <td>₹450</td>
              <td>Completed</td>
            </tr>

            <tr>
              <td>#1002</td>
              <td>David</td>
              <td>₹650</td>
              <td>Pending</td>
            </tr>

            <tr>
              <td>#1003</td>
              <td>Sarah</td>
              <td>₹320</td>
              <td>Processing</td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
}
