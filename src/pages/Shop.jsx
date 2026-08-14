import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Component load hote hi API call hogi
  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data.products);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2>Loading premium products... ⏳</h2>;

  return (
    <div>
      <h1>Our Shop 🛍️</h1>
      <p style={{ color: '#64748b' }}>Browse our exclusive collection.</p>
      
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <img src={product.thumbnail} alt={product.title} />
            <h3>{product.title}</h3>
            <p className="price">${product.price}</p>
            
            {/* Yeh Link hume /product/1, /product/2 par le jayega */}
            <Link to={`/product/${product.id}`} className="view-btn">
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}