import { createContext, useState, useCallback, useContext, useEffect } from 'react';
import axios from 'axios';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({});

  const fetchCart = useCallback(async () => {
    const response = await axios.get('http://localhost:3001/cart');
    // Ensure response data is an array
    const items = Array.isArray(response.data) ? response.data : [];
    // Map items by their id for easier access
    const mapped = items.reduce((acc, item) => {
      if (item?.id) acc[item.id] = item;
      /* accumulator object */
      return acc;
    }, {});
    // Update cart state
    setCart(mapped);
  }, []);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = useCallback(
    async (product) => {
      if (!product?.id) return;
      const existing = cart[product.id];
      // Calculate next quantity
      const nextQty = (existing?.quantity || 0) + 1;
      const payload = { id: product.id, product: existing?.product || product, quantity: nextQty };

      if (existing) {
        await axios.patch(`http://localhost:3001/cart/${product.id}`, { quantity: nextQty });
        setCart((prev) => ({
          ...prev,
          [product.id]: { ...prev[product.id], quantity: nextQty },
        }));
      } else {
        const { data } = await axios.post('http://localhost:3001/cart', payload);
        setCart((prev) => ({ ...prev, [product.id]: data }));
      }
    },
    [cart]
  );

  const updateQuantity = useCallback(async (productId, quantity) => {
    if (!productId) return;
    // If quantity is zero or less, remove the item from cart
    if (quantity <= 0) return removeFromCart(productId);

    await axios.patch(`http://localhost:3001/cart/${productId}`, { quantity });
    setCart((prev) => ({
      ...prev,
      [productId]: { ...prev[productId], quantity },
    }));
  }, []);

  const removeFromCart = useCallback(async (productId) => {
    if (!productId) return;
    await axios.delete(`http://localhost:3001/cart/${productId}`);
    setCart((prev) => {
      const next = { ...prev };
      delete next[productId];
      return next;
    });
  }, []);

  const increase = useCallback(
    (productId) => {
      const current = cart[productId];
      if (!current) return;
      updateQuantity(productId, (current.quantity || 0) + 1);
    },
    [cart, updateQuantity]
  );

  const decrease = useCallback(
    (productId) => {
      const current = cart[productId];
      if (!current) return;
      updateQuantity(productId, (current.quantity || 0) - 1);
    },
    [cart, updateQuantity]
  );

  const clearCart = useCallback(async () => {
    const ids = Object.keys(cart);
    if (!ids.length) return;
    await Promise.all(ids.map((id) => removeFromCart(id)));
  }, [cart, removeFromCart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        fetchCart,
        addToCart,
        updateQuantity,
        removeFromCart,
        increase,
        decrease,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

export default CartContext;
