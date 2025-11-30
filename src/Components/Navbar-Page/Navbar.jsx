import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar" id="navbar">
      <div className="logo">
        IronFit<span>ELite</span>
      </div>
      <ul className="nav-links">
        <a href="#hero">
          <li>Home</li>
        </a>
        <a href="#program">
          <li>Programs</li>
        </a>
        <a href="#trainer">
          <li>Trainers</li>
        </a>
        <a href="#contact">
          <li>Contact</li>
        </a>
      </ul>
      <button className="join-btn">Join Now</button>
    </nav>
  );
}

export default Navbar;
