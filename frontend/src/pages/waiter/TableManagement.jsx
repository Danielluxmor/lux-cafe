
import { useState } from "react";
import "./TableManagement.css";

function TableManagement() {
  const [tables, setTables] = useState([
    { id: 1, name: "Table 01", capacity: 2, status: "Available" },
    { id: 2, name: "Table 02", capacity: 4, status: "Occupied" },
    { id: 3, name: "Table 03", capacity: 4, status: "Available" },
    { id: 4, name: "Table 04", capacity: 6, status: "Reserved" },
    { id: 5, name: "Table 05", capacity: 2, status: "Occupied" },
    { id: 6, name: "Table 06", capacity: 4, status: "Available" },
    { id: 7, name: "Table 07", capacity: 6, status: "Occupied" },
    { id: 8, name: "Table 08", capacity: 2, status: "Available" },
    { id: 9, name: "Table 09", capacity: 4, status: "Reserved" },
    { id: 10, name: "Table 10", capacity: 4, status: "Occupied" },
    { id: 11, name: "Table 11", capacity: 2, status: "Available" },
    { id: 12, name: "Table 12", capacity: 6, status: "Occupied" },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Change table status
  const handleStatusChange = (tableId, newStatus) => {
    setTables((previousTables) =>
      previousTables.map((table) =>
        table.id === tableId
          ? { ...table, status: newStatus }
          : table
      )
    );
  };

  // Search and filter tables
  const filteredTables = tables.filter((table) => {
    const matchesSearch = table.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || table.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="table-management">
      <div className="table-page-header">
        <h2>Table Management</h2>
        <p>Manage cafe tables and their availability.</p>
      </div>

      {/* Statistics */}
      <div className="table-stats">
        <div className="table-stat-card">
          <h3>Total Tables</h3>
          <h2>{tables.length}</h2>
        </div>

        <div className="table-stat-card">
          <h3>Available</h3>
          <h2>{tables.filter((t) => t.status === "Available").length}</h2>
        </div>

        <div className="table-stat-card">
          <h3>Occupied</h3>
          <h2>{tables.filter((t) => t.status === "Occupied").length}</h2>
        </div>

        <div className="table-stat-card">
          <h3>Reserved</h3>
          <h2>{tables.filter((t) => t.status === "Reserved").length}</h2>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="table-controls">
        <input
          type="text"
          placeholder="Search table..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Tables</option>
          <option value="Available">Available</option>
          <option value="Occupied">Occupied</option>
          <option value="Reserved">Reserved</option>
        </select>
      </div>

      {/* Table Cards */}
      <div className="table-grid">
        {filteredTables.length > 0 ? (
          filteredTables.map((table) => (
            <div className="table-card" key={table.id}>
              <div className="table-card-top">
                <h3>{table.name}</h3>

                <span className={`table-status ${table.status.toLowerCase()}`}>
                  {table.status}
                </span>
              </div>

              <div className="table-card-icon">🪑</div>

              <p>Capacity: {table.capacity} Persons</p>

              <select
                className="table-status-select"
                value={table.status}
                onChange={(e) =>
                  handleStatusChange(table.id, e.target.value)
                }
              >
                <option value="Available">Available</option>
                <option value="Occupied">Occupied</option>
                <option value="Reserved">Reserved</option>
              </select>
            </div>
          ))
        ) : (
          <p className="no-tables">No tables found.</p>
        )}
      </div>
    </div>
  );
}

export default TableManagement;
