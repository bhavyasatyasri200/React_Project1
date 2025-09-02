import React from "react";
import { Link } from "react-router-dom";


function Footer() {
  return (

    <footer className="footer">
        
      <div className="footer-links">
        <Link  className="links" to="/">Home</Link>
        <Link className="links" to="/about">About</Link>
        <Link className="links" to="/categories">Categories</Link>
        <Link  className="links" to="/contact">Contact</Link>
        <Link className="links" to="/cart">Cart</Link>
      </div>
      
      <p className="footer-text">
        © {new Date().getFullYear()} Bakery Delights. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
