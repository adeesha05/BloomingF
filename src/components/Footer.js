import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing! Check your email for a 10% off coupon.');
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-newsletter">
          <h3>Get 10% off your first bouquet</h3>
          <p>Subscribe to our newsletter for exclusive offers and flower care tips</p>
          <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Subscribe</button>
          </form>
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <h4>Shop</h4>
            <Link to="/shop">All Arrangements</Link>
            <Link to="/shop?occasion=birthday">Birthday Flowers</Link>
            <Link to="/shop?occasion=anniversary">Anniversary</Link>
            <Link to="/shop?occasion=sympathy">Sympathy</Link>
          </div>

          <div className="footer-column">
            <h4>About</h4>
            <Link to="/about">Our Story</Link>
            <Link to="/contact">Contact Us</Link>
            <Link to="/contact#faq">FAQ</Link>
            <Link to="/about#sourcing">Sourcing</Link>
          </div>

          <div className="footer-column">
            <h4>Customer Service</h4>
            <Link to="/contact">Help Center</Link>
            <Link to="/contact">Delivery Info</Link>
            <Link to="/contact">Returns</Link>
            <Link to="/contact">Track Order</Link>
          </div>

          <div className="footer-column">
            <h4>Connect</h4>
            <div className="social-icons">
              <a href="#" aria-label="Facebook">
                <img src="/Images/facebook.png" alt="Facebook" />
              </a>
              <a href="#" aria-label="Instagram">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" aria-label="Twitter">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Blooming. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

