import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart } = useCart();

  return (
    <div>
      <h1>Your Cart</h1>
      {cart.length === 0 ? (
        <p>
          Your cart is completely empty. <Link to="/shop">Continue shopping</Link>
        </p>
      ) : (
        <div className="products-grid">
          {cart.map((item, index) => (
            <div key={`${item.id}-${index}`} className="product-card">
              <img src={item.thumbnail} alt={item.title} />
              <h3>{item.title}</h3>
              <p className="price">${item.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
