
import { useState } from "react";
import "./ReportsAnalytics.css";

const reportData = {
  Daily: [
    { label: "Monday", orders: 12, revenue: 2400 },
    { label: "Tuesday", orders: 18, revenue: 3600 },
    { label: "Wednesday", orders: 15, revenue: 3000 },
    { label: "Thursday", orders: 22, revenue: 4400 },
    { label: "Friday", orders: 25, revenue: 5000 },
  ],
  Weekly: [
    { label: "Week 1", orders: 45, revenue: 8500 },
    { label: "Week 2", orders: 55, revenue: 10500 },
    { label: "Week 3", orders: 40, revenue: 7500 },
    { label: "Week 4", orders: 65, revenue: 12500 },
  ],
  Monthly: [
    { label: "January", orders: 120, revenue: 24000 },
    { label: "February", orders: 150, revenue: 30000 },
    { label: "March", orders: 135, revenue: 27000 },
    { label: "April", orders: 180, revenue: 36000 },
  ],
};

export default function ReportsAnalytics() {
  const [period, setPeriod] = useState("Daily");

  const currentData = reportData[period];

  const totalOrders = currentData.reduce(
    (total, item) => total + item.orders,
    0
  );

  const totalRevenue = currentData.reduce(
    (total, item) => total + item.revenue,
    0
  );

  const averageOrderValue =
    totalOrders > 0 ? totalRevenue / totalOrders : 0;

  const maxRevenue = Math.max(
    ...currentData.map((item) => item.revenue)
  );

  return (
    <div className="reports-page">

      {/* Header */}
      <div className="reports-header">
        <div>
          <h1>Reports & Analytics</h1>
          <p>Monitor your cafe sales and business performance</p>
        </div>

        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
        >
          <option value="Daily">Daily Report</option>
          <option value="Weekly">Weekly Report</option>
          <option value="Monthly">Monthly Report</option>
        </select>
      </div>

      {/* Summary Cards */}
      <div className="reports-summary">

        <div className="report-card">
          <h3>Total Revenue</h3>
          <h2>₹{totalRevenue.toLocaleString("en-IN")}</h2>
        </div>

        <div className="report-card">
          <h3>Total Orders</h3>
          <h2>{totalOrders}</h2>
        </div>

        <div className="report-card">
          <h3>Average Order Value</h3>
          <h2>₹{averageOrderValue.toFixed(2)}</h2>
        </div>

      </div>

      {/* Sales Chart */}
      <div className="sales-chart-container">
        <h2>Sales Overview</h2>
        <p>Revenue performance - {period}</p>

        <div className="sales-chart">
          {currentData.map((item) => (
            <div className="chart-column" key={item.label}>
              <span className="chart-value">
                ₹{item.revenue.toLocaleString("en-IN")}
              </span>

              <div className="chart-bar-wrapper">
                <div
                  className="chart-bar"
                  style={{
                    height: `${(item.revenue / maxRevenue) * 100}%`,
                  }}
                />
              </div>

              <span className="chart-label">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Sales Report Table */}
      <div className="sales-report-container">
        <h2>{period} Sales Report</h2>

        <table className="sales-report-table">
          <thead>
            <tr>
              <th>Period</th>
              <th>Total Orders</th>
              <th>Total Revenue</th>
            </tr>
          </thead>

          <tbody>
            {currentData.map((item) => (
              <tr key={item.label}>
                <td>{item.label}</td>
                <td>{item.orders}</td>
                <td>₹{item.revenue.toLocaleString("en-IN")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}
