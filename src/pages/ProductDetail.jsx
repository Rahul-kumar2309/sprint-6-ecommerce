import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext'; // Context Import

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart(); // Global state se add function nikal liya
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <h2>Fetching product details... ⏳</h2>;
  if (!product) return <h2>Product not found! ❌</h2>;

  return (
    <div>
      <Link to="/shop" className="view-btn">← Back to Shop</Link>
      
      <div className="product-detail-container">
        <img src={product.thumbnail} alt={product.title} />
        
        <div className="product-info">
          <h1>{product.title}</h1>
          <p className="price">${product.price}</p>
          <p className="desc">{product.description}</p>
          
          <p><strong>Brand:</strong> {product.brand}</p>
          <p><strong>Stock:</strong> {product.availabilityStatus || 'Available'} ({product.stock} left)</p>
          <p><strong>Rating:</strong> ⭐ {product.rating} / 5</p>
          
          {/* Add to Cart button ab active hai */}
          <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
            Add to Cart 🛒
          </button>
        </div>
      </div>
    </div>
  );
}