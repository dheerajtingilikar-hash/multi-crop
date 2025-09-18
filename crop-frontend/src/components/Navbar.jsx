import React from "react";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-green-700 text-white shadow-md">
      {/* Logo / Title */}
      <h1 className="text-2xl font-bold">🌱 Smart Crop Predictor</h1>

      {/* Links */}
      <ul className="flex space-x-6 text-lg">
        <li>
          <a href="/" className="hover:text-green-300 transition">
            Home
          </a>
        </li>
        <li>
          <a href="/about" className="hover:text-green-300 transition">
            About
          </a>
        </li>
      </ul>
    </nav>
  );
}
