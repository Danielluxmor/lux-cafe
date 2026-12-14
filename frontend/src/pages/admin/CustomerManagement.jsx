
import { useState } from "react";
import "./CustomerManagement.css";

const initialCustomers = [
  {
    id: 1,
    name: "John Smith",
    email: "john@gmail.com",
    phone: "9876543210",
    orders: 5,
    totalSpent: 2450,
  },
  {
    id: 2,
    name: "David Kumar",
    email: "david@gmail.com",
    phone: "9876543211",
    orders: 3,
    totalSpent: 1350,
  },
  {
    id: 3,
    name: "Sarah Wilson",
    email: "sarah@gmail.com",
    phone: "9876543212",
    orders: 8,
    totalSpent: 4200,
  },
  {
    id: 4,
    name: "Arun Raj",
    email: "arun@gmail.com",
    phone: "9876543213",
    orders: 2,
    totalSpent: 850,
  },
];

export default function CustomerManagement() {
  const [customers] = useState(initialCustomers);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const filteredCustomers = customers.filter((customer) =>
    `${customer.name} ${customer.email} ${customer.phone}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  const totalOrders = customers.reduce(
    (total, customer) => total + customer.orders,
    0
  );

  const totalSpent = customers.reduce(
    (total, customer) => total + customer.totalSpent,
    0
  );

  return (
    <div className="customer-page">

      <div className="customer-header">
        <div>
          <h1>Customer Management</h1>
          <p>View and manage your cafe customers</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="customer-summary">

        <div className="customer-card">
          <h3>Total Customers</h3>
          <h2>{customers.length}</h2>
        </div>

        <div className="customer-card">
          <h3>Total Orders</h3>
          <h2>{totalOrders}</h2>
        </div>

        <div className="customer-card">
          <h3>Total Customer Spending</h3>
          <h2>₹{totalSpent.toLocaleString("en-IN")}</h2>
        </div>

      </div>

      {/* Search */}
      <div className="customer-toolbar">
        <input
          type="text"
          placeholder="Search by name, email or phone..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Customer Table */}
      <div className="customer-table-container">
        <h2>Customer List</h2>

        <table className="customer-table">
          <thead>
            <tr>
              <th>Customer ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Total Orders</th>
              <th>Total Spent</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredCustomers.length > 0 ? (
              filteredCustomers.map((customer) => (
                <tr key={customer.id}>
                  <td>#{customer.id}</td>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                  <td>{customer.phone}</td>
                  <td>{customer.orders}</td>
                  <td>
                    ₹{customer.totalSpent.toLocaleString("en-IN")}
                  </td>
                  <td>
                    <button
                      type="button"
                      className="view-customer-btn"
                      onClick={() => setSelectedCustomer(customer)}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="customer-empty">
                  No customers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Customer Details */}
      {selectedCustomer && (
        <div className="customer-modal-overlay">
          <div className="customer-modal">
            <h2>Customer Details</h2>

            <p><strong>Name:</strong> {selectedCustomer.name}</p>
            <p><strong>Email:</strong> {selectedCustomer.email}</p>
            <p><strong>Phone:</strong> {selectedCustomer.phone}</p>
            <p><strong>Total Orders:</strong> {selectedCustomer.orders}</p>
            <p>
              <strong>Total Spent:</strong> ₹
              {selectedCustomer.totalSpent.toLocaleString("en-IN")}
            </p>

            <button
              type="button"
              onClick={() => setSelectedCustomer(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
