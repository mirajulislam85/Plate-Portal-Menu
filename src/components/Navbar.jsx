import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-gray-800 text-white px-8 py-4 shadow">
      <div className="max-w-7xl mx-auto flex items-center justify-between md:gap-16 gap-7">
        <Link to="/menu">
          <h1 className="font-bold whitespace-nowrap flex items-center gap-2 text-lg md:text-2xl lg:text-3xl">
            <span>Plate Portal</span>
            <span role="img" aria-label="plate">
              🍽️
            </span>
          </h1>
        </Link>
        {/* Desktop Nav Links */}
        <div className="hidden md:flex gap-2 md:gap-6 lg:gap-10 text-base md:text-lg lg:text-xl">
          <Link className="hover:text-orange-400" to="/menu">
            Menu
          </Link>
          <Link className="hover:text-orange-400" to="/about">
            About
          </Link>
          <Link className="hover:text-orange-400" to="/payment">
            Payment
          </Link>
        </div>
        {/* Hamburger Icon for Mobile */}
        <button
          className="md:hidden flex flex-col justify-center items-center w-10 h-10 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-white mb-1 transition-transform ${
              menuOpen ? "rotate-45 translate-y-1.5" : ""
            }`}
          ></span>
          <span
            className={`block w-6 h-0.5 bg-white mb-1 transition-opacity ${
              menuOpen ? "opacity-0" : ""
            }`}
          ></span>
          <span
            className={`block w-6 h-0.5 bg-white transition-transform ${
              menuOpen ? "-rotate-45 -translate-y-1.5" : ""
            }`}
          ></span>
        </button>
      </div>
      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-2 mt-2 px-2">
          <Link
            className="hover:text-orange-400 py-2"
            to="/menu"
            onClick={() => setMenuOpen(false)}
          >
            Menu
          </Link>
          <Link
            className="hover:text-orange-400 py-2"
            to="/about"
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>
          <Link
            className="hover:text-orange-400 py-2"
            to="/payment"
            onClick={() => setMenuOpen(false)}
          >
            Payment
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

