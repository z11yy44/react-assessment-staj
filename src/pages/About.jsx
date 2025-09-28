import React from "react";

export default function About() {
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "24px",
        background: "linear-gradient(135deg, #60a5fa, #2563eb)",
        color: "#000000ff",
      }}
    >
      <h1>About</h1>
      <p>
        Bu sayfa staj projesi için hazırlanmış basit bir about sayfasıdır.
        Burada proje açıklaması ve kullanılan teknolojiler yazılabilir.
      </p>
    </div>
  );
}
