import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import IntroAnimation from "./components/IntroAnimation";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer"; // 👈 Footer import edildi
import Home from "./pages/Home";
import About from "./pages/About";

function MainApp() {
  return (
    <>
      <Navbar />
      <div style={{ padding: 24, minHeight: "calc(100vh - 120px)" }}>
        <Routes>
          <Route path="/" element={<Navigate to="home" replace />} />
          <Route path="home" element={<Home />} />
          <Route path="about" element={<About />} />
        </Routes>
      </div>
      <Footer /> {/* 👈 Footer buraya eklendi */}
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<IntroAnimation />} />
      <Route path="/app/*" element={<MainApp />} />
    </Routes>
  );
}
