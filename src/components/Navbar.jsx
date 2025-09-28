import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="brand">MT</div>
      <ul className="nav-links">
        <li>
          <Link to="/app/home">Home</Link>
        </li>
        <li>
          <Link to="/app/about">About</Link>
        </li>
      </ul>
    </nav>
  );
}
