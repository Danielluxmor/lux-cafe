
import { useState } from "react";
import "./PaymentHistory.css";

function PaymentHistory() {
  const [payments, setPayments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Search and filter payments
  const filteredPayments = payments.filter((payment) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      String(payment.paymentId || "").toLowerCase().includes(search) ||
      String(payment.orderId || "").toLowerCase().includes(search) ||
      String(payment.customerName || "").toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || payment.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Payment Summary
  const totalRevenue = payments
    .filter((payment) => payment.status === "Success")
    .reduce(
      (total, payment) => total + Number(payment.amount || 0),
      0
    );

  const successfulPayments = payments.filter(
    (payment) => payment.status === "Success"
  ).length;

  const pendingPayments = payments.filter(
    (payment) => payment.status === "Pending"
  ).length;

  const failedPayments = payments.filter(
    (payment) => payment.status === "Failed"
  ).length;

  return (
    <div className="payment-page">

      {/* Page Header */}
      <div className="payment-header">
        <div>
          <h1>Payment History</h1>
          <p>Track and manage all customer transactions.</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="payment-summary">

        <div className="payment-card">
          <h3>Total Revenue</h3>
          <h2>₹{totalRevenue.toFixed(2)}</h2>
        </div>

        <div className="payment-card">
          <h3>Successful Payments</h3>
          <h2>{successfulPayments}</h2>
        </div>

        <div className="payment-card">
          <h3>Pending Payments</h3>
          <h2>{pendingPayments}</h2>
        </div>

        <div className="payment-card">
          <h3>Failed Payments</h3>
          <h2>{failedPayments}</h2>
        </div>

      </div>

      {/* Search and Filter */}
      <div className="payment-toolbar">

        <input
          type="text"
          placeholder="Search Payment ID, Order ID or Customer..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Payments</option>
          <option value="Success">Success</option>
          <option value="Pending">Pending</option>
          <option value="Failed">Failed</option>
        </select>

      </div>

      {/* Payment Table */}
      <div className="payment-table-container">

        <h2>Transaction Records</h2>

        <table className="payment-table">
          <thead>
            <tr>
              <th>Payment ID</th>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Method</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {filteredPayments.length > 0 ? (
              filteredPayments.map((payment) => (
                <tr key={payment.id}>
                  <td>{payment.paymentId || "-"}</td>
                  <td>#{payment.orderId || "-"}</td>
                  <td>{payment.customerName || "-"}</td>
                  <td>{payment.method || "-"}</td>
                  <td>
                    ₹{Number(payment.amount || 0).toFixed(2)}
                  </td>
                  <td>{payment.paymentDate || "-"}</td>
                  <td>
                    <span
                      className={`payment-status ${
                        (payment.status || "").toLowerCase()
                      }`}
                    >
                      {payment.status || "Unknown"}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="payment-empty">
                  {payments.length === 0
                    ? "No payment records available."
                    : "No matching payment records found."}
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <p className="payment-record-count">
          Showing {filteredPayments.length} of {payments.length} payments
        </p>

      </div>

    </div>
  );
}

export default PaymentHistory;
