import React from 'react';
import { Link } from 'react-router-dom';
import './Homepage.css';

function Homepage() {
  const featuredProducts = [
    { id: 1, name: 'Sunrise Bouquet', price: 45, image: '/Images/latest2.jpg' },
    { id: 2, name: 'Classic Roses', price: 55, image: '/Images/latest4.webp' },
    { id: 3, name: 'Lily Delight', price: 50, image: '/Images/latest5.jpg' },
    { id: 4, name: 'Tulip Garden', price: 48, image: '/Images/latest6.jpg' },
  ];

  const occasions = [
    { name: 'Birthdays', image: '/Images/bunch1.jpg', link: '/shop?occasion=birthday' },
    { name: 'Anniversary', image: '/Images/bunch2.jpg', link: '/shop?occasion=anniversary' },
    { name: 'Sympathy', image: '/Images/bunch3.jpg', link: '/shop?occasion=sympathy' },
    { name: 'Just Because', image: '/Images/bunch4.jpg', link: '/shop?occasion=just-because' },
  ];

  const testimonials = [
    { quote: "The most beautiful flowers I've ever received! Fresh and lasted over a week.", author: "Sarah M." },
    { quote: "Same-day delivery saved my anniversary. Thank you Blooming!", author: "Michael T." },
    { quote: "Hand-arranged perfection. You can tell the care that goes into each bouquet.", author: "Emily R." },
  ];

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <img src="/Images/main1.jpg" alt="Beautiful flower arrangement" />
        </div>
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>Fresh Blooms Delivered to Your Doorstep</h1>
            <p>Hand-crafted arrangements for every occasion</p>
            <Link to="/shop" className="btn btn-primary">Shop New Arrivals</Link>
          </div>
        </div>
      </section>

      {/* Value Proposition Bar */}
      <section className="value-props">
        <div className="value-prop">
          <div className="value-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
          </div>
          <h3>Same Day Delivery</h3>
          <p>Order before 2 PM for same-day delivery</p>
        </div>
        <div className="value-prop">
          <div className="value-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
          </div>
          <h3>7-Day Freshness Guarantee</h3>
          <p>Your flowers stay fresh for a full week or we replace them</p>
        </div>
        <div className="value-prop">
          <div className="value-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </div>
          <h3>Hand-Arranged by Experts</h3>
          <p>Each bouquet is carefully crafted by our professional florists</p>
        </div>
      </section>

      {/* Shop by Occasion */}
      <section className="shop-occasion">
        <h2>Shop by Occasion</h2>
        <div className="occasion-grid">
          {occasions.map((occasion, index) => (
            <Link key={index} to={occasion.link} className="occasion-card">
              <div className="occasion-image">
                <img src={occasion.image} alt={occasion.name} />
              </div>
              <h3>{occasion.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <h2>This Week's Best Sellers</h2>
        <div className="products-grid">
          {featuredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <Link to={`/product/${product.id}`}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                </div>
                <h3>{product.name}</h3>
                <p className="product-price">${product.price}</p>
                <button className="btn btn-secondary">Add to Cart</button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <h2>What Our Customers Say</h2>
        <div className="testimonials-slider">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <p className="testimonial-quote">"{testimonial.quote}"</p>
              <p className="testimonial-author">— {testimonial.author}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Homepage;

