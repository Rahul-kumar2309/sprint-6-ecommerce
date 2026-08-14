import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth(); // AuthContext se login status check kar rahe hain

  // Agar user logged in nahi hai, toh seedha /login par bhej do
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Agar logged in hai, toh aage jane do (Checkout page dikhao)
  return children;
}