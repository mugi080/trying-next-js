// components/NavBar.tsx
"use client";

import React from "react";

export default function NavBar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-800 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <div className="text-xl font-bold">MyApp</div>

        {/* Links */}
        <ul className="flex gap-6">
          <li>
            <a
              href="#home"
              className="hover:text-indigo-400 transition-colors duration-300"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="hover:text-indigo-400 transition-colors duration-300"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#services"
              className="hover:text-indigo-400 transition-colors duration-300"
            >
              Services
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="hover:text-indigo-400 transition-colors duration-300"
            >
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
