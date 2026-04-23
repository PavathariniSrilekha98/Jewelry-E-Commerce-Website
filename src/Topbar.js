import React from 'react';
import { Link } from 'react-router-dom';

const Topbar = () => {
  return (
    <nav className="topbar">
      <div className="logo">Jewellery Hub</div>
      <div className="menu">
        <Link to="/">Home</Link>
        <Link to="/bangle">Bangle</Link>
        <Link to="/chain-necklace">Chain & Necklace</Link>
        <Link to="/earrings">EarRings</Link>
        <Link to="/anklets">Anklets</Link>
        <Link to="/buy-now" className="buy-btn">Buy Now</Link>
        <Link to="/faq">FAQ</Link>
        <Link to="/create-account">Create Account</Link>
        <Link to="/sign-in">Sign In</Link>
        <Link to="/contact-us">Contact Us</Link>
      </div>
    </nav>
  );
};

export default Topbar;