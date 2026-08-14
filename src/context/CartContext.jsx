import { createContext, useContext, useEffect, useState } from 'react';

// 1. Context Create karo (Yeh humara global storage hai)
const CartContext = createContext();

// 2. Provider Banao (Yeh data ko baaki app mein distribute karega)
export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const storedCart = localStorage.getItem('cart');
    if (!storedCart) return [];

    try {
      return JSON.parse(storedCart);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Product ko cart me add karne ka function
  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
    alert(`${product.title} added to cart! 🛒`);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart }}>
      {children}
    </CartContext.Provider>
  );
}

// 3. Custom Hook (Taaki kisi bhi file me ise aasani se use kar sakein)
export const useCart = () => useContext(CartContext);