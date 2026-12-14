
import { useState } from "react";
import "./EmployeeManagement.css";

const initialEmployees = [
  {
    id: 1,
    name: "Arun Kumar",
    email: "arun@gmail.com",
    phone: "9876543210",
    role: "Chef",
    department: "Kitchen",
    joiningDate: "2026-01-10",
    salary: 18000,
    status: "Active",
  },
  {
    id: 2,
    name: "Priya",
    email: "priya@gmail.com",
    phone: "9876543211",
    role: "Waiter",
    department: "Service",
    joiningDate: "2026-02-15",
    salary: 12000,
    status: "Active",
  },
  {
    id: 3,
    name: "Karthik",
    email: "karthik@gmail.com",
    phone: "9876543212",
    role: "Cashier",
    department: "Finance",
    joiningDate: "2026-03-01",
    salary: 15000,
    status: "Inactive",
  },
];

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  role: "Waiter",
  department: "Service",
  joiningDate: "",
  salary: "",
  status: "Active",
};

function EmployeeManagement() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [formData, setFormData] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const activeCount = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const inactiveCount = employees.length - activeCount;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setEmployees((previous) =>
        previous.map((employee) =>
          employee.id === editId
            ? { ...formData, id: editId, salary: Number(formData.salary) }
            : employee
        )
      );
    } else {
      setEmployees((previous) => [
        ...previous,
        {
          ...formData,
          id: Date.now(),
          salary: Number(formData.salary),
        },
      ]);
    }

    setFormData(emptyForm);
    setEditId(null);
    setShowForm(false);
  };

  const handleEdit = (employee) => {
    setFormData({
      ...employee,
      salary: String(employee.salary),
    });
    setEditId(employee.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      setEmployees((previous) =>
        previous.filter((employee) => employee.id !== id)
      );
    }
  };

  const filteredEmployees = employees.filter((employee) =>
    `${employee.name} ${employee.email} ${employee.role}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="employee-page">
      <div className="employee-header">
        <div>
          <h2>Employee Management</h2>
          <p>Manage your cafe employees and their details.</p>
        </div>

        <button
          className="employee-add-btn"
          onClick={() => {
            setFormData(emptyForm);
            setEditId(null);
            setShowForm(true);
          }}
        >
          + Add Employee
        </button>
      </div>

      <div className="employee-stats">
        <div className="employee-stat-card">
          <h4>Total Employees</h4>
          <h2>{employees.length}</h2>
        </div>

        <div className="employee-stat-card">
          <h4>Active Employees</h4>
          <h2>{activeCount}</h2>
        </div>

        <div className="employee-stat-card">
          <h4>Inactive Employees</h4>
          <h2>{inactiveCount}</h2>
        </div>
      </div>

      {showForm && (
        <form className="employee-form" onSubmit={handleSubmit}>
          <h3>{editId ? "Edit Employee" : "Add New Employee"}</h3>

          <div className="employee-form-grid">
            <input
              name="name"
              placeholder="Employee Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              name="phone"
              type="tel"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              pattern="[0-9]{10}"
              title="Enter a 10-digit phone number"
              required
            />

            <select name="role" value={formData.role} onChange={handleChange}>
              <option>Waiter</option>
              <option>Chef</option>
              <option>Cashier</option>
              <option>Manager</option>
              <option>Admin</option>
            </select>

            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
            >
              <option>Service</option>
              <option>Kitchen</option>
              <option>Finance</option>
              <option>Management</option>
            </select>

            <input
              name="joiningDate"
              type="date"
              value={formData.joiningDate}
              onChange={handleChange}
              required
            />

            <input
              name="salary"
              type="number"
              placeholder="Monthly Salary"
              min="0"
              value={formData.salary}
              onChange={handleChange}
              required
            />

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>

          <div className="employee-form-actions">
            <button type="submit" className="employee-save-btn">
              {editId ? "Update Employee" : "Save Employee"}
            </button>

            <button
              type="button"
              className="employee-cancel-btn"
              onClick={() => {
                setShowForm(false);
                setEditId(null);
                setFormData(emptyForm);
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="employee-table-section">
        <div className="employee-table-header">
          <h3>Employee List</h3>

          <input
            type="search"
            placeholder="Search employees..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="employee-table-wrapper">
          <table className="employee-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Department</th>
                <th>Joining Date</th>
                <th>Salary</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((employee) => (
                  <tr key={employee.id}>
                    <td>{employee.id}</td>
                    <td>{employee.name}</td>
                    <td>{employee.email}</td>
                    <td>{employee.phone}</td>
                    <td>{employee.role}</td>
                    <td>{employee.department}</td>
                    <td>{employee.joiningDate}</td>
                    <td>₹{employee.salary.toLocaleString("en-IN")}</td>
                    <td>
                      <span
                        className={`employee-status ${employee.status.toLowerCase()}`}
                      >
                        {employee.status}
                      </span>
                    </td>
                    <td>
                      <div className="employee-actions">
                        <button onClick={() => handleEdit(employee)}>
                          Edit
                        </button>
                        <button onClick={() => handleDelete(employee.id)}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="10" className="employee-empty">
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default EmployeeManagement;
