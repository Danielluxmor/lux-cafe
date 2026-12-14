
import { useState } from "react";
import "./FoodManagement.css";

const initialFoods = [
  {
    id: 1,
    name: "Cappuccino",
    category: "Coffee",
    price: 150,
    status: "Available",
    image: "",
  },
  {
    id: 2,
    name: "Cold Coffee",
    category: "Cold Drinks",
    price: 180,
    status: "Available",
    image: "",
  },
  {
    id: 3,
    name: "Chocolate Cake",
    category: "Desserts",
    price: 120,
    status: "Unavailable",
    image: "",
  },
];

const emptyForm = {
  name: "",
  category: "",
  price: "",
  status: "Available",
  image: "",
};

export default function FoodManagement() {
  const [foods, setFoods] = useState(initialFoods);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setFoods((previous) =>
        previous.map((food) =>
          food.id === editingId
            ? {
                ...food,
                ...formData,
                price: Number(formData.price),
              }
            : food
        )
      );
    } else {
      const newFood = {
        id: Date.now(),
        ...formData,
        price: Number(formData.price),
      };

      setFoods((previous) => [...previous, newFood]);
    }

    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (food) => {
    setFormData({
      name: food.name,
      category: food.category,
      price: food.price,
      status: food.status,
      image: food.image || "",
    });

    setEditingId(food.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setFoods((previous) =>
      previous.filter((food) => food.id !== id)
    );

    if (editingId === id) {
      handleCancel();
    }
  };

  const handleCancel = () => {
    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="food-page">

      {/* Page Header */}
      <div className="admin-topbar">
        <div>
          <h1>Food Management</h1>
          <p>Manage your cafe food items</p>
        </div>

        <button
          type="button"
          className="add-food-btn"
          onClick={() => {
            if (showForm) {
              handleCancel();
            } else {
              setFormData(emptyForm);
              setEditingId(null);
              setShowForm(true);
            }
          }}
        >
          {showForm ? "Cancel" : "+ Add Food"}
        </button>
      </div>

      {/* Add / Edit Food Form */}
      {showForm && (
        <form className="food-form" onSubmit={handleSubmit}>
          <h2>{editingId ? "Edit Food Item" : "Add New Food"}</h2>

          <input
            type="text"
            name="name"
            placeholder="Food Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            min="0.01"
            step="0.01"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <input
            type="url"
            name="image"
            placeholder="Food Image URL (optional)"
            value={formData.image}
            onChange={handleChange}
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Available">Available</option>
            <option value="Unavailable">Unavailable</option>
          </select>

          <div className="food-form-actions">
            <button type="submit" className="save-food-btn">
              {editingId ? "Update Food" : "Save Food"}
            </button>

            <button
              type="button"
              className="cancel-food-btn"
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Food Items Table */}
      <div className="food-table-container">
        <h2>Food Items ({foods.length})</h2>

        <table className="food-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Image</th>
              <th>Food Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {foods.map((food) => (
              <tr key={food.id}>
                <td>{food.id}</td>

                <td>
                  {food.image ? (
                    <img
                      src={food.image}
                      alt={food.name}
                      className="food-item-image"
                    />
                  ) : (
                    <span className="no-food-image">No Image</span>
                  )}
                </td>

                <td>{food.name}</td>
                <td>{food.category}</td>
                <td>₹{food.price.toFixed(2)}</td>

                <td>
                  <span
                    className={
                      food.status === "Available"
                        ? "food-status available"
                        : "food-status unavailable"
                    }
                  >
                    {food.status}
                  </span>
                </td>

                <td>
                  <button
                    type="button"
                    className="edit-food-btn"
                    onClick={() => handleEdit(food)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="delete-food-btn"
                    onClick={() => handleDelete(food.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {foods.length === 0 && (
          <p className="empty-food-message">
            No food items available.
          </p>
        )}
      </div>

    </div>
  );
}
