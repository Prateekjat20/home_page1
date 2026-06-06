import React from "react";
function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">TechWorld</div>

      <ul className="nav-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Contact</a></li>
      </ul>

      <button className="btn">Get Started</button>
    </nav>
  );
}

export default Navbar;