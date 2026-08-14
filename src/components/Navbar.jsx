import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">CircuitShop</Link>
      
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
        
        <Link to="/cart" className="cart-btn">
          Cart 🛒 <span className="cart-badge">{cart.length}</span>
        </Link>
        <Link to="/checkout" className="cart-btn">Checkout</Link>
      </div>
    </nav>
  );
}