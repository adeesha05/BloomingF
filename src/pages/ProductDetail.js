import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import './ProductDetail.css';

function ProductDetail() {
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState('standard');
  const [zipCode, setZipCode] = useState('');
  const [activeTab, setActiveTab] = useState('description');
  const [mainImageIndex, setMainImageIndex] = useState(0);

  const product = {
    id: 1,
    name: 'The Sunrise Bouquet',
    price: { standard: 45, deluxe: 65, premium: 85 },
    images: ['/Images/bunch1.jpg', '/Images/pd2.jpg', '/Images/product4.jpg', '/Images/product6.jpg'],
    description: 'A vibrant mix of yellow roses and sunflowers that brings sunshine into any room. This cheerful arrangement is perfect for birthdays, congratulations, or simply to brighten someone\'s day.',
    careInstructions: 'Keep your flowers fresh by changing the water every 2-3 days and trimming the stems at an angle. Place in a cool area away from direct sunlight and heat sources.',
    deliveryInfo: 'We offer same-day delivery for orders placed before 2 PM. Standard delivery is $10, rush delivery (within 2 hours) is $25. We deliver Monday through Saturday.',
  };

  const upsellProducts = [
    { name: 'Chocolate Box', price: 15, image: '/Images/cart.jpg' },
    { name: 'Glass Vase', price: 20, image: '/Images/cart2.jpg' },
    { name: 'Greeting Card', price: 5, image: '/Images/bq1.png' },
    { name: 'Teddy Bear', price: 25, image: '/Images/bq4.jpg' },
  ];

  const checkDelivery = () => {
    if (zipCode.length === 5) {
      alert(`Delivery available to ${zipCode}! Same-day delivery available for orders before 2 PM.`);
    } else {
      alert('Please enter a valid 5-digit zip code.');
    }
  };

  return (
    <div className="product-detail-page">
      {/* Breadcrumbs */}
      <nav className="breadcrumbs">
        <Link to="/">Home</Link>
        <span> / </span>
        <Link to="/shop">Shop</Link>
        <span> / </span>
        <Link to="/shop?occasion=birthday">Birthday</Link>
        <span> / </span>
        <span>{product.name}</span>
      </nav>

      {/* Main Product Section */}
      <div className="product-main">
        {/* Left Column - Images */}
        <div className="product-images">
          <div className="main-image">
            <img src={product.images[mainImageIndex]} alt={product.name} />
          </div>
          <div className="image-thumbnails">
            {product.images.map((img, index) => (
              <button
                key={index}
                className={`thumbnail ${index === mainImageIndex ? 'active' : ''}`}
                onClick={() => setMainImageIndex(index)}
              >
                <img src={img} alt={`${product.name} view ${index + 1}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column - Details */}
        <div className="product-info">
          <h1>{product.name}</h1>
          <p className="product-price-large">${product.price[selectedSize]}</p>
          
          <p className="product-short-desc">
            A vibrant mix of yellow roses and sunflowers.
          </p>

          {/* Size Selector */}
          <div className="size-selector">
            <h3>Select Size</h3>
            <div className="size-options">
              <button
                className={`size-btn ${selectedSize === 'standard' ? 'active' : ''}`}
                onClick={() => setSelectedSize('standard')}
              >
                <span className="size-name">Standard</span>
                <span className="size-price">${product.price.standard}</span>
              </button>
              <button
                className={`size-btn ${selectedSize === 'deluxe' ? 'active' : ''}`}
                onClick={() => setSelectedSize('deluxe')}
              >
                <span className="size-name">Deluxe</span>
                <span className="size-price">${product.price.deluxe}</span>
                <span className="size-badge">More Flowers</span>
              </button>
              <button
                className={`size-btn ${selectedSize === 'premium' ? 'active' : ''}`}
                onClick={() => setSelectedSize('premium')}
              >
                <span className="size-name">Premium</span>
                <span className="size-price">${product.price.premium}</span>
                <span className="size-badge">Biggest</span>
              </button>
            </div>
          </div>

          {/* Delivery Check */}
          <div className="delivery-check">
            <h3>Check Delivery Availability</h3>
            <div className="zip-input">
              <input
                type="text"
                placeholder="Enter Zip Code"
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value.replace(/\D/g, '').slice(0, 5))}
                maxLength="5"
              />
              <button className="btn btn-secondary" onClick={checkDelivery}>
                Check
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button className="btn btn-primary btn-large">
            Add to Cart - ${product.price[selectedSize]}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="product-tabs">
        <div className="tab-buttons">
          <button
            className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
            onClick={() => setActiveTab('description')}
          >
            Description
          </button>
          <button
            className={`tab-btn ${activeTab === 'care' ? 'active' : ''}`}
            onClick={() => setActiveTab('care')}
          >
            Flower Care
          </button>
          <button
            className={`tab-btn ${activeTab === 'delivery' ? 'active' : ''}`}
            onClick={() => setActiveTab('delivery')}
          >
            Delivery Info
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'description' && (
            <div>
              <p>{product.description}</p>
              <p>
                This arrangement features premium yellow roses that symbolize friendship and joy,
                paired with bright sunflowers that bring warmth and happiness. Each stem is carefully
                selected and arranged by our expert florists to create a stunning visual display.
              </p>
            </div>
          )}
          {activeTab === 'care' && (
            <div>
              <h4>How to Keep Your Flowers Fresh</h4>
              <ul>
                <li>Trim stems at a 45-degree angle before placing in water</li>
                <li>Change water every 2-3 days</li>
                <li>Remove any leaves below the water line</li>
                <li>Keep in a cool location away from direct sunlight</li>
                <li>Avoid placing near fruits (they release ethylene gas)</li>
              </ul>
              <p>{product.careInstructions}</p>
            </div>
          )}
          {activeTab === 'delivery' && (
            <div>
              <h4>Delivery Information</h4>
              <p>{product.deliveryInfo}</p>
              <h4>Delivery Times</h4>
              <ul>
                <li>Standard Delivery: 9 AM - 8 PM (Next Day)</li>
                <li>Rush Delivery: Within 2 hours (Same Day)</li>
                <li>Weekend Delivery: Available Saturday only</li>
              </ul>
              <h4>Special Instructions</h4>
              <p>
                Please provide gate codes, apartment numbers, or special delivery instructions
                at checkout. Our drivers will call the recipient if they cannot access the delivery location.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Complete the Look - Upsell */}
      <section className="complete-look">
        <h2>Complete the Look</h2>
        <p>Add these items to make your gift extra special</p>
        <div className="upsell-grid">
          {upsellProducts.map((item, index) => (
            <div key={index} className="upsell-card">
              <img src={item.image} alt={item.name} />
              <h4>{item.name}</h4>
              <p className="price">${item.price}</p>
              <button className="btn btn-secondary">Add to Cart</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ProductDetail;

