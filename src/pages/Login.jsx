import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { loginAsGuest } = useAuth();

  const handleGuestLogin = () => {
    loginAsGuest();
    navigate('/checkout');
  };

  return (
    <div>
      <h1>Guest Login</h1>
      <p style={{ color: '#64748b' }}>Continue as guest to access checkout.</p>
      <button className="add-to-cart-btn" onClick={handleGuestLogin}>
        Login as Guest
      </button>
    </div>
  );
}
