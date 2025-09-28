import React, { useState } from "react";
import axios from "axios";

export default function ProductForm({ onAdd }) {
  const [form, setForm] = useState({
    name: "",
    brand: "",
    price: "",
    wholesalePrice: "",
    quantity: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:4000/products", {
        ...form,
        price: Number(form.price),
        wholesalePrice: Number(form.wholesalePrice),
        quantity: Number(form.quantity),
      })
      .then((res) => {
        onAdd(res.data);
        setForm({
          name: "",
          brand: "",
          price: "",
          wholesalePrice: "",
          quantity: "",
        });
      });
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(5, 1fr) auto",
        gap: "10px",
        marginBottom: "16px",
        background: "#f9fafb",
        padding: "16px",
        borderRadius: "8px",
        border: "1px solid #e5e7eb",
      }}
    >
      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />
      <input
        name="brand"
        placeholder="Brand"
        value={form.brand}
        onChange={handleChange}
      />
      <input
        name="price"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
      />
      <input
        name="wholesalePrice"
        placeholder="Wholesale Price"
        value={form.wholesalePrice}
        onChange={handleChange}
      />
      <input
        name="quantity"
        placeholder="Quantity"
        value={form.quantity}
        onChange={handleChange}
      />
      <button
        type="submit"
        style={{
          background: "#10b981",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          padding: "8px 12px",
          cursor: "pointer",
        }}
      >
        ➕ Ekle
      </button>
    </form>
  );
}
