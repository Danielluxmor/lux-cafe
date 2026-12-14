
import { useState } from "react";
import "./CategoryManagement.css";

export default function CategoryManagement() {
  const [categories, setCategories] = useState([
    { id: 1, name: "Coffee", description: "Hot coffee varieties" },
    { id: 2, name: "Cold Drinks", description: "Refreshing cold beverages" },
    { id: 3, name: "Desserts", description: "Sweet treats and cakes" },
  ]);

  const [categoryName, setCategoryName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setCategories((previous) =>
        previous.map((category) =>
          category.id === editingId
            ? { ...category, name: categoryName, description }
            : category
        )
      );

      setEditingId(null);
    } else {
      const newCategory = {
        id: Date.now(),
        name: categoryName,
        description,
      };

      setCategories((previous) => [...previous, newCategory]);
    }

    setCategoryName("");
    setDescription("");
  };

  const handleEdit = (category) => {
    setCategoryName(category.name);
    setDescription(category.description);
    setEditingId(category.id);
  };

  const handleDelete = (id) => {
    setCategories((previous) =>
      previous.filter((category) => category.id !== id)
    );

    if (editingId === id) {
      setEditingId(null);
      setCategoryName("");
      setDescription("");
    }
  };

  return (
    <div className="category-page">

      {/* Page Header */}
      <div className="admin-topbar">
        <div>
          <h1>Category Management</h1>
          <p>Manage your cafe food categories</p>
        </div>
      </div>

      {/* Add / Edit Category Form */}
      <form className="category-form" onSubmit={handleSubmit}>
        <h2>{editingId ? "Edit Category" : "Add New Category"}</h2>

        <input
          type="text"
          placeholder="Category Name"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
          required
        />

        <textarea
          placeholder="Category Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <div className="category-form-actions">
          <button type="submit">
            {editingId ? "Update Category" : "Add Category"}
          </button>

          {editingId && (
            <button
              type="button"
              className="cancel-category-btn"
              onClick={() => {
                setEditingId(null);
                setCategoryName("");
                setDescription("");
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Category List */}
      <div className="category-list">
        <h2>Categories ({categories.length})</h2>

        <table className="category-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Category Name</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {categories.map((category) => (
              <tr key={category.id}>
                <td>{category.id}</td>
                <td>{category.name}</td>
                <td>{category.description}</td>
                <td>
                  <button
                    type="button"
                    className="edit-category-btn"
                    onClick={() => handleEdit(category)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="delete-category-btn"
                    onClick={() => handleDelete(category.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {categories.length === 0 && (
          <p>No categories available.</p>
        )}
      </div>

    </div>
  );
}
