import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/register">Register Vehicle</Link>
      <Link to="/schedule">Schedule Service</Link>
      <Link to="/status">Track Status</Link>
    </nav>
  );
}

export default Navbar;
