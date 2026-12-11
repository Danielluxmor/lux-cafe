const API_URL = "http://localhost:8080/api";

export async function fetchMenu() {
  try {
    const response = await fetch(
      `${API_URL}/food-items/available`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch menu items");
    }

    const data = await response.json();

    return data.map((item) => ({
      id: item.id,
      name: item.name,
      description: item.description,
      price: Number(item.price),
      type: item.foodType === "VEG" ? "Veg" : "Non-Veg",
      category: item.category?.name || "Other",
      available: item.available,
      popularity: 0,
      image:
        item.imageUrl ||
        "https://placehold.co/500x300?text=Lux+Cafe",
    }));
  } catch (error) {
    console.error("Menu API Error:", error);
    throw error;
  }
}