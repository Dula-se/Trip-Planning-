// src/components/layout/Navbar.jsx
import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <Link to="/" className="logo">
          <span className="logo-mark">HappySky</span>
          <span>Happy Sky Ella</span>
        </Link>

        {/* Desktop links */}
        <ul className={`nav-links ${open ? "nav-open" : ""}`}>
          <li>
            <NavLink to="/" end className="nav-link">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/places" className="nav-link">
              Places
            </NavLink>
          </li>
          <li>
            <NavLink to="/plan" className="nav-link">
              Trip Planner
            </NavLink>
          </li>
          <li>
            <NavLink to="/daytrips" className="nav-link">
              Day Trips
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className="nav-link">
              Contact
            </NavLink>
          </li>

          {/* Fancy CTA */}
          <li className="nav-cta-wrapper">
            <Link to="/contact" className="nav-cta">
              Book Now
            </Link>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          className="nav-toggle"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
