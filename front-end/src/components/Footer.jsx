import React from 'react';
import '../aaset/CSS/Footer.css'
import { MdOutlineLocationCity } from "react-icons/md";
import { MdPhoneForwarded } from "react-icons/md";
import { MdEmail } from "react-icons/md";

export default function Footer() {
  return (
      <div className="footer-section">
    <footer className="footer">
      <div className="footer-container">
        {/* Contact Info */}
        <div className="footer-section contact">
          <h4>Contact</h4>
          <p><strong><MdOutlineLocationCity /></strong> 60-49 Road 11378, New York</p>
          <p><strong><MdPhoneForwarded /></strong> +65 11.188.888</p>
          <p><strong><MdEmail /></strong> hello@colorlib.com</p>
        </div>

        {/* Useful Links */}
        <div className="footer-section links">
          <h4>Useful Links</h4>
          <ul>
            <li>About Us</li>
            <li>About Our Shop</li>
            <li>Secure Shopping</li>
            <li>Delivery Information</li>
            <li>Privacy Policy</li>
            <li>Our Sitemap</li>
          </ul>
        </div>

        {/* About Us / Services */}
        <div className="footer-section services">
          <h4>Who We Are</h4>
          <ul>
            <li>Our Services</li>
            <li>Projects</li>
            <li>Contact</li>
            <li>Innovation</li>
            <li>Testimonials</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer-section newsletter">
          <h4>Join Our Newsletter Now</h4>
          <p>Get E-mail updates about our latest shop and special offers.</p>
          <div className="newsletter-input">
            <input type="email" placeholder="Enter your mail" />
            <button>Subscribe</button>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Your Company. All rights reserved.</p>
      </div>
    </footer>
    </div>
  );
}
