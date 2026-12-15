import { useState } from "react";

const CATEGORIES = ["Electronics", "Clothing", "Groceries", "Books", "Other"];

export default function ProductForm({ onAdd }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Electronics");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!name.trim()) next.name = "Enter the product name.";
    if (price === "" || Number(price) <= 0) {
      next.price = "Enter a price greater than 0.";
    }
    if (!category) next.category = "Select a category.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    await onAdd({
      name: name.trim(),
      price: Number(price),
      category,
    });

    setName("");
    setPrice("");
    setCategory("Electronics");
    setErrors({});
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label className="field">
        <span>Product Name</span>
        <input
          id="name"
          type="text"
          placeholder="e.g. Wireless Mouse"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        {errors.name && <em className="field-error">{errors.name}</em>}
      </label>

      <label className="field">
        <span>Price (PKR)</span>
        <input
          id="price"
          type="number"
          min="0"
          placeholder="e.g. 2499"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
        />
        {errors.price && <em className="field-error">{errors.price}</em>}
      </label>

      <label className="field">
        <span>Category</span>
        <select
          id="category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          {CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        {errors.category && <em className="field-error">{errors.category}</em>}
      </label>

      <button type="submit" className="btn primary">
        Add Product
      </button>
    </form>
  );
}
