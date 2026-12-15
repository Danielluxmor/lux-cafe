
import { useState } from "react";
import "./CategoryManagement.css";

const initialCategories = [
  {
    id: 1,
    name: "All",
    description: "Explore our complete cafe menu",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500",
  },
  {
    id: 2,
    name: "Coffee",
    description: "Hot and cold coffee varieties",
    image:
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=500",
  },
  {
    id: 3,
    name: "Tea",
    description: "Refreshing tea varieties",
    image:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500",
  },
  {
    id: 4,
    name: "Beverages",
    description: "Milkshakes and refreshing drinks",
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=500",
  },
  {
    id: 5,
    name: "Snacks",
    description: "Delicious cafe snacks",
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500",
  },
  {
    id: 6,
    name: "Desserts",
    description: "Cakes, brownies and sweet treats",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500",
  },
];

export default function CategoryManagement() {
  const [categories, setCategories] = useState(initialCategories);

  const [categoryName, setCategoryName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Reset Form
  const resetForm = () => {
    setCategoryName("");
    setDescription("");
    setEditingId(null);
  };

  // Add / Update Category
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId !== null) {
      setCategories((previous) =>
        previous.map((category) =>
          category.id === editingId
            ? {
                ...category,
                name: categoryName.trim(),
                description: description.trim(),
              }
            : category
        )
      );
    } else {
      const newCategory = {
        id: Date.now(),
        name: categoryName.trim(),
        description: description.trim(),
        image:
          "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500",
      };

      setCategories((previous) => [...previous, newCategory]);
    }

    resetForm();
  };

  // Edit Category
  const handleEdit = (category) => {
    setCategoryName(category.name);
    setDescription(category.description);
    setEditingId(category.id);
  };

  // Delete Category
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmed) return;

    setCategories((previous) =>
      previous.filter((category) => category.id !== id)
    );

    if (editingId === id) {
      resetForm();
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
        <h2>{editingId !== null ? "Edit Category" : "Add New Category"}</h2>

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
            {editingId !== null ? "Update Category" : "Add Category"}
          </button>

          {editingId !== null && (
            <button
              type="button"
              className="cancel-category-btn"
              onClick={resetForm}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Category Image Cards */}
      <div className="category-list">
        <h2>Categories ({categories.length})</h2>

        <div className="category-grid">
          {categories.map((category) => (
            <div className="category-card" key={category.id}>
              <div className="category-card-image">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                />
              </div>

              <div className="category-card-content">
                <h3>{category.name}</h3>

                <p>{category.description}</p>

                <div className="category-card-actions">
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
                </div>
              </div>
            </div>
          ))}
        </div>

        {categories.length === 0 && (
          <p>No categories available.</p>
        )}
      </div>
    </div>
  );
}
