import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import './Shop.css';

function Shop() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    price: '',
    flowerType: '',
    color: '',
    occasion: searchParams.get('occasion') || '',
  });
  const [products, setProducts] = useState([
    { id: 1, name: 'Sunrise Bouquet', price: 45, image: '/Images/latest9.jpg', type: 'Mixed', color: 'Yellow', occasion: 'Birthday', rating: 5 },
    { id: 2, name: 'Classic Roses', price: 55, image: '/Images/latest4.webp', type: 'Roses', color: 'Red', occasion: 'Anniversary', rating: 5 },
    { id: 3, name: 'Lily Delight', price: 50, image: '/Images/latest5.jpg', type: 'Lilies', color: 'White', occasion: 'Sympathy', rating: 4 },
    { id: 4, name: 'Tulip Garden', price: 48, image: '/Images/latest6.jpg', type: 'Tulips', color: 'Pink', occasion: 'Just Because', rating: 5 },
    { id: 5, name: 'Rose Elegance', price: 60, image: '/Images/latest7.jpg', type: 'Roses', color: 'Pink', occasion: 'Anniversary', rating: 5 },
    { id: 6, name: 'Spring Mix', price: 42, image: '/Images/latest8.jpg', type: 'Mixed', color: 'Multi', occasion: 'Birthday', rating: 4 },
    { id: 7, name: 'White Serenity', price: 52, image: '/Images/latest9.jpg', type: 'Lilies', color: 'White', occasion: 'Sympathy', rating: 5 },
    { id: 8, name: 'Sunflower Joy', price: 46, image: '/Images/latest10.jpg', type: 'Sunflowers', color: 'Yellow', occasion: 'Just Because', rating: 4 },
  ]);

  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
    let filtered = [...products];

    if (filters.price) {
      const [min, max] = filters.price.split('-').map(Number);
      filtered = filtered.filter(p => {
        if (max) return p.price >= min && p.price <= max;
        return p.price >= min;
      });
    }

    if (filters.flowerType) {
      filtered = filtered.filter(p => p.type === filters.flowerType);
    }

    if (filters.color) {
      filtered = filtered.filter(p => p.color === filters.color);
    }

    if (filters.occasion) {
      filtered = filtered.filter(p => p.occasion === filters.occasion);
    }

    setFilteredProducts(filtered);
  }, [filters, products]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span key={i} className={i < rating ? 'star filled' : 'star'}>★</span>
    ));
  };

  return (
    <div className="shop-page">
      <div className="shop-header">
        <h1>All Arrangements</h1>
        <p className="shop-subtitle">Find the perfect bouquet for any occasion</p>
      </div>

      <div className="shop-content">
        {/* Filters Sidebar */}
        <aside className="filters-sidebar">
          <h3>Filter By</h3>
          
          <div className="filter-group">
            <h4>Price</h4>
            <label>
              <input
                type="radio"
                name="price"
                value=""
                checked={filters.price === ''}
                onChange={(e) => handleFilterChange('price', e.target.value)}
              />
              All Prices
            </label>
            <label>
              <input
                type="radio"
                name="price"
                value="0-40"
                checked={filters.price === '0-40'}
                onChange={(e) => handleFilterChange('price', e.target.value)}
              />
              Under $40
            </label>
            <label>
              <input
                type="radio"
                name="price"
                value="40-50"
                checked={filters.price === '40-50'}
                onChange={(e) => handleFilterChange('price', e.target.value)}
              />
              $40 - $50
            </label>
            <label>
              <input
                type="radio"
                name="price"
                value="50-100"
                checked={filters.price === '50-100'}
                onChange={(e) => handleFilterChange('price', e.target.value)}
              />
              $50 - $100
            </label>
            <label>
              <input
                type="radio"
                name="price"
                value="100-999"
                checked={filters.price === '100-999'}
                onChange={(e) => handleFilterChange('price', e.target.value)}
              />
              Over $100
            </label>
          </div>

          <div className="filter-group">
            <h4>Flower Type</h4>
            <label>
              <input
                type="radio"
                name="flowerType"
                value=""
                checked={filters.flowerType === ''}
                onChange={(e) => handleFilterChange('flowerType', e.target.value)}
              />
              All Types
            </label>
            <label>
              <input
                type="radio"
                name="flowerType"
                value="Roses"
                checked={filters.flowerType === 'Roses'}
                onChange={(e) => handleFilterChange('flowerType', e.target.value)}
              />
              Roses
            </label>
            <label>
              <input
                type="radio"
                name="flowerType"
                value="Lilies"
                checked={filters.flowerType === 'Lilies'}
                onChange={(e) => handleFilterChange('flowerType', e.target.value)}
              />
              Lilies
            </label>
            <label>
              <input
                type="radio"
                name="flowerType"
                value="Tulips"
                checked={filters.flowerType === 'Tulips'}
                onChange={(e) => handleFilterChange('flowerType', e.target.value)}
              />
              Tulips
            </label>
            <label>
              <input
                type="radio"
                name="flowerType"
                value="Sunflowers"
                checked={filters.flowerType === 'Sunflowers'}
                onChange={(e) => handleFilterChange('flowerType', e.target.value)}
              />
              Sunflowers
            </label>
            <label>
              <input
                type="radio"
                name="flowerType"
                value="Mixed"
                checked={filters.flowerType === 'Mixed'}
                onChange={(e) => handleFilterChange('flowerType', e.target.value)}
              />
              Mixed
            </label>
          </div>

          <div className="filter-group">
            <h4>Color</h4>
            <label>
              <input
                type="radio"
                name="color"
                value=""
                checked={filters.color === ''}
                onChange={(e) => handleFilterChange('color', e.target.value)}
              />
              All Colors
            </label>
            <label>
              <input
                type="radio"
                name="color"
                value="Red"
                checked={filters.color === 'Red'}
                onChange={(e) => handleFilterChange('color', e.target.value)}
              />
              Red
            </label>
            <label>
              <input
                type="radio"
                name="color"
                value="Pink"
                checked={filters.color === 'Pink'}
                onChange={(e) => handleFilterChange('color', e.target.value)}
              />
              Pink
            </label>
            <label>
              <input
                type="radio"
                name="color"
                value="Yellow"
                checked={filters.color === 'Yellow'}
                onChange={(e) => handleFilterChange('color', e.target.value)}
              />
              Yellow
            </label>
            <label>
              <input
                type="radio"
                name="color"
                value="White"
                checked={filters.color === 'White'}
                onChange={(e) => handleFilterChange('color', e.target.value)}
              />
              White
            </label>
          </div>

          <div className="filter-group">
            <h4>Occasion</h4>
            <label>
              <input
                type="radio"
                name="occasion"
                value=""
                checked={filters.occasion === ''}
                onChange={(e) => handleFilterChange('occasion', e.target.value)}
              />
              All Occasions
            </label>
            <label>
              <input
                type="radio"
                name="occasion"
                value="Birthday"
                checked={filters.occasion === 'Birthday'}
                onChange={(e) => handleFilterChange('occasion', e.target.value)}
              />
              Birthday
            </label>
            <label>
              <input
                type="radio"
                name="occasion"
                value="Anniversary"
                checked={filters.occasion === 'Anniversary'}
                onChange={(e) => handleFilterChange('occasion', e.target.value)}
              />
              Anniversary
            </label>
            <label>
              <input
                type="radio"
                name="occasion"
                value="Sympathy"
                checked={filters.occasion === 'Sympathy'}
                onChange={(e) => handleFilterChange('occasion', e.target.value)}
              />
              Sympathy
            </label>
            <label>
              <input
                type="radio"
                name="occasion"
                value="Just Because"
                checked={filters.occasion === 'Just Because'}
                onChange={(e) => handleFilterChange('occasion', e.target.value)}
              />
              Just Because
            </label>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="products-section">
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <Link to={`/product/${product.id}`}>
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                    {product.id === 1 && <span className="badge best-seller">Best Seller</span>}
                  </div>
                  <h3>{product.name}</h3>
                  <div className="product-rating">{renderStars(product.rating)}</div>
                  <p className="product-price">${product.price}</p>
                  <button className="btn btn-secondary quick-add">Quick Add</button>
                </Link>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="no-products">
              <p>No products found matching your filters.</p>
              <button
                className="btn btn-primary"
                onClick={() => setFilters({ price: '', flowerType: '', color: '', occasion: '' })}
              >
                Clear Filters
              </button>
            </div>
          )}

          <div className="load-more">
            <button className="btn btn-outline">Load More Blooms</button>
          </div>
        </div>
      </div>

      {/* SEO Text Block */}
      <section className="seo-text">
        <h2>Premium Quality Flowers</h2>
        <p>
          At Blooming, we source our flowers from sustainable farms and local growers, ensuring
          the freshest blooms for your special moments. Each arrangement is hand-crafted by our
          expert florists with attention to detail and artistic vision. We guarantee your flowers
          will stay fresh for at least 7 days, or we'll replace them at no cost to you.
        </p>
      </section>
    </div>
  );
}

export default Shop;

