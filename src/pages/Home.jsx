import React, { useState } from "react";
import ProductForm from "../components/ProductForm";
import ProductTable from "../components/ProductTable";

export default function Home() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "24px",
        background: "linear-gradient(135deg, #fbbf24, #f59e0b)",
      }}
    >
      <h1 style={{ color: "#fff" }}>Ürün Listesi</h1>
      <div style={{ background: "#fff", padding: "16px", borderRadius: "8px" }}>
        <ProductForm onAdd={() => setRefreshKey((prev) => prev + 1)} />
        <ProductTable key={refreshKey} />
      </div>
    </div>
  );
}
