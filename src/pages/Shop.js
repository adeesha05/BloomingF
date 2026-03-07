import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import './Shop.css';

const occasions = [
  { id: 'all', name: 'All Occasions' },
  { id: 'birthday', name: 'Birthdays' },
  { id: 'wedding', name: 'Weddings' },
  { id: 'anniversary', name: 'Anniversary' },
  { id: 'sympathy', name: 'Sympathy' },
  { id: 'just-because', name: 'Just Because' },
  { id: 'thanksgiving', name: 'Thanksgiving' },
  { id: 'bridal', name: 'Bridal' },
  { id: 'valentine', name: 'Valentine' },
];

const allProducts = [
  { id: 1, name: 'Sunrise Bouquet', price: 45, image: '/Images/latest2.jpg', occasion: 'birthday' },
  { id: 2, name: 'Classic Roses', price: 55, image: '/Images/latest4.webp', occasion: 'anniversary' },
  { id: 3, name: 'Lily Delight', price: 50, image: '/Images/latest5.jpg', occasion: 'sympathy' },
  { id: 4, name: 'Tulip Garden', price: 48, image: '/Images/latest6.jpg', occasion: 'just-because' },
  { id: 5, name: 'Autumn Harvest', price: 52, image: '/Images/bunch1.jpg', occasion: 'thanksgiving' },
  { id: 6, name: 'Bridal Bouquet', price: 75, image: '/Images/bunch2.jpg', occasion: 'bridal' },
  { id: 7, name: 'Love Roses', price: 60, image: '/Images/bunch3.jpg', occasion: 'valentine' },
  { id: 8, name: 'Birthday Surprise', price: 40, image: '/Images/bunch4.jpg', occasion: 'birthday' },
];

function Shop() {
  const [searchParams] = useSearchParams();
  const [selectedOccasion, setSelectedOccasion] = useState(searchParams.get('occasion') || 'all');
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const occasion = searchParams.get('occasion') || 'all';
    setSelectedOccasion(occasion);
    if (occasion === 'all') {
      setProducts(allProducts);
    } else {
      setProducts(allProducts.filter(product => product.occasion === occasion));
    }
  }, [searchParams]);

  return (
    <div className="shop-page">
      <div className="shop-container">
        <h1>Shop Flowers</h1>

        {/* Occasion Filters */}
        <div className="occasion-filters">
          {occasions.map(occasion => (
            <Link
              key={occasion.id}
              to={occasion.id === 'all' ? '/shop' : `/shop?occasion=${occasion.id}`}
              className={`occasion-btn ${selectedOccasion === occasion.id ? 'active' : ''}`}
            >
              {occasion.name}
            </Link>
          ))}
        </div>

        {/* Products Grid */}
        <div className="products-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p className="price">${product.price}</p>
              <Link to={`/product/${product.id}`} className="btn btn-primary">View Details</Link>
            </div>
          ))}
        </div>

        {products.length === 0 && (
          <p className="no-products">No products found for this occasion.</p>
        )}
      </div>
    </div>
  );
}

export default Shop;
